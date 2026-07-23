"use client";

import { useState, useEffect } from "react";

export function useScrollDirection() {
  const [showNavbar, setShowNavbar] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Kalau masih di paling atas (misal < 50px), navbar hilang
      if (currentScrollY < 50) {
        setShowNavbar(false);
      } else {
        // Kalau scroll ke bawah, tampilkan navbar
        // Kalau scroll ke atas lagi, bisa tetap tampil atau sembunyi (opsional)
        setShowNavbar(currentScrollY > lastScrollY ? true : true);
      }

      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return showNavbar;
}