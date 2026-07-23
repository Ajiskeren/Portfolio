"use client";

import { useEffect, useRef, useState } from "react";

export function useFullpageScroll(sectionCount: number, enabled: boolean) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const isAnimating = useRef(false);
  const isLocked = useRef(true); // true = mode fullpage aktif

  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const t = setTimeout(() => {
      window.dispatchEvent(new Event("resize"));
      window.scrollBy(0, 1);
      window.scrollBy(0, -1);
    }, 850);
    return () => clearTimeout(t);
  }, [activeIndex]);

  useEffect(() => {
    if (!enabled) {
      document.body.style.overflow = "hidden";
      return;
    }

    // Set body overflow sesuai status lock saat ini
    document.body.style.overflow = isLocked.current ? "hidden" : "auto";

    const goTo = (index: number) => {
      if (index < 0 || index >= sectionCount) return;
      if (isAnimating.current) return;
      isAnimating.current = true;
      setActiveIndex(index);
      setTimeout(() => {
        isAnimating.current = false;
      }, 900);
    };

    const unlockToNormalScroll = () => {
      isLocked.current = false;
      document.body.style.overflow = "auto";
    };

    const relockToFullpage = () => {
      isLocked.current = true;
      document.body.style.overflow = "hidden";
    };

    const handleWheel = (e: WheelEvent) => {
      // Kalau sudah unlocked (di section 3 / scroll normal)
      if (!isLocked.current) {
        // Kalau scroll ke atas sampai balik ke posisi paling atas -> relock
        if (window.scrollY <= 0 && e.deltaY < 0) {
          relockToFullpage();
        }
        return; // biarkan native scroll jalan normal
      }

      // Mode fullpage terkunci
      e.preventDefault();
      if (isAnimating.current) return;

      if (e.deltaY > 5) {
        // Kalau sudah di section terakhir dari fullpage & scroll ke bawah lagi -> unlock
        if (activeIndexRef.current === sectionCount - 1) {
          unlockToNormalScroll();
          return;
        }
        goTo(activeIndexRef.current + 1);
      } else if (e.deltaY < -5) {
        goTo(activeIndexRef.current - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isLocked.current) return;
      if (isAnimating.current) return;

      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        if (activeIndexRef.current === sectionCount - 1) {
          unlockToNormalScroll();
          return;
        }
        goTo(activeIndexRef.current + 1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        goTo(activeIndexRef.current - 1);
      }
    };

    let touchStartY = 0;
    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const handleTouchEnd = (e: TouchEvent) => {
      if (!isLocked.current) {
        if (window.scrollY <= 0 && e.changedTouches[0].clientY > touchStartY) {
          relockToFullpage();
        }
        return;
      }
      if (isAnimating.current) return;
      const diff = touchStartY - e.changedTouches[0].clientY;
      if (Math.abs(diff) < 40) return;

      if (diff > 0 && activeIndexRef.current === sectionCount - 1) {
        unlockToNormalScroll();
        return;
      }
      goTo(activeIndexRef.current + (diff > 0 ? 1 : -1));
    };

    window.addEventListener("wheel", handleWheel, { passive: false });
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("touchstart", handleTouchStart);
    window.addEventListener("touchend", handleTouchEnd);

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [enabled, sectionCount]);

  return activeIndex;
}