"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

const THRESHOLD = 600;

function getScrollRoot(): Window | HTMLElement {
  const main = document.getElementById("main-content");
  if (main && main.scrollHeight > main.clientHeight + 2) {
    return main;
  }
  return window;
}

function getScrollY(root: Window | HTMLElement): number {
  return root instanceof Window ? root.scrollY : root.scrollTop;
}

interface BackToTopProps {
  lang?: "en" | "ta";
}

export default function BackToTop({ lang = "en" }: BackToTopProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      ticking = false;
      setVisible(getScrollY(getScrollRoot()) > THRESHOLD);
    };
    const onScrollOrResize = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    const main = document.getElementById("main-content");
    main?.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    update();

    return () => {
      main?.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
    };
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const behavior: ScrollBehavior = reduceMotion ? "auto" : "smooth";
    const main = document.getElementById("main-content");
    main?.scrollTo({ top: 0, behavior });
    window.scrollTo({ top: 0, behavior });
  };

  const label = lang === "ta" ? "மேலே செல்க" : "Go to top";

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`back-to-top ${visible ? "is-visible" : ""}`}
    >
      <ArrowUp className="h-5 w-5" aria-hidden="true" />
    </button>
  );
}
