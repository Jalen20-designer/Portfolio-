import { useCallback, useEffect, useState } from "react";
import { profile } from "./data.js";
import { prefersReducedMotion } from "./useScrollFrame.js";

export const ROUTES = {
  home: "/",
  about: "/about",
  projects: "/projects",
  services: "/services",
  contact: "/contact",
};

const VALID_ROUTES = new Set(Object.values(ROUTES));

const PAGE_TITLES = {
  "/": `${profile.name} | ${profile.role}`,
  "/about": `About | ${profile.name}`,
  "/projects": `Projects | ${profile.name}`,
  "/services": `Services & Stack | ${profile.name}`,
  "/contact": `Contact | ${profile.name}`,
};

function parseHash() {
  if (typeof window === "undefined") return ROUTES.home;
  const raw = window.location.hash.replace(/^#/, "");
  if (!raw || raw === "/" || raw === "top") return ROUTES.home;
  const normalized = raw.startsWith("/") ? raw.toLowerCase() : `/${raw.toLowerCase()}`;
  if (normalized === "/skills") return ROUTES.services;
  if (normalized === "/education" || normalized === "/resume") return ROUTES.about;
  return VALID_ROUTES.has(normalized) ? normalized : ROUTES.home;
}

export function routeHref(path) {
  return path === ROUTES.home ? "#/" : `#${path}`;
}

function resetScroll() {
  window.scrollTo({ top: 0, behavior: "instant" });
  const container = document.getElementById("page-scroll-container");
  if (container) container.scrollTop = 0;
}

export default function useRoute() {
  const [route, setRoute] = useState(parseHash);
  const [announcement, setAnnouncement] = useState("");

  useEffect(() => {
    document.title = PAGE_TITLES[route] || PAGE_TITLES["/"];
  }, [route]);

  useEffect(() => {
    const onHashChange = () => {
      const next = parseHash();
      setRoute(next);
      resetScroll();
      setAnnouncement(`Navigated to ${PAGE_TITLES[next] || "Home"}`);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((path) => {
    const target = VALID_ROUTES.has(path) ? path : ROUTES.home;
    const nextHash = routeHref(target);

    const commit = () => {
      if (window.location.hash !== nextHash) {
        window.history.pushState(null, "", nextHash);
      }
      setRoute(target);
      resetScroll();
      setAnnouncement(`Navigated to ${PAGE_TITLES[target] || "Home"}`);
    };

    if (
      typeof document !== "undefined" &&
      typeof document.startViewTransition === "function" &&
      !prefersReducedMotion()
    ) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }, []);

  // Also handle browser Back/Forward triggered via pushState.
  useEffect(() => {
    const onPopState = () => {
      const next = parseHash();
      setRoute(next);
      resetScroll();
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return { route, navigate, announcement };
}
