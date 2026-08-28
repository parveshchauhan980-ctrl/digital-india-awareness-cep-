import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { RoutePath } from "@/data/navigation";

const VALID_ROUTES: RoutePath[] = [
  "home",
  "about",
  "project",
  "initiatives",
  "benefits",
  "how-it-works",
  "digital-safety",
  "quiz",
  "survey",
  "contact",
];

function readHash(): string {
  if (typeof window === "undefined") return "home";
  const raw = window.location.hash.replace(/^#\/?/, "").trim();
  if (!raw) return "home";
  return raw.split("?")[0];
}

type RouterValue = {
  path: string;
  route: RoutePath | null;
  navigate: (path: string) => void;
};

const RouterContext = createContext<RouterValue>({
  path: "home",
  route: "home",
  navigate: () => {},
});

export function RouterProvider({ children }: { children: ReactNode }) {
  const [path, setPath] = useState<string>(readHash);

  useEffect(() => {
    const onHashChange = () => setPath(readHash());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const navigate = useCallback((next: string) => {
    const target = next.replace(/^#\/?/, "").split("?")[0];
    if (readHash() === target) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    window.location.hash = `#/${target}`;
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [path]);

  const value = useMemo<RouterValue>(
    () => ({
      path,
      route: (VALID_ROUTES as string[]).includes(path)
        ? (path as RoutePath)
        : null,
      navigate,
    }),
    [path, navigate],
  );

  return (
    <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
  );
}

export function useLocation() {
  return useContext(RouterContext);
}
