import { useEffect, useRef, useState } from "react";
import { NAV_LINKS } from "../../config/site";

const SECTION_IDS = NAV_LINKS.flatMap((link) => [...link.sectionIds]);

function sectionFromHash(hash: string) {
  const id = hash.replace("#", "");
  if (!id) return null;
  const link = NAV_LINKS.find(
    (item) =>
      item.href === `#${id}` ||
      (item.sectionIds as readonly string[]).includes(id),
  );
  return link ? id : null;
}

export function useActiveSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const lockRef = useRef<{ id: string; until: number } | null>(null);

  const activate = (id: string) => {
    lockRef.current = { id, until: performance.now() + 900 };
    setActiveId(id);
  };

  useEffect(() => {
    const visible = new Set<string>();
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    );

    const publish = () => {
      const lock = lockRef.current;
      if (lock && performance.now() < lock.until) {
        setActiveId(lock.id);
        return;
      }
      lockRef.current = null;
      setActiveId(SECTION_IDS.find((id) => visible.has(id)) ?? null);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        publish();
      },
      { rootMargin: "-32% 0px -52% 0px", threshold: [0, 0.15, 0.4] },
    );

    elements.forEach((element) => observer.observe(element));

    const activateHash = () => {
      const id = sectionFromHash(window.location.hash);
      if (!id) return;
      lockRef.current = { id, until: performance.now() + 900 };
      setActiveId(id);
    };

    window.addEventListener("hashchange", activateHash);
    if (window.location.hash) activateHash();

    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", activateHash);
    };
  }, []);

  return { activeId, activate };
}
