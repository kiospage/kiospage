export declare const DEFAULT_BASE_URL: string;

export declare const DEMO_HUBS: Readonly<{
  billing: '/demo-billing';
  kedai: '/demo-kedai';
  travel: '/demo-travel';
  jastip: '/demo-jastip';
  rental: '/demo-rental';
  toko: '/demo-toko';
}>;

export type DemoSlug = keyof typeof DEMO_HUBS;

export interface KiosPagePackage {
  id: string;
  name: string;
  tagline?: string;
  price_monthly: number;
  [key: string]: unknown;
}

export interface KiosPageCatalogResponse {
  success: boolean;
  brand?: Record<string, unknown>;
  domain?: Record<string, unknown>;
  payment?: Record<string, unknown>;
  packages: KiosPagePackage[];
  [key: string]: unknown;
}

export interface ClientOptions {
  baseUrl?: string;
  fetchImpl?: typeof fetch;
}

export declare function getDemoUrl(slug: DemoSlug, baseUrl?: string): string;
export declare function buildSubdomainUrl(name: string, domain?: string): string;
export declare function fetchCatalog(options?: ClientOptions): Promise<KiosPageCatalogResponse>;
export declare function listPackages(options?: ClientOptions): Promise<KiosPagePackage[]>;
