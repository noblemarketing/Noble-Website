import type { GalleryPhoto, GalleryRoom } from "@/lib/gallery";

function shot(
  src: string,
  caption: string,
  width: number,
  height: number,
  home: string,
): GalleryPhoto {
  return {
    src,
    alt: `${caption} at ${home} by Pine Hill Building Co.`,
    caption,
    width,
    height,
  };
}

function rooms(home: string, groups: [string, string, [string, string, number, number][]][]): GalleryRoom[] {
  return groups
    .filter(([, , photos]) => photos.length > 0)
    .map(([slug, label, photos]) => {
      const items = photos.map(([src, caption, width, height]) => shot(src, caption, width, height, home));
      const cover = items[0];
      return {
        slug,
        label,
        photo: { src: cover.src, alt: cover.alt, width: cover.width, height: cover.height },
        photos: items,
      };
    });
}

export const listingGalleries: Record<string, GalleryRoom[]> = {
  "401-jamesfield-dr": rooms("401 Jamesfield Drive", [
    ["exterior", "Exterior", [
      ["/images/homes/401-jamesfield-dr/exterior.jpg", "Front of Home", 1536, 1023],
    ]],
    ["kitchen", "Kitchen", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-57-1024x681.jpg", "Charleston II Kitchen", 1024, 681],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-64-1-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-66-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-71-1024x680.jpg", "Kitchen to Dining Room", 1024, 680],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-79-1024x1536.jpg", "Charleston Scullery", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-84-1024x1537.jpg", "Scullery to Kitchen", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-107-1024x683.jpg", "Kitchen", 1024, 683],
    ]],
    ["living", "Living", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-30-1024x1536.jpg", "Front Hallway", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-32-1-1024x683.jpg", "Home Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-37-1024x683.jpg", "Home Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-49-1-1024x683.jpg", "Entryway to Family Room", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-52-1024x682.jpg", "Family Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-54-1-1024x683.jpg", "Family Room", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-60-1024x683.jpg", "Family Room", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-89-1024x1536.jpg", "Drop Zone", 1024, 1536],
    ]],
    ["primary", "Primary suite", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-161-1024x683.jpg", "Owners Bedroom", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-164-1024x683.jpg", "Owners Bedroom", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-165-1024x1536.jpg", "Owners Bedroom Coffee Bar", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-168-1024x682.jpg", "Owners Bedroom", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-169-1024x682.jpg", "Owners Bathroom", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-170-1024x1537.jpg", "Owners Bath Entry", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-171-1024x682.jpg", "Charleston Owners Bath", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-177-1024x1537.jpg", "Owners Closet", 1024, 1537],
    ]],
    ["baths", "Baths", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-43-1024x1536.jpg", "Full Bathroom", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-152-1024x1537.jpg", "Jack and Jill Bath", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-153-1024x1536.jpg", "Charleston Jack & Jill Shower", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-154-1024x1537.jpg", "Jack and Jill Bath", 1024, 1537],
    ]],
    ["bedrooms", "Bedrooms", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-41-1-1024x682.jpg", "First Floor Bedroom - Flex Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-142-1024x683.jpg", "Bedroom 2", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-149-1024x683.jpg", "Bedroom 3", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-151-1024x683.jpg", "Bedroom 3", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-156-1024x682.jpg", "Bedroom 4", 1024, 682],
    ]],
    ["outdoor", "Outdoor", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-27-1024x683.jpg", "Outdoor Living Area", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/08/BSV-23-1-1024x679.jpg", "Outdoor Living Area", 1024, 679],
    ]],
  ]),
  "433-jamesfield-dr": rooms("433 Jamesfield Drive", [
    ["exterior", "Exterior", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/87-web-or-mls-BSV-2-1024x682.jpeg", "Front of Home", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/88-web-or-mls-BSV-3-1024x682.jpeg", "Front of Home", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/90-web-or-mls-BSV-5.jpeg", "Front of Home", 1024, 683],
    ]],
    ["kitchen", "Kitchen", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/25-web-or-mls-BSV-34-1024x682.jpg", "Kitchen", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/28-web-or-mls-BSV-37-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/30-web-or-mls-BSV-39-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/42-web-or-mls-BSV-51.jpg", "Scullery", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/43-web-or-mls-BSV-52.jpg", "Scullery", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/47-web-or-mls-BSV-56-1024x682.jpg", "Scullery", 1024, 682],
    ]],
    ["living", "Living", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/11-web-or-mls-BSV-20-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/1-web-or-mls-BSV-10-1024x682.jpg", "Foyer", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/2-web-or-mls-BSV-11.jpg", "Study", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/3-web-or-mls-BSV-12-1024x683.jpg", "Study", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/10-web-or-mls-BSV-19.jpg", "Stairway", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/12-web-or-mls-BSV-21-1024x682.jpg", "Family Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/15-web-or-mls-BSV-24-1024x683.jpg", "Family Room", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/17-web-or-mls-BSV-26-1024x683.jpg", "Family Room", 1024, 683],
    ]],
    ["primary", "Primary suite", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/71-web-or-mls-BSV-80.jpg", "Primary Suite", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/72-web-or-mls-BSV-81-1024x683.jpg", "Primary Suite", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/74-web-or-mls-BSV-83-1024x683.jpg", "Primary Suite", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/78-web-or-mls-BSV-87.jpg", "Primary Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/79-web-or-mls-BSV-88-1024x683.jpg", "Primary Bath", 1024, 683],
    ]],
    ["baths", "Baths", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/68-web-or-mls-BSV-77.jpg", "First Floor Flex Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/57-web-or-mls-BSV-66.jpg", "Ensuite Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/62-web-or-mls-BSV-71.jpg", "Jack and Jill Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/05/63-web-or-mls-BSV-72.jpg", "Jack and Jill Bath", 1024, 683],
    ]],
  ]),
  "837-wheatfield-ln": rooms("837 Wheatfield Lane", [
    ["exterior", "Exterior", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Front-of-Home-2-1-1024x682.jpg", "Front of Home", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Front-of-home-Left-1024x683.jpg", "Front of Home", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Front-of-home-Garage-Doors-1024x682.jpg", "Garage Doors", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Back-of-House-1024x682.jpg", "Back of Home", 1024, 682],
    ]],
    ["kitchen", "Kitchen", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Kitchen-3-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Kitchen-2-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Kitchen-4-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Scullery-3-1024x682.jpg", "Scullery", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Scullery-1024x1536.jpg", "Scullery", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Scullery-2-1024x1535.jpg", "Scullery", 1024, 1535],
    ]],
    ["living", "Living", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Foyer-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Foyer-2-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Foyer-to-Family-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Office-Doors-1024x1536.jpg", "Office Doors", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Office-1024x683.jpg", "Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/office-2-1024x683.jpg", "Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Office-3-1024x683.jpg", "Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Family-Room-1024x682.jpg", "Family Room", 1024, 682],
    ]],
    ["primary", "Primary suite", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Suite-entrance-1024x1538.jpg", "Primary Suite Entrance", 1024, 1538],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Bedroom-1024x683.jpg", "Primary Bedroom", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Bed-2-1024x682.jpg", "Primary Bedroom", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primar-Bed-3-1024x682.jpg", "Primary Bedroom", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Bath-Entrance-1024x1538.jpg", "Primary Bath Entrance", 1024, 1538],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Bath-2-1024x1537.jpg", "Primary Bath 2", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Bath-1024x1537.jpg", "Primary Bath", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Primary-Bath-3-1024x682.jpg", "Primary Bath", 1024, 682],
    ]],
    ["baths", "Baths", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Powder-Room-1024x1537.jpg", "Powder Room", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Flex-Bath--1024x1535.jpg", "Flex Bath", 1024, 1535],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/JJ-Bath-1024x1536.jpg", "J&J Bath", 1024, 1536],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/JJ-Bath-Shower-1024x1537.jpg", "J&J Bath Shower", 1024, 1537],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Bath-2-1024x1535.jpg", "Ensuite Bath", 1024, 1535],
    ]],
    ["bedrooms", "Bedrooms", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Flex-Room-2-1024x682.jpg", "Flex Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Flex-Room-3-1024x682.jpg", "Flex Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Flex-Room-1024x682.jpg", "Flex Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Bed-4-2-1024x683.jpg", "Bedroom 2", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Bed-4-1024x683.jpg", "Bedroom 2", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Bed-3-1024x682.jpg", "Bedroom 3", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Bed-2-1024x683.jpg", "Bedroom 4", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/06/Bed-2-2-1024x682.jpg", "Bedroom 4", 1024, 682],
    ]],
  ]),
  "407-cannon-way": rooms("407 Cannon Way", [
    ["exterior", "Exterior", [
      ["/images/homes/407-cannon-way/aerial.jpg", "Front of Home", 1024, 576],
      ["/images/homes/407-cannon-way/exterior.jpg", "Front of Home", 1440, 1016],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/CL-003-Raleigh-1024x683.webp", "Front of Home", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/21-1024x683.jpg", "Back of Home", 1024, 683],
    ]],
    ["kitchen", "Kitchen", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/2-1024x684.jpg", "Kitchen", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/14-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/32-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/15-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/30-1024x684.jpg", "Kitchen", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/6a-1024x685.jpg", "Kitchen", 1024, 685],
    ]],
    ["living", "Living", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/23-1024x684.jpg", "Foyer", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/24-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/42a-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/3-1024x684.jpg", "Drop Zone", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/7-1024x683.jpg", "Study", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/34-1024x683.jpg", "Dining Area", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/25-1024x683.jpg", "Dining Area", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/1--1024x683.jpg", "Family Room", 1024, 683],
    ]],
    ["primary", "Primary suite", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/37-1024x684.jpg", "Owners Bedroom", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/36-1024x683.jpg", "Owners Bedroom", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/4-1024x684.jpg", "Owners Bathroom", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/22-1024x683.jpg", "Owners Bathroom", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/38-1024x684.jpg", "Owners Walk in Closet", 1024, 684],
    ]],
    ["baths", "Baths", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/9-1024x684.jpg", "Powder Room", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/20-1024x684.jpg", "Secondary Bath", 1024, 684],
    ]],
    ["bedrooms", "Bedrooms", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/12-1024x683.jpg", "Bedroom", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/28-1024x683.jpg", "Bedroom", 1024, 683],
    ]],
    ["outdoor", "Outdoor", [
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/35-1024x684.jpg", "Deck", 1024, 684],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/8-1024x683.jpg", "Deck", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/11-1024x683.jpg", "Walk Out Basement", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2025/11/19-1024x683.jpg", "Walk Out Basement", 1024, 683],
    ]],
  ]),
  "421-cannon-way": rooms("421 Cannon Way", [
    ["exterior", "Exterior", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/2-web-or-mls-BSV-2-1024x576.jpeg", "Westbrooke Farmhouse", 1024, 576],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/3-web-or-mls-BSV-3-1024x576.jpeg", "Westbrooke", 1024, 576],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/4-web-or-mls-BSV-4-1024x576.jpeg", "Westbrooke", 1024, 576],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/8-web-or-mls-BSV-8-1024x576.jpeg", "Westbrooke", 1024, 576],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/14-web-or-mls-BSV-14.jpeg", "Front Door", 1024, 683],
    ]],
    ["kitchen", "Kitchen", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/43-web-or-mls-BSV-43-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/44-web-or-mls-BSV-44-1024x683.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/45-web-or-mls-BSV-45.jpg", "Kitchen", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/60-web-or-mls-BSV-60-1024x683.jpg", "Scullery", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/61-web-or-mls-BSV-61.jpg", "Scullery", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/62-web-or-mls-BSV-62.jpg", "Scullery", 1024, 683],
    ]],
    ["living", "Living", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/18-web-or-mls-BSV-18-1024x683.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/21-web-or-mls-BSV-21.jpg", "Foyer", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/28-web-or-mls-BSV-28-1024x682.jpg", "Foyer", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/24-web-or-mls-BSV-24-1024x683.jpg", "Home Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/26-web-or-mls-BSV-26-1024x683.jpg", "Home Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/27-web-or-mls-BSV-27-1024x683.jpg", "Home Office", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/23-web-or-mls-BSV-23-1024x682.jpg", "Family Room", 1024, 682],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/30-web-or-mls-BSV-30-1024x683.jpg", "Family Room", 1024, 683],
    ]],
    ["primary", "Primary suite", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/66-web-or-mls-BSV-66-1024x683.jpg", "First Floor Owners Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/67-web-or-mls-BSV-67.jpg", "First Floor Owners Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/69-web-or-mls-BSV-69.jpg", "First Floor Owner Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/70-web-or-mls-BSV-70.jpg", "First Floor Owners Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/76-web-or-mls-BSV-76-1024x683.jpg", "First Floor Owners Suite", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/78-web-or-mls-BSV-78-1024x682.jpg", "First Floor Owners Suite", 1024, 682],
    ]],
    ["baths", "Baths", [
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/29-web-or-mls-BSV-29.jpg", "Powder Room", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/87-web-or-mls-BSV-87-1024x683.jpg", "Second Floor Bath", 1024, 683],
      ["https://www.phbchomes.com/wp-content/uploads/2026/03/89-web-or-mls-BSV-89.jpg", "Second Floor Bath", 1024, 683],
    ]],
  ]),
};

