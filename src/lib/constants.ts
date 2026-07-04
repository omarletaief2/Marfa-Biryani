export const siteConfig = {
  name: "Marfa Biryani",
  nameArabic: "مطعم مرفا برياني",
  tagline: "Authentic Biryani Crafted with Tradition",
  description:
    "Experience Dubai's authentic biryani made with aromatic spices, fresh ingredients, and generations of culinary tradition.",
  location: "Dubai",
  phone: "+971 50 431 3427",
  googleRating: 4.8,
  googleMapsUrl: "https://maps.google.com/?q=Marfa+Biryani+Dubai",
};

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "Menu", href: "/#menu" },
  { label: "Reservation", href: "/reservation" },
  { label: "Gallery", href: "/#gallery" },
  { label: "About", href: "/#about" },
  { label: "Location", href: "/#location" },
  { label: "Contact", href: "/#contact" },
];

export const featuredDishes: {
  id: number; title: string; description: string; price: string; image: string;
}[] = [];

export const menuCategories: {
  id: string; type: string; title: string;
  items: { name: string; price: string; includes?: string[] }[];
}[] = [];

export const whyChooseUs: {
  id: number; title: string; description: string; icon: string;
}[] = [];

export const galleryImages: {
  id: number; src: string; alt: string; span: string;
}[] = [];

export const reviews: {
  id: number; name: string; location: string; rating: number; quote: string;
}[] = [];
