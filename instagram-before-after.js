/*
  Instagram before / after
  ------------------------
  Scroll-scrubbed sticky section. One component, any client: pass a config
  object (see NobleInstagramBeforeAfter.mount) or a JSON block:

    <section data-ig-before-after>
      <script type="application/json" data-ig-before-after-config>{ ... }</script>
    </section>

  Tuning the sequence
  -------------------
  Scroll progress runs from 0 to 1 across the tall wrapper. Only the distance
  past one viewport is the pinned part, so a 300vh wrapper pins for about 200vh.

  wrapperVh (default 300)
      Height of the outer wrapper, in vh. Raise it to slow the whole sequence
      down. Lower it to make the same beats pass in less scrolling.
      Pinned distance ≈ (wrapperVh − 100) vh.

  timeline.enter (default 0.15)
      End of the opening beat. From 0 to this value the stage is pinned on the
      before color with only the Before phone visible.

  timeline.transitionEnd (default 0.55)
      End of the move. Between enter and this value the background eases to
      brandBgColor, the Before phone settles back, and the After phone slides
      in. The hold starts here.

  timeline.holdEnd (default 0.85)
      End of the hold. Between transitionEnd and this value both phones stay
      put. If a screenshot is taller than the glass, it drifts up during this
      beat so more of it comes into view. A grid that already fits the screen
      stays still, so the full image is never cropped. From here to 1 the pose
      stays as-is; at 1 the sticky stage releases and the section scrolls away
      with the page. Nothing fades out.

  prefers-reduced-motion skips the pin and the scrub and shows both phones
  on the brand color (stacked under 768px).
*/

(function () {
  var DEFAULTS = {
    beforeBgColor: "#EDEDED",
    brandBgColor: "#2C2824",
    labelColorBefore: "#2E2A22",
    labelColorAfter: "#F6F1E8",
    beforeLabel: "Before",
    afterLabel: "After — by Noble",
    wrapperVh: 300,
    timeline: {
      enter: 0.15,
      transitionEnd: 0.55,
      holdEnd: 0.85,
    },
  };

  var ENTER_OFFSET = 40;
  var BEFORE_SHIFT_X = -5;
  var instances = [];
  var listening = false;
  var raf = 0;
  var mobileQuery = window.matchMedia("(max-width: 767px)");

  function clamp(value, min, max) {
    return Math.min(max, Math.max(min, value));
  }

  function lerp(from, to, t) {
    return from + (to - from) * t;
  }

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function segment(progress, start, end) {
    if (end <= start) return progress >= end ? 1 : 0;
    return clamp((progress - start) / (end - start), 0, 1);
  }

  function parseColor(input, fallback) {
    var value = String(input || "").trim();
    var match = /^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(value);
    var hex = match ? match[1] : String(fallback).replace("#", "");
    if (hex.length === 3) {
      hex = hex.split("").map(function (ch) { return ch + ch; }).join("");
    }
    var num = parseInt(hex, 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  function mix(from, to, t) {
    return {
      r: Math.round(lerp(from.r, to.r, t)),
      g: Math.round(lerp(from.g, to.g, t)),
      b: Math.round(lerp(from.b, to.b, t)),
    };
  }

  function rgb(color) {
    return "rgb(" + color.r + ", " + color.g + ", " + color.b + ")";
  }

  function timelineOf(config) {
    var source = config.timeline || {};
    var enter = Number(source.enter);
    var transitionEnd = Number(source.transitionEnd);
    var holdEnd = Number(source.holdEnd);
    var fallback = DEFAULTS.timeline;
    if (!(enter > 0 && enter < transitionEnd && transitionEnd < holdEnd && holdEnd < 1)) {
      return {
        enter: fallback.enter,
        transitionEnd: fallback.transitionEnd,
        holdEnd: fallback.holdEnd,
      };
    }
    return { enter: enter, transitionEnd: transitionEnd, holdEnd: holdEnd };
  }

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  function initials(profile) {
    if (profile.mark) return profile.mark;
    var source = String(profile.name || profile.username || "");
    var parts = source.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/).filter(Boolean);
    if (!parts.length) return "";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0].charAt(0) + parts[parts.length - 1].charAt(0)).toUpperCase();
  }

  function profileBlock(profile) {
    if (!profile || (!profile.username && !profile.name)) return null;
    var wrap = el("div", "ig-before-after__profile");
    var top = el("div", "ig-before-after__profile-top");
    var avatar = el("span", "ig-before-after__avatar");
    var identity = el("div", "ig-before-after__identity");
    avatar.setAttribute("aria-hidden", "true");
    if (profile.avatarBg) avatar.style.background = profile.avatarBg;
    if (profile.avatarScale) avatar.style.setProperty("--ig-ba-avatar-size", profile.avatarScale);
    if (profile.avatar) {
      var photo = el("img", "ig-before-after__avatar-img");
      photo.src = profile.avatar;
      photo.alt = "";
      photo.decoding = "async";
      avatar.appendChild(photo);
    } else {
      avatar.textContent = initials(profile);
    }
    if (profile.username) {
      var username = el("p", "ig-before-after__username");
      username.textContent = profile.username;
      identity.appendChild(username);
    }
    if (profile.name) {
      var name = el("p", "ig-before-after__profile-name");
      name.textContent = profile.name;
      identity.appendChild(name);
    }
    top.appendChild(avatar);
    top.appendChild(identity);
    wrap.appendChild(top);
    var lines = Array.isArray(profile.bio) ? profile.bio : [];
    lines.forEach(function (line) {
      if (!line) return;
      var bio = el("p", "ig-before-after__bio");
      bio.textContent = String(line);
      wrap.appendChild(bio);
    });
    if (profile.link) {
      var link = el("p", "ig-before-after__profile-link");
      link.textContent = profile.link;
      wrap.appendChild(link);
    }
    return wrap;
  }

  function phone(side, label, image, profile) {
    var figure = el("figure", "ig-before-after__phone ig-before-after__phone--" + side);
    var motion = el("div", "ig-before-after__motion");
    var caption = el("figcaption", "ig-before-after__label");
    var device = el("div", "ig-before-after__device");
    var screen = el("div", "ig-before-after__screen");
    var feed = el("div", "ig-before-after__feed");
    var img = el("img", "ig-before-after__shot");
    var island = el("span", "ig-before-after__island");
    var header = profileBlock(profile);

    caption.textContent = label;
    img.src = image.src;
    img.alt = image.alt || "";
    img.loading = "eager";
    img.decoding = "async";
    if (image.width) img.width = image.width;
    if (image.height) img.height = image.height;
    island.setAttribute("aria-hidden", "true");

    feed.appendChild(img);
    if (header) screen.appendChild(header);
    screen.appendChild(feed);
    screen.appendChild(island);
    device.appendChild(screen);
    motion.appendChild(caption);
    motion.appendChild(device);
    figure.appendChild(motion);
    return { figure: figure, motion: motion, shot: img };
  }

  function revealWhenReady(inst, beforeShot, afterShot) {
    var pending = 2;
    function fail() {
      pending = -1;
    }
    function succeed() {
      pending -= 1;
      if (pending !== 0) return;
      inst.root.hidden = false;
      measure(inst);
      paint(inst);
    }
    function watch(img) {
      if (!img.getAttribute("src")) {
        fail();
        return;
      }
      if (img.complete) {
        if (img.naturalWidth > 0) succeed();
        else fail();
        return;
      }
      img.addEventListener("load", succeed, { once: true });
      img.addEventListener("error", fail, { once: true });
    }
    watch(beforeShot);
    watch(afterShot);
  }

  function build(root, config) {
    root.hidden = true;
    var headingText = config.heading ? String(config.heading) : "";
    var captionText = config.caption ? String(config.caption) : "";
    var clientName = config.clientName ? String(config.clientName) : "";
    var headingId = (root.id || "ig-before-after") + "-heading";

    root.classList.add("ig-before-after");
    if (headingText || captionText) root.classList.add("ig-before-after--has-copy");
    root.style.setProperty("--ig-ba-before", config.beforeBgColor);
    root.style.setProperty("--ig-ba-brand", config.brandBgColor);
    root.style.setProperty("--ig-ba-label-before", config.labelColorBefore);
    root.style.setProperty("--ig-ba-label-after", config.labelColorAfter);
    root.style.setProperty("--ig-ba-vh", String(config.wrapperVh));

    var stage = el("div", "ig-before-after__stage");
    if (headingText || captionText) {
      var copy = el("div", "ig-before-after__copy");
      if (headingText) {
        var heading = el("h2", "ig-before-after__heading");
        heading.id = headingId;
        heading.textContent = headingText;
        copy.appendChild(heading);
        root.setAttribute("aria-labelledby", headingId);
        root.removeAttribute("aria-label");
      }
      if (captionText) {
        var caption = el("p", "ig-before-after__caption");
        caption.textContent = captionText;
        copy.appendChild(caption);
      }
      stage.appendChild(copy);
    }
    if (!root.hasAttribute("aria-labelledby")) {
      root.setAttribute(
        "aria-label",
        (clientName ? clientName + " Instagram" : "Instagram") + ", before and after"
      );
    }

    var phones = el("div", "ig-before-after__phones");
    var before = phone("before", config.beforeLabel, config.beforeImage || {}, config.profile);
    var after = phone("after", config.afterLabel, config.afterImage || {}, config.profile);
    phones.appendChild(before.figure);
    phones.appendChild(after.figure);
    stage.appendChild(phones);

    root.replaceChildren(stage);

    return {
      stage: stage,
      beforeMotion: before.motion,
      afterMotion: after.motion,
      beforeShot: before.shot,
      afterShot: after.shot,
    };
  }

  function feedTravel(shot) {
    var screen = shot.parentElement;
    if (!screen) return 0;
    var overflow = shot.offsetHeight - screen.clientHeight;
    if (overflow <= 1) return 0;
    return (overflow / shot.offsetHeight) * 100;
  }

  function clearMotion(inst) {
    inst.root.style.backgroundColor = "";
    inst.root.style.removeProperty("--ig-ba-ink");
    [inst.beforeMotion, inst.afterMotion, inst.afterShot].forEach(function (node) {
      node.style.transform = "";
      node.style.opacity = "";
    });
    var beforeLabel = inst.beforeMotion.querySelector(".ig-before-after__label");
    if (beforeLabel) beforeLabel.style.opacity = "";
  }

  function progressOf(root) {
    var rect = root.getBoundingClientRect();
    var total = root.offsetHeight - window.innerHeight;
    if (total <= 1) return 1;
    return clamp(-rect.top / total, 0, 1);
  }

  function paint(inst) {
    if (inst.reduce.matches) return;

    var mobile = mobileQuery.matches;
    var p = progressOf(inst.root);
    var timeline = inst.timeline;
    var u = easeOutCubic(segment(p, timeline.enter, timeline.transitionEnd));

    inst.root.style.backgroundColor = rgb(mix(inst.beforeColor, inst.brandColor, u));
    inst.root.style.setProperty("--ig-ba-ink", rgb(mix(inst.inkBefore, inst.inkAfter, u)));

    var beforeScale = lerp(1, 0.92, u);
    var beforeOpacity = lerp(1, 0.6, u);
    var beforeX = mobile ? 0 : lerp(0, BEFORE_SHIFT_X, u);
    inst.beforeMotion.style.opacity = String(beforeOpacity);
    inst.beforeMotion.style.transform =
      "translate3d(" + beforeX + "%, 0, 0) scale(" + beforeScale + ")";
    var beforeLabel = inst.beforeMotion.querySelector(".ig-before-after__label");
    if (beforeLabel) beforeLabel.style.opacity = mobile ? String(1 - u) : "";

    var afterAxis = mobile ? "0, " + lerp(ENTER_OFFSET, 0, u) + "%" : lerp(ENTER_OFFSET, 0, u) + "%, 0";
    var afterRotate = lerp(6, 0, u);
    inst.afterMotion.style.opacity = String(u);
    inst.afterMotion.style.transform =
      "translate3d(" + afterAxis + ", 0) rotate(" + afterRotate + "deg)";

    inst.afterShot.style.transform = "none";
  }

  function measure(inst) {
    inst.feedMax = feedTravel(inst.afterShot);
  }

  function applyMode(inst) {
    var reduce = inst.reduce.matches;
    inst.root.classList.toggle("is-scrubbed", !reduce);
    inst.root.classList.toggle("is-reduced", reduce);
    if (reduce) {
      clearMotion(inst);
      return;
    }
    measure(inst);
    paint(inst);
  }

  function onScroll() {
    if (raf) return;
    raf = window.requestAnimationFrame(function () {
      raf = 0;
      instances.forEach(paint);
    });
  }

  function onResize() {
    instances.forEach(measure);
    onScroll();
  }

  function bindGlobal() {
    if (listening) return;
    listening = true;
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
  }

  function profileOf(value) {
    if (!value || (!value.username && !value.name)) return null;
    var bio = Array.isArray(value.bio) ? value.bio.map(function (line) { return String(line); }) : [];
    return {
      username: value.username ? String(value.username) : "",
      name: value.name ? String(value.name) : "",
      mark: value.mark ? String(value.mark) : "",
      avatar: value.avatar ? String(value.avatar) : "",
      avatarBg: value.avatarBg ? String(value.avatarBg) : "",
      avatarScale: value.avatarScale ? String(value.avatarScale) : "",
      bio: bio,
      link: value.link ? String(value.link) : "",
    };
  }

  function mount(target, config) {
    var root = typeof target === "string" ? document.querySelector(target) : target;
    if (!root || root.dataset.igBeforeAfterReady === "true") return root;
    var source = config || {};
    var image = function (value) {
      return {
        src: value && value.src ? String(value.src) : "",
        alt: value && value.alt ? String(value.alt) : "",
        width: value && value.width ? Number(value.width) : 0,
        height: value && value.height ? Number(value.height) : 0,
      };
    };
    var options = {
      clientName: source.clientName || "",
      heading: source.heading || "",
      caption: source.caption || "",
      beforeLabel: source.beforeLabel || DEFAULTS.beforeLabel,
      afterLabel: source.afterLabel || DEFAULTS.afterLabel,
      beforeImage: image(source.beforeImage),
      afterImage: image(source.afterImage),
      beforeBgColor: source.beforeBgColor || DEFAULTS.beforeBgColor,
      brandBgColor: source.brandBgColor || DEFAULTS.brandBgColor,
      labelColorBefore: source.labelColorBefore || DEFAULTS.labelColorBefore,
      labelColorAfter: source.labelColorAfter || DEFAULTS.labelColorAfter,
      wrapperVh: Number(source.wrapperVh) > 100 ? Number(source.wrapperVh) : DEFAULTS.wrapperVh,
      timeline: timelineOf(source),
      profile: profileOf(source.profile),
    };

    var built = build(root, options);
    var inst = {
      root: root,
      stage: built.stage,
      beforeMotion: built.beforeMotion,
      afterMotion: built.afterMotion,
      beforeShot: built.beforeShot,
      afterShot: built.afterShot,
      beforeColor: parseColor(options.beforeBgColor, DEFAULTS.beforeBgColor),
      brandColor: parseColor(options.brandBgColor, DEFAULTS.brandBgColor),
      inkBefore: parseColor(options.labelColorBefore, DEFAULTS.labelColorBefore),
      inkAfter: parseColor(options.labelColorAfter, DEFAULTS.labelColorAfter),
      timeline: options.timeline,
      reduce: window.matchMedia("(prefers-reduced-motion: reduce)"),
      feedMax: 0,
    };

    root.dataset.igBeforeAfterReady = "true";
    instances.push(inst);
    applyMode(inst);
    revealWhenReady(inst, inst.beforeShot, inst.afterShot);
    inst.reduce.addEventListener("change", function () { applyMode(inst); });
    bindGlobal();
    return root;
  }

  function readConfig(root) {
    var node = root.querySelector("[data-ig-before-after-config]");
    if (!node) return null;
    try {
      return JSON.parse(node.textContent || "");
    } catch (err) {
      console.error("Instagram before/after: invalid config in", root, err);
      return null;
    }
  }

  function init() {
    document.querySelectorAll("[data-ig-before-after]").forEach(function (root) {
      if (root.dataset.igBeforeAfterReady === "true") return;
      var config = readConfig(root);
      if (!config) return;
      mount(root, config);
    });
  }

  window.NobleInstagramBeforeAfter = { mount: mount, init: init };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
