export const BUSINESS = {
  name: "Zozo Flowers",
  headline: "Handcrafted Floral Arrangements & Event Florals in East Orlando",
  subheadline:
    "Custom bouquets, wedding florals, and same-day Orlando delivery from our East Colonial Drive studio.",
  address: "13781 E Colonial Dr Ste G, Orlando, FL 32826",
  street: "13781 E Colonial Dr Ste G",
  city: "Orlando",
  region: "FL",
  postalCode: "32826",
  phoneDisplay: "(689) 271-3570",
  phoneTel: "+16892713570",
  email: "zozoflowershop@gmail.com",
  seoTitle:
    "Zozo Flowers | Custom Floral Arrangements & Event Florist in Orlando, FL",
  metaDescription:
    "Visit Zozo Flowers on E Colonial Dr in Orlando, FL (32826) for custom flower arrangements, wedding & event florals, and local delivery. Call (689) 271-3570.",
} as const;

export const SAMPLE_HOURS = [
  { day: "Monday – Saturday", hours: "9:00 AM – 6:00 PM" },
  { day: "Sunday", hours: "10:00 AM – 4:00 PM" },
] as const;

export const SAMPLE_HOURS_SHORT =
  "Sample hours: Mon–Sat 9:00 AM–6:00 PM · Sun 10:00 AM–4:00 PM";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/shop/", label: "Shop" },
  { href: "/weddings-events/", label: "Weddings & Events" },
  { href: "/custom-orders/", label: "Custom Orders" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/delivery-areas/", label: "Delivery" },
  { href: "/about/", label: "About" },
  { href: "/contact/", label: "Contact" },
] as const;

export const MAP_EMBED_SRC =
  "https://maps.google.com/maps?q=13781%20E%20Colonial%20Dr%20Ste%20G%2C%20Orlando%2C%20FL%2032826&z=16&output=embed";

export const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=13781+E+Colonial+Dr+Ste+G+Orlando+FL+32826";
