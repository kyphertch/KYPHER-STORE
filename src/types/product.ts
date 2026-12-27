export type CategorySlug = "phones" | "computers" | "tv-audio" | "accessories";

export type Product = {
  id: string;
  name: string;
  category: CategorySlug;
  price: number;
  stock: number;
  images: string[];
  description: string;
  specs: Record<string, string>;
  previousPrice?: number;
  collections: ("trending" | "new" | "best")[];
};
