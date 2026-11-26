import { useEffect } from "react";
import { useLocation } from "wouter";
import {
  DEFAULT_DESCRIPTION, DEFAULT_SHARE_IMAGE, DEFAULT_TITLE, absoluteUrl, getPublicPageSeo,
} from "@shared/seo";

function setMeta(attr: "name" | "property", key: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

function setCanonical(href: string | null) {
  let el = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!href) { el?.remove(); return; }
  if (!el) {
    el = document.createElement("link");
    el.rel = "canonical";
    document.head.appendChild(el);
  }
  el.href = href;
}

/**
 * Keeps the document title, description, canonical and share tags in sync
 * with the current route during client-side navigation. The server injects
 * the same values on first load (server/seo.ts). Public profiles (/u/...)
 * manage their own title.
 */
export function SeoManager() {
  const [location] = useLocation();

  useEffect(() => {
    if (location.startsWith("/u/")) return;
    const page = getPublicPageSeo(location);
    const title = page?.title ?? DEFAULT_TITLE;
    const description = page?.description ?? DEFAULT_DESCRIPTION;
    const image = absoluteUrl((page?.image ?? DEFAULT_SHARE_IMAGE).path);

    document.title = title;
    setMeta("name", "description", description);
    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);
    if (page) setMeta("property", "og:url", absoluteUrl(page.path));
    setCanonical(page ? absoluteUrl(page.path) : null);
  }, [location]);

  return null;
}
