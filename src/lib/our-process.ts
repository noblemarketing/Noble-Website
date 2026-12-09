import { block, type PortableBlock } from "@/lib/portable";
import { isSanityConfigured, sanityApiVersion, sanityDataset, sanityProjectId } from "@/sanity/env";

const img = (path: string) => `https://www.phbchomes.com/wp-content/uploads/${path}`;

export type ProcessPhoto = {
  src: string;
  alt: string;
  width: number;
  height: number;
} | null;

export type ProcessStep = {
  stepNumber: number;
  title: string;
  navLabel: string;
  body: PortableBlock[];
  icon: string;
  image: ProcessPhoto;
  gallerySlug: string;
  galleryOffset?: number;
  photos?: { src: string; alt: string }[];
};

export type ProcessFaq = {
  question: string;
  answer: PortableBlock[];
  includeInSchema: boolean;
};

export type OurProcessPage = {
  hero: {
    image: ProcessPhoto;
    eyebrow: string;
    heading: string;
    supportingLine: string;
    buttonLabel: string;
    buttonLink: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    body: PortableBlock[];
  };
  stepsHeading: string;
  steps: ProcessStep[];
  homesImage: ProcessPhoto;
  faqEyebrow: string;
  faqHeading: string;
  faqIntro: string;
  faqs: ProcessFaq[];
  closingCta: {
    image: ProcessPhoto;
    heading: string;
    buttons: { label: string; href: string }[];
  };
  seo: {
    title: string;
    description: string;
  };
};

export const ourProcessFallback: OurProcessPage = {
  hero: {
    image: {
      src: img("2021/06/A-exterior-1-photoshopped-1600x860.jpg"),
      alt: "Front exterior of a Pine Hill Building Co. home at dusk",
      width: 1600,
      height: 860,
    },
    eyebrow: "Our Process",
    heading: "Our Process",
    supportingLine:
      "From the first homesite to the day we hand you the keys, we're beside you for every step.",
    buttonLabel: "Schedule a Tour",
    buttonLink: "/contact/",
  },
  intro: {
    eyebrow: "How we build",
    heading: "A home we'd live in, made your own",
    body: [
      block(
        'With Pine Hill PLUS pricing [check: keep "Pine Hill PLUS pricing"?], you start with a home we would be proud to live in. From there, our process is designed to let you make it yours.',
      ),
      block(
        "We offer just enough personal choices to make your home unique to you, without overwhelming you with too many. We're here to guide you every step of the way, from choosing your homesite and home design to the personal choices that bring your style to life.",
      ),
    ],
  },
  stepsHeading: "Our Process",
  steps: [
    {
      stepNumber: 1,
      title: "Location, Location, Location",
      navLabel: "Location",
      gallerySlug: "front-exterior",
      icon: "MapPin",
      image: {
        src: "/images/process/location.jpg",
        alt: "A couple looking at Pine Hill Building Co. homes on a laptop at a kitchen island",
        width: 818,
        height: 1024,
      },
      photos: [
        {
          src: "/images/process/location.jpg",
          alt: "A couple looking at Pine Hill Building Co. homes on a laptop at a kitchen island",
        },
      ],
      body: [
        block(
          "Finding the right neighborhood and location is the first step. Then it comes down to choosing the homesite. Location is the one thing you won't be able to change later, so we take the time to get it right with you. We're always looking for new locations and new neighborhoods, too.",
        ),
      ],
    },
    {
      stepNumber: 2,
      title: "Home Style",
      navLabel: "Home Style",
      gallerySlug: "kitchens-sculleries",
      icon: "PencilRuler",
      image: {
        src: img("2020/09/Foyer-1024x683.jpg"),
        alt: "Foyer in a Pine Hill Building Co. home",
        width: 1024,
        height: 683,
      },
      body: [
        block(
          "We're here to listen and help you decide which home layout and style best fits your vision. We've spent a great deal of time designing our homes with a style and plan we would feel comfortable living in. Every homeowner has their own vision, and we'll help you use our personal choices to bring it to life.",
        ),
      ],
    },
    {
      stepNumber: 3,
      title: "Financing",
      navLabel: "Financing",
      gallerySlug: "front-exterior",
      galleryOffset: 4,
      icon: "Landmark",
      image: {
        src: "/images/process/financing.jpg",
        alt: "Handshake in front of a Pine Hill Building Co. home",
        width: 1024,
        height: 500,
      },
      photos: [
        {
          src: "/images/process/financing.jpg",
          alt: "Handshake in front of a Pine Hill Building Co. home",
        },
      ],
      body: [
        block(
          "With [check: years of experience] in new construction, we've built good working relationships with lenders who have proven reliable and professional. We'll give you a list of preferred lenders and ask you to talk with them about construction loans and getting pre-approved, so you can move forward with confidence.",
        ),
      ],
    },
    {
      stepNumber: 4,
      title: "Building Your Home",
      navLabel: "Building",
      gallerySlug: "exterior-style",
      icon: "HardHat",
      image: {
        src: img("2023/02/BSV-1-1024x681.jpg"),
        alt: "Exterior of a completed Pine Hill Building Co. home",
        width: 1024,
        height: 681,
      },
      body: [
        block(
          "At this stage, your part is done. Now it's time to sit back and watch your home become a reality. We'll set up meetings throughout construction to keep you updated and informed.",
        ),
      ],
    },
    {
      stepNumber: 5,
      title: "Building Relationships",
      navLabel: "Relationships",
      gallerySlug: "fireplaces",
      icon: "KeyRound",
      image: {
        src: "/images/process/relationships.jpg",
        alt: "Homeowners holding hands in front of a Pine Hill Building Co. home",
        width: 1024,
        height: 682,
      },
      photos: [
        {
          src: "/images/process/relationships.jpg",
          alt: "Homeowners holding hands in front of a Pine Hill Building Co. home",
        },
      ],
      body: [
        block(
          "Once you become a Pine Hill Building Co. homeowner, you're considered family. We stand behind our homes with a 1-year home warranty. [check: warranty still offered as stated]",
        ),
      ],
    },
  ],
  homesImage: {
    src: "/images/new-homes/hero.jpg",
    alt: "A completed Pine Hill Building Co. home with a front porch and lawn",
    width: 5683,
    height: 3789,
  },
  faqEyebrow: "Questions",
  faqHeading: "Frequently asked questions",
  faqIntro: "Answers to what homeowners ask us most about building with Pine Hill.",
  faqs: [
    {
      question: "What are the steps in Pine Hill's building process?",
      includeInSchema: true,
      answer: [
        block(
          "Pine Hill's process has five steps: choosing your location and homesite, choosing your home style, arranging financing, building your home, and building a lasting relationship after you move in. We guide you through each one.",
        ),
      ],
    },
    {
      question: "Do I need to have land before I start?",
      includeInSchema: true,
      answer: [
        block(
          "No. The first step in our process is finding the neighborhood and homesite that suits you, and Pine Hill has communities in Lititz, Lancaster, Lebanon and Mechanicsburg. If you already own land, we can also build on your land.",
          [{ text: "build on your land", href: "/build-on-your-land/" }],
        ),
      ],
    },
    {
      question: "What is Pine Hill PLUS pricing?",
      includeInSchema: false,
      answer: [
        block(
          '[check: PLUS pricing not defined on current site] With Pine Hill PLUS pricing, you start with a home that includes more than the basics, such as hardwood or luxury vinyl plank flooring allowances, granite countertops and stainless steel appliances. [check: confirm PLUS = the "Included Home Choices" list on The Difference page]',
        ),
      ],
    },
    {
      question: "How much can I personalize my home?",
      includeInSchema: true,
      answer: [
        block(
          "We offer just enough personal choices to make your home unique to you, without overwhelming you with too many. If there's something you want that isn't on our list of personal choices, just ask. We'll do our best to accommodate it within your budget.",
        ),
      ],
    },
    {
      question: "Can I change a floor plan or bring my own?",
      includeInSchema: false,
      answer: [
        block(
          "You can choose from our home designs, and at Hunsicker Road we also invite you to bring your own plan or let us design one with you. As a custom builder, we'll tailor the details to fit how you live. [check: all communities or only Hunsicker Road?]",
        ),
      ],
    },
    {
      question: "How does financing work for a new build?",
      includeInSchema: true,
      answer: [
        block(
          "We'll give you a list of preferred lenders and ask you to talk with them about construction loans and getting pre-approved to begin the new build process. Our relationships with these lenders are built on years of working together.",
        ),
      ],
    },
    {
      question: "How long does it take to build a Pine Hill home?",
      includeInSchema: false,
      answer: [
        block(
          "[check: no sitewide timeline; Hunsicker Road says \"a 5–6 month build timeline\"]",
        ),
      ],
    },
    {
      question: "How will I stay updated during construction, and what happens after I move in?",
      includeInSchema: false,
      answer: [
        block(
          "We set up meetings throughout construction to keep you updated and informed. After you move in, we stand behind our homes with a 1-year home warranty. [check: warranty still offered as stated] When you build with Pine Hill, you become family.",
        ),
      ],
    },
  ],
  closingCta: {
    image: {
      src: "/images/homepage/difference-welcome.jpg",
      alt: "Guests arriving at the evening entry of a Pine Hill Building Co. home",
      width: 1247,
      height: 832,
    },
    heading: "When you build with Pine Hill, you become family.",
    buttons: [
      { label: "Schedule a Tour", href: "/contact/" },
      { label: "View Homes Available", href: "/homes-available/" },
    ],
  },
  seo: {
    title: "Our Process | Pine Hill Building Co.",
    description:
      "See how Pine Hill Building Co. guides you from choosing your homesite and home design through financing, construction and beyond, in Lititz and Central PA.",
  },
};

const OUR_PROCESS_QUERY = `*[_id == "ourProcessPage"][0]{
  hero{
    eyebrow, heading, supportingLine, buttonLabel, buttonLink,
    image{ alt, asset->{ url, metadata{ dimensions{ width, height } } } }
  },
  intro{ eyebrow, heading, body },
  stepsHeading,
  steps[]{
    stepNumber, title, body, icon,
    image{ alt, asset->{ url, metadata{ dimensions{ width, height } } } }
  },
  faqEyebrow, faqHeading, faqIntro,
  faqs[]{ question, answer, includeInSchema },
  closingCta{
    heading,
    buttons[]{ label, href },
    image{ alt, asset->{ url, metadata{ dimensions{ width, height } } } }
  },
  seo{ title, description }
}`;

type SanityFigure = {
  alt?: string;
  asset?: { url?: string; metadata?: { dimensions?: { width?: number; height?: number } } };
};

function mapPhoto(figure: SanityFigure | undefined, fallback: ProcessPhoto): ProcessPhoto {
  const url = figure?.asset?.url;
  if (!url) return fallback;
  return {
    src: url,
    alt: figure?.alt || fallback?.alt || "Pine Hill Building Co. home",
    width: figure?.asset?.metadata?.dimensions?.width || fallback?.width || 1600,
    height: figure?.asset?.metadata?.dimensions?.height || fallback?.height || 900,
  };
}

function mapPage(raw: Record<string, unknown>): OurProcessPage {
  const seed = ourProcessFallback;
  const hero = (raw.hero as Record<string, unknown> | undefined) ?? {};
  const intro = (raw.intro as Record<string, unknown> | undefined) ?? {};
  const cta = (raw.closingCta as Record<string, unknown> | undefined) ?? {};
  const seo = (raw.seo as Record<string, unknown> | undefined) ?? {};
  const steps = Array.isArray(raw.steps) ? raw.steps : [];
  const faqs = Array.isArray(raw.faqs) ? raw.faqs : [];

  return {
    hero: {
      image: mapPhoto(hero.image as SanityFigure, seed.hero.image),
      eyebrow: String(hero.eyebrow || seed.hero.eyebrow),
      heading: String(hero.heading || seed.hero.heading),
      supportingLine: String(hero.supportingLine || seed.hero.supportingLine),
      buttonLabel: String(hero.buttonLabel || seed.hero.buttonLabel),
      buttonLink: String(hero.buttonLink || seed.hero.buttonLink),
    },
    intro: {
      eyebrow: String(intro.eyebrow || seed.intro.eyebrow),
      heading: String(intro.heading || seed.intro.heading),
      body: (intro.body as PortableBlock[])?.length ? (intro.body as PortableBlock[]) : seed.intro.body,
    },
    stepsHeading: String(raw.stepsHeading || seed.stepsHeading),
    homesImage: mapPhoto(raw.homesImage as SanityFigure, seed.homesImage),
    steps:
      steps.length > 0
        ? steps.map((step: Record<string, unknown>, index: number) => {
            const fallback = seed.steps[index] ?? seed.steps[0];
            return {
              stepNumber: Number(step.stepNumber ?? fallback.stepNumber),
              title: String(step.title || fallback.title),
              navLabel: fallback.navLabel,
              gallerySlug: fallback.gallerySlug,
              galleryOffset: fallback.galleryOffset,
              photos: fallback.photos,
              body: (step.body as PortableBlock[])?.length
                ? (step.body as PortableBlock[])
                : fallback.body,
              icon: String(step.icon || fallback.icon),
              image: mapPhoto(step.image as SanityFigure, fallback.image),
            };
          })
        : seed.steps,
    faqEyebrow: String(raw.faqEyebrow || seed.faqEyebrow),
    faqHeading: String(raw.faqHeading || seed.faqHeading),
    faqIntro: String(raw.faqIntro || seed.faqIntro),
    faqs:
      faqs.length > 0
        ? faqs.map((item: Record<string, unknown>, index: number) => {
            const fallback = seed.faqs[index] ?? seed.faqs[0];
            return {
              question: String(item.question || fallback.question),
              answer: (item.answer as PortableBlock[])?.length
                ? (item.answer as PortableBlock[])
                : fallback.answer,
              includeInSchema: item.includeInSchema !== false,
            };
          })
        : seed.faqs,
    closingCta: {
      image: mapPhoto(cta.image as SanityFigure, seed.closingCta.image),
      heading: String(cta.heading || seed.closingCta.heading),
      buttons: Array.isArray(cta.buttons) && cta.buttons.length
        ? (cta.buttons as { label?: string; href?: string }[]).map((button, index) => ({
            label: String(button.label || seed.closingCta.buttons[index]?.label || "Learn more"),
            href: String(button.href || seed.closingCta.buttons[index]?.href || "/contact/"),
          }))
        : seed.closingCta.buttons,
    },
    seo: {
      title: String(seo.title || seed.seo.title),
      description: String(seo.description || seed.seo.description),
    },
  };
}

export async function getOurProcessPage(): Promise<OurProcessPage> {
  if (!isSanityConfigured()) return ourProcessFallback;
  try {
    const url = new URL(
      `https://${sanityProjectId}.api.sanity.io/v${sanityApiVersion}/data/query/${sanityDataset}`,
    );
    url.searchParams.set("query", OUR_PROCESS_QUERY);
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) return ourProcessFallback;
    const json = (await res.json()) as { result?: Record<string, unknown> | null };
    if (!json.result) return ourProcessFallback;
    return mapPage(json.result);
  } catch {
    return ourProcessFallback;
  }
}
