import { Headphones, Laptop, Smartphone, Tv } from "lucide-react";

export const categories = [
  { slug: "phones", name: "Phones", icon: Smartphone },
  { slug: "computers", name: "Computers", icon: Laptop },
  { slug: "tv-audio", name: "TV and audio", icon: Tv },
  { slug: "accessories", name: "Accessories", icon: Headphones },
] as const;
