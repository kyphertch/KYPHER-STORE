"use client";

import { createContext, useContext } from "react";
import type { Product } from "@/types/product";

const CatalogContext = createContext<{ products: Product[] }>({ products: [] });

export function CatalogProvider({ children, ...value }: { products: Product[]; children: React.ReactNode }) {
  return <CatalogContext value={value}>{children}</CatalogContext>;
}

export const useCatalog = () => useContext(CatalogContext);
