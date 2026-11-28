import type { Href } from "expo-router";

export interface SpaceHome {
  id: string;
  headline: string;
  image: string;
  href: Href;
  size: string;
  buttonText: string;
}

export const spacesHome: SpaceHome[] = [
  {
    id: "kitchen",
    headline: "Stunning Kitchens",
    image:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&h=600&q=80",
    href: "/2_spaces/kitchen",
    size: "small",
    buttonText: "Explore Kitchens",
  },
  {
    id: "bathroom",
    headline: "Elegant Bathrooms",
    image:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&h=600&q=80",
    href: "/2_spaces/bathroom",
    size: "small",
    buttonText: "Home-Like Spas",
  },
  {
    id: "bar&wine",
    headline: "Bar & Wine Spaces",
    image:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&h=600&q=80",
    href: "/2_spaces/bar&wine",
    size: "small",
    buttonText: "Entertain at Home",
  },
  {
    id: "utility",
    headline: "Hardworking Utility Rooms",
    image:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&h=600&q=80",
    href: "/2_spaces/utility",
    size: "small",
    buttonText: "Get Organized",
  },
  {
    id: "outdoor",
    headline: "Outdoor",
    image:
      "https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=800&h=600&q=80",
    href: "/2_spaces/outdoor",
    size: "small",
    buttonText: "For the Outdoors",
  },
];
