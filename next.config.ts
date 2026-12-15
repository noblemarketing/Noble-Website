import type { NextConfig } from "next";

function redirect(source: string, destination: string) {
  return { source, destination, permanent: true as const };
}

const nextConfig: NextConfig = {
  transpilePackages: ["react-pageflip", "page-flip"],
  images: {
    qualities: [75, 90],
    remotePatterns: [
      { protocol: "https", hostname: "www.phbchomes.com" },
      { protocol: "https", hostname: "cdn.sanity.io" },
    ],
  },
  trailingSlash: true,
  async redirects() {
    return [
      redirect("/new-homes", "/available-homes/"),
      redirect("/homes/:slug", "/available-homes/:slug/"),
      redirect("/personal-options", "/gallery/personal-choices/"),
      redirect("/options", "/gallery/personal-choices/"),
      redirect("/homes-available", "/available-homes/"),
      redirect("/about-us/our-process", "/our-process/"),
      redirect("/about-us/testimonials", "/about/"),
      redirect("/our-blog", "/"),
      redirect("/about-us", "/about/"),
      redirect("/about-us/the-difference", "/the-difference/"),
      redirect("/our-communities", "/communities/"),
      redirect("/new-home-communities/1362-2", "/communities/cumberland-county-homesites/"),
      redirect("/new-home-communities/:slug", "/communities/:slug/"),
      redirect("/home-builder-plans/1226-2", "/home-designs/mchenry/"),
      redirect("/home-builder-plans/1508-2", "/available-homes/11-sailfish-dr/"),
      redirect("/home-designs/11-sailfish", "/available-homes/11-sailfish-dr/"),
      redirect("/home-builder-plans/745-2", "/home-designs/hartsville/"),
      redirect("/home-builder-plans/866-2", "/home-designs/franklin/"),
      redirect("/home-builder-plans/:slug", "/home-designs/:slug/"),
      redirect("/build-on-your-lot", "/build-on-your-land/"),
      redirect("/available-homes/photo-gallery/pine-hill-building-co-options", "/gallery/personal-choices/"),
      redirect("/available-homes/photo-gallery", "/gallery/"),
      redirect("/contact-us", "/contact/"),
      redirect("/contact-us/warranty-request", "/contact/warranty-request/"),
      redirect("/new-homes-for-sale/1225-hunsicker-rd-lancaster", "/available-homes/1225-hunsicker-rd/"),
      redirect("/new-homes-for-sale/1233-hunsicker-rd", "/available-homes/1233-hunsicker-rd/"),
      redirect("/new-homes-for-sale/3-balsam-lane-lititz", "/available-homes/3-balsam-lane/"),
      redirect("/new-homes-for-sale/401-jamesfield-drive", "/available-homes/401-jamesfield-dr/"),
      redirect("/new-homes-for-sale/433-jamesfield-drive", "/available-homes/433-jamesfield-dr/"),
      redirect("/new-homes-for-sale/407-cannon-way-lebanon", "/available-homes/407-cannon-way/"),
      redirect("/new-homes-for-sale/421-cannon-way-lebanon", "/available-homes/421-cannon-way/"),
      redirect("/new-homes-for-sale/836-wheatfield-ln-lebanon", "/available-homes/836-wheatfield-ln/"),
      redirect("/new-homes-for-sale/837-wheatfield-ln-lebanon", "/available-homes/837-wheatfield-ln/"),
      redirect("/new-homes-for-sale/840-wheatfield-lane-lebanon", "/available-homes/840-wheatfield-ln/"),
    ];
  },
};

export default nextConfig;
