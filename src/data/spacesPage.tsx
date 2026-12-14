export interface SpacesPage {
  id: string;
  slug: string;
  label: string;
  hero: {
    eyebrow: string;
    title: string;
    lead: string;
    image: string;
    cta: {
      label: string;
      href: string;
    };
  };
  spotlight: {
    eyebrow: string;
    title: string;
    copy: string;
    alt: string;
    cta: {
      label: string;
      href: string;
    };
  };
  inspiration: {
    eyebrow: string;
    title: string;
    items: {
      appId: string;
      caption: string;
      alt: string;
    }[];
  };
}

const page: SpacesPage = {
  id: "sp-001",
  slug: "kitchens",
  label: "Kitchens",
  hero: {
    eyebrow: "",
    title: "",
    lead: "",
    image: "https://via.placeholder.com/150",
    cta: {
      label: "",
      href: "",
    },
  },
  spotlight: {
    eyebrow: "",
    title: "",
    copy: "",
    alt: "",
    cta: {
      label: "",
      href: "",
    },
  },
  inspiration: {
    eyebrow: "",
    title: "",
    items: [
      { appId: "1", caption: "", alt: "" },
      { appId: "2", caption: "", alt: "" },
      { appId: "3", caption: "", alt: "" },
      { appId: "4", caption: "", alt: "" },
      { appId: "5", caption: "", alt: "" },
      { appId: "6", caption: "", alt: "" },
    ],
  },
};

export default page;
