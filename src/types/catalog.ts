export interface ProductSpecification {
  key: string;
  value: string;
}

export interface StoreProduct {
  id: string;
  sku: string;
  name: string;
  slug: string;
  description: string;
  category: string;
  price: number;
  taxRate: number;
  isTaxInclusive: boolean;
  inventoryKind: string;
  stockQuantity: number;
  baseUnitCode: string;
  baseUnitName: string;
  imageUrl: string | null;
  additionalImages: string[];
  specifications: ProductSpecification[];
  tags: string[];
  updatedAt: string;
}

export interface StorePagination {
  limit: number;
  total: number;
  nextCursor: string | null;
}

export interface StoreProductsApiResponse {
  products: StoreProduct[];
  pagination: StorePagination;
}

export interface CatalogSnapshot {
  products: StoreProduct[];
  categories: { name: string; count: number }[];
  total: number;
  syncedAt: string;
  error: string | null;
}
