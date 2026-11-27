import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Fait apparaître son contenu (fondu + glissement) quand il entre à l'écran, une seule fois.
// `as` choisit la balise rendue (div, li, h2…), `delay` décale l'apparition en ms (effet en cascade),
// `variant="pop"` ajoute un petit zoom. Les styles sont dans index.css (.reveal).
export function Reveal({ as = "div", delay = 0, variant, className, style, children, ...props }) {
  const Tag = as;
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const element = ref.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag
      ref={ref}
      data-visible={visible}
      className={cn("reveal", variant === "pop" && "reveal-pop", className)}
      style={{ ...style, "--reveal-delay": `${delay}ms` }}
      {...props}
    >
      {children}
    </Tag>
  );
}
