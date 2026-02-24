"use client";
import { useEffect, useRef } from "react";

/**
 * Custom hook for scroll-reveal animations.
 * Observes `.reveal` and `.stagger` elements within the ref
 * and adds the `.visible` class when they enter the viewport.
 */
export default function useReveal(threshold = 0.1) {
    const ref = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("visible");
                    }
                });
            },
            { threshold }
        );

        const elements = ref.current?.querySelectorAll(".reveal, .stagger");
        elements?.forEach((el) => observer.observe(el));

        return () => observer.disconnect();
    }, [threshold]);

    return ref;
}
