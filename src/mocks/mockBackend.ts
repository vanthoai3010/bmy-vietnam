import axios, { AxiosResponse } from "axios";
import {
  paginate,
  staticBanners,
  staticClientProducts,
  staticCategoryPosts,
  staticInfoWebsite,
  staticProductCategories,
  staticProducts,
} from "./staticData";

export type MockResponse = {
  status: number;
  body: any;
  headers?: Record<string, string>;
};

const jsonHeaders = { "Content-Type": "application/json" };

const toURL = (input: RequestInfo | URL): URL => {
  if (typeof input === "string") return new URL(input, window.location.origin);
  if (input instanceof URL) return input;
  // Request
  return new URL((input as Request).url, window.location.origin);
};

const normalizePath = (pathname: string) => pathname.replace(/\/+$/, "");

const isApiPath = (pathname: string) => /api\b/.test(pathname);

const match = (pathname: string, suffix: string) =>
  normalizePath(pathname).endsWith(normalizePath(suffix));

export const resolveMock = (
  method: string,
  url: URL,
  data?: any
): MockResponse | null => {
  const pathname = normalizePath(url.pathname);

  // Only handle "...api" endpoints; let normal assets/pages pass
  if (!isApiPath(pathname)) return null;

  // BANNERS
  if (method === "GET" && match(pathname, "/bannersapi")) {
    const type = url.searchParams.get("type");
    const isActive = url.searchParams.get("isActive");

    let items = staticBanners;
    if (type) items = items.filter((b) => b.type === (type as any));
    if (isActive !== null)
      items = items.filter((b) => b.isActive === (isActive === "true"));

    return { status: 200, body: items, headers: jsonHeaders };
  }

  if (method === "GET" && /\/bannersapi\/active\//.test(pathname)) {
    const type = pathname.split("/").pop() || "main";
    const items = staticBanners.filter((b) => b.isActive && b.type === (type as any));
    return { status: 200, body: items, headers: jsonHeaders };
  }

  // PRODUCTS
  if (method === "GET" && match(pathname, "/productsapi")) {
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 16);
    return { status: 200, body: paginate(staticProducts, page, limit), headers: jsonHeaders };
  }

  if (method === "GET" && match(pathname, "/productsapi/basic-info")) {
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 16);
    return {
      status: 200,
      body: paginate(staticProducts, page, limit),
      headers: jsonHeaders,
    };
  }

  if (method === "GET" && /\/productsapi\/bycategory\//.test(pathname)) {
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 16);
    // Category is in path; for now just return all
    return { status: 200, body: paginate(staticProducts, page, limit), headers: jsonHeaders };
  }

  if (method === "GET" && /\/productsapi\/search$/.test(pathname)) {
    const q = (url.searchParams.get("q") || "").toLowerCase();
    const page = Number(url.searchParams.get("page") || 1);
    const limit = Number(url.searchParams.get("limit") || 16);
    const filtered = q
      ? staticProducts.filter((p) => (p.name || "").toLowerCase().includes(q))
      : staticProducts;
    return { status: 200, body: paginate(filtered, page, limit), headers: jsonHeaders };
  }

  if (method === "GET" && /\/productsapi\//.test(pathname) && !/\/productsapi\/(basic-info|bycategory|search)/.test(pathname)) {
    const slug = pathname.split("/").pop() || "";
    const found = staticProducts.find((p) => p.slug === slug);
    return { status: 200, body: found || staticProducts[0] || null, headers: jsonHeaders };
  }

  // CATEGORIES PRODUCT
  if (method === "GET" && match(pathname, "/categories-productsapi")) {
    return { status: 200, body: staticProductCategories, headers: jsonHeaders };
  }

  // CATEGORY POSTS
  if (method === "GET" && match(pathname, "/category-postsapi")) {
    return { status: 200, body: { message: "ok", data: staticCategoryPosts, total: staticCategoryPosts.length }, headers: jsonHeaders };
  }

  // ClientProductService uses /productsapi? (same as above) but expects ClientProduct-like items in data
  // We'll still return Product; most UIs read name/slug/price/thumbnail.

  // INFO WEBSITE
  if (method === "GET" && match(pathname, "/info-websitesapi")) {
    return { status: 200, body: [staticInfoWebsite], headers: jsonHeaders };
  }

  if (method === "GET" && match(pathname, "/info-websitesapi/active")) {
    return { status: 200, body: staticInfoWebsite, headers: jsonHeaders };
  }

  // AUTH (very simple mock)
  if (match(pathname, "/authapi/login") && method === "POST") {
    return {
      status: 200,
      body: {
        message: "ok",
        token: "mock-token",
        user: {
          email: data?.email ?? "demo@example.com",
          role: "admin",
          fullName: "Demo User",
          avatar: "",
        },
      },
      headers: jsonHeaders,
    };
  }

  if (match(pathname, "/authapi/me") && method === "GET") {
    return {
      status: 200,
      body: {
        id: "u-1",
        email: "demo@example.com",
        fullName: "Demo User",
        avatar: "",
        role: "admin",
      },
      headers: jsonHeaders,
    };
  }

  // Default: for non-implemented API, return empty 200 for GET, ok for write
  if (method === "GET") {
    return { status: 200, body: null, headers: jsonHeaders };
  }

  return { status: 200, body: { success: true }, headers: jsonHeaders };
};

export const installMockBackend = () => {
  if (typeof window === "undefined") return;
  if ((window as any).__mockBackendInstalled) return;
  (window as any).__mockBackendInstalled = true;

  // Patch fetch
  const originalFetch = window.fetch.bind(window);
  window.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const method = (init?.method || "GET").toUpperCase();
    const url = toURL(input);

    let bodyData: any = undefined;
    const body = init?.body;
    if (typeof body === "string") {
      try {
        bodyData = JSON.parse(body);
      } catch {
        bodyData = body;
      }
    }

    const mocked = resolveMock(method, url, bodyData);
    if (!mocked) return originalFetch(input as any, init);

    return new Response(JSON.stringify(mocked.body), {
      status: mocked.status,
      headers: mocked.headers,
    });
  }) as any;

  // Patch axios at adapter level (avoid hitting backend)
  const buildAxiosMockResponse = (config: any, mocked: MockResponse): AxiosResponse => ({
    data: mocked.body,
    status: mocked.status,
    statusText: String(mocked.status),
    headers: mocked.headers || {},
    config,
    request: {},
  });

  const createMockAdapter = (fallbackAdapter: any) => {
    return async (config: any) => {
      try {
        const method = (config.method || "GET").toUpperCase();
        const fullUrl = new URL(
          config.url || "",
          config.baseURL || window.location.origin
        );

        let data: any = config.data;
        if (typeof data === "string") {
          try {
            data = JSON.parse(data);
          } catch {
            // keep string
          }
        }

        const mocked = resolveMock(method, fullUrl, data);
        if (mocked) return buildAxiosMockResponse(config, mocked);
      } catch {
        // ignore and fallback
      }

      if (typeof fallbackAdapter === "function") return fallbackAdapter(config);
      return Promise.reject(new Error("No axios adapter available"));
    };
  };

  const originalAdapter = (axios.defaults as any).adapter;
  (axios.defaults as any).adapter = createMockAdapter(originalAdapter);

  const originalCreate = axios.create.bind(axios);
  (axios as any).create = (...args: any[]) => {
    const instance = originalCreate(...args);
    const instAdapter = (instance.defaults as any).adapter;
    (instance.defaults as any).adapter = createMockAdapter(instAdapter);
    return instance;
  };

  // Patch Axios.prototype.request to cover axios instances created before installMockBackend()
  // (e.g. instances exported from src/config/api.ts)
  try {
    const AxiosClass = (axios as any).Axios;
    if (AxiosClass?.prototype && !(AxiosClass.prototype as any).__mockRequestPatched) {
      (AxiosClass.prototype as any).__mockRequestPatched = true;

      const originalRequest = AxiosClass.prototype.request;
      AxiosClass.prototype.request = async function mockRequest(this: any, configOrUrl: any, config?: any) {
        const cfg = typeof configOrUrl === "string" ? { ...(config || {}), url: configOrUrl } : (configOrUrl || {});

        try {
          const method = (cfg.method || "GET").toUpperCase();
          const fullUrl = new URL(cfg.url || "", cfg.baseURL || window.location.origin);

          let data: any = cfg.data;
          if (typeof data === "string") {
            try {
              data = JSON.parse(data);
            } catch {
              // keep string
            }
          }

          const mocked = resolveMock(method, fullUrl, data);
          if (mocked) return buildAxiosMockResponse(cfg, mocked);
        } catch {
          // ignore and fallback
        }

        return originalRequest.call(this, configOrUrl, config);
      };
    }
  } catch {
    // ignore
  }
};
