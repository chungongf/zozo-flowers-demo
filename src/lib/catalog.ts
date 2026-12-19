export type ArrangementCategory =
  | "Romantic"
  | "Bright Seasonal"
  | "Sympathy"
  | "Tropical Florida"
  | "Everyday Studio";

export type Arrangement = {
  id: string;
  name: string;
  category: ArrangementCategory;
  image: string;
  alt: string;
  samplePrice: string;
  description: string;
};

export const ARRANGEMENT_CATEGORIES = [
  "All",
  "Romantic",
  "Bright Seasonal",
  "Sympathy",
  "Tropical Florida",
  "Everyday Studio",
] as const;

export const ARRANGEMENTS: Arrangement[] = [
  {
    id: "colonial-romance",
    name: "Colonial Romance",
    category: "Romantic",
    image: "/images/romantic-garden-roses.webp",
    alt: "Garden roses in blush, cream, and raspberry tones arranged in a glass vase",
    samplePrice: "$85",
    description:
      "Garden roses, ranunculus, and soft greenery in a hand-tied romantic palette.",
  },
  {
    id: "blush-ranunculus",
    name: "Blush Ranunculus Wrap",
    category: "Romantic",
    image: "/images/romantic-ranunculus.webp",
    alt: "Close-up of blush and ivory ranunculus blooms",
    samplePrice: "$72",
    description:
      "A compact wrap of ruffled ranunculus for anniversaries and quiet celebrations.",
  },
  {
    id: "sunlit-seasonal",
    name: "Sunlit Seasonal",
    category: "Bright Seasonal",
    image: "/images/bright-sunflowers.webp",
    alt: "Bright yellow sunflowers clustered together in full bloom",
    samplePrice: "$68",
    description:
      "Seasonal sunflowers and garden stems with a cheerful East Orlando studio feel.",
  },
  {
    id: "coral-garden",
    name: "Coral Garden Mix",
    category: "Bright Seasonal",
    image: "/images/bright-seasonal.webp",
    alt: "Dense cluster of coral and red seasonal garden blooms",
    samplePrice: "$64",
    description:
      "A bright seasonal mix designed for birthdays, thank-yous, and desk delivery.",
  },
  {
    id: "ivory-remembrance",
    name: "Ivory Remembrance",
    category: "Sympathy",
    image: "/images/sympathy-lilies.webp",
    alt: "White lilies and roses resting on soft ivory fabric",
    samplePrice: "$95",
    description:
      "White lilies and quiet greenery for sympathy, memorial, and comfort deliveries.",
  },
  {
    id: "palm-and-bloom",
    name: "Palm & Bloom",
    category: "Tropical Florida",
    image: "/images/tropical-leaves.webp",
    alt: "Lush tropical monstera leaves with deep green texture",
    samplePrice: "$78",
    description:
      "Tropical foliage with Florida-bright blooms for home, office, or event tables.",
  },
  {
    id: "studio-tulips",
    name: "Studio Tulip Jar",
    category: "Everyday Studio",
    image: "/images/everyday-tulips.webp",
    alt: "Pink tulips arranged in a clear glass jar with a cream ribbon",
    samplePrice: "$48",
    description:
      "An everyday studio jar of tulips for pickup on East Colonial Drive.",
  },
  {
    id: "weekday-vase",
    name: "Weekday Garden Vase",
    category: "Everyday Studio",
    image: "/images/everyday-vase.webp",
    alt: "Peach and ivory garden bouquet in a glass vase with a silk ribbon",
    samplePrice: "$58",
    description:
      "A ready-to-gift vase arrangement from the studio workbench.",
  },
];

export type GalleryCategory = "Arrangements" | "Bridal & Events" | "Studio Work";

export type GalleryItem = {
  id: string;
  title: string;
  category: GalleryCategory;
  image: string;
  alt: string;
};

export const GALLERY_CATEGORIES = [
  "All",
  "Arrangements",
  "Bridal & Events",
  "Studio Work",
] as const;

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "g1",
    title: "Hand-tied garden bouquet",
    category: "Arrangements",
    image: "/images/hero-bouquet.webp",
    alt: "Lush hand-tied bouquet of roses, berries, and eucalyptus",
  },
  {
    id: "g2",
    title: "Pastel wrapped roses",
    category: "Arrangements",
    image: "/images/signature-pastel.webp",
    alt: "Pastel rose and carnation bouquet wrapped in kraft paper",
  },
  {
    id: "g3",
    title: "Peony and garden rose study",
    category: "Arrangements",
    image: "/images/romantic-peony.webp",
    alt: "Peach, blush, and ivory peonies with garden roses",
  },
  {
    id: "g4",
    title: "Bridal bouquet in evening light",
    category: "Bridal & Events",
    image: "/images/wedding-bridal.webp",
    alt: "Bride holding a mixed bouquet of roses, greenery, and peach blooms",
  },
  {
    id: "g5",
    title: "Ceremony aisle florals",
    category: "Bridal & Events",
    image: "/images/wedding-hands.webp",
    alt: "Wedding couple holding hands over a peach rose bouquet",
  },
  {
    id: "g6",
    title: "Reception tablescape",
    category: "Bridal & Events",
    image: "/images/wedding-tablescape.webp",
    alt: "Long reception table with glass vases of garden flowers",
  },
  {
    id: "g7",
    title: "Hydrangea centerpieces",
    category: "Bridal & Events",
    image: "/images/event-centerpiece.webp",
    alt: "Pink hydrangea and rose centerpieces on a set dining table",
  },
  {
    id: "g8",
    title: "Ribbon finishing on the bench",
    category: "Studio Work",
    image: "/images/studio-hands.webp",
    alt: "Florist hands tying a blush ribbon around a mixed bouquet",
  },
  {
    id: "g9",
    title: "Market buckets and wraps",
    category: "Studio Work",
    image: "/images/studio-market.webp",
    alt: "Flower market stall with buckets of roses, tulips, and greenery",
  },
  {
    id: "g10",
    title: "Tulip jar arrangement",
    category: "Arrangements",
    image: "/images/everyday-tulips.webp",
    alt: "Pink tulips in a glass jar on a sunlit white surface",
  },
  {
    id: "g11",
    title: "White lily sympathy bouquet",
    category: "Arrangements",
    image: "/images/sympathy-white-lily.webp",
    alt: "White lilies held against a dark background",
  },
  {
    id: "g12",
    title: "Tropical foliage accent",
    category: "Studio Work",
    image: "/images/tropical-monstera.webp",
    alt: "Hands holding a white planter of tropical monstera leaves",
  },
];
