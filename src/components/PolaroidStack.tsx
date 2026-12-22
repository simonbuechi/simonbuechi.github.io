import React, { useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import portraitHiking from "../assets/simonbuechi-hiking.webp";
import portraitViaFerrata from "../assets/simonbuechi-viaferrata.webp";
import portraitWinter from "../assets/simonbuechi-winter.webp";
import portraitBusiness from "../assets/simonbuechi-businessattire.webp";

interface PhotoCard {
  src: string;
  alt: string;
  caption: string;
}

const PHOTOS: readonly PhotoCard[] = [
  { src: portraitHiking, alt: "Simon Buechi hiking in the Swiss Alps", caption: "Swiss Alps" },
  { src: portraitViaFerrata, alt: "Simon Buechi on a via ferrata", caption: "Via Ferrata" },
  { src: portraitWinter, alt: "Simon Buechi in winter", caption: "Winter" },
  { src: portraitBusiness, alt: "Simon Buechi portrait", caption: "At Work" },
];

const STACK_POSES = [
  { rotate: -2.5, x: 0, y: 0, scale: 1 },
  { rotate: 3.2, x: 7, y: 5, scale: 0.96 },
  { rotate: -4.0, x: -6, y: 9, scale: 0.92 },
  { rotate: 2.0, x: 4, y: 12, scale: 0.88 },
];

function PolaroidStack() {
  const { i18n } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState<{ rx: number; ry: number; active: boolean }>({
    rx: 0,
    ry: 0,
    active: false,
  });
  const containerRef = useRef<HTMLDivElement | null>(null);

  const isDe = (i18n.resolvedLanguage ?? i18n.language).startsWith("de");
  const hint = isDe ? "Klicken zum Durchblättern" : "Click photo to flip";

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % PHOTOS.length);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleNext();
    }
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 12, ry: x * 12, active: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, active: false });
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 1 }}>
      <Box
        ref={containerRef}
        role="button"
        tabIndex={0}
        aria-label={`${PHOTOS[activeIndex].alt} — ${hint}`}
        onClick={handleNext}
        onKeyDown={handleKeyDown}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        sx={{
          position: "relative",
          width: "100%",
          maxWidth: 280,
          aspectRatio: "4 / 5",
          cursor: "pointer",
          userSelect: "none",
          outline: "none",
          perspective: "900px",
          "&:focus-visible .polaroid-card-top": {
            outline: "2px solid",
            outlineColor: "primary.main",
            outlineOffset: 4,
          },
        }}
      >
        {PHOTOS.map((photo, index) => {
          const offset = (index - activeIndex + PHOTOS.length) % PHOTOS.length;
          const pose = STACK_POSES[offset];
          const isTop = offset === 0;

          const transform =
            isTop && tilt.active
              ? `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg) scale(1.03)`
              : `translate3d(${pose.x}px, ${pose.y}px, 0px) rotate(${pose.rotate}deg) scale(${pose.scale})`;

          return (
            <Box
              key={photo.src}
              className={isTop ? "polaroid-card-top" : undefined}
              sx={{
                position: "absolute",
                inset: 0,
                zIndex: PHOTOS.length - offset,
                backgroundColor: "#fff",
                p: 1.5,
                pb: 4.25,
                borderRadius: "2px",
                boxShadow:
                  isTop && tilt.active
                    ? "0 24px 52px rgba(0, 0, 0, 0.19), 0 10px 22px rgba(0, 0, 0, 0.1)"
                    : isTop
                      ? "0 15px 35px rgba(0, 0, 0, 0.12), 0 5px 15px rgba(0, 0, 0, 0.06)"
                      : "0 10px 22px rgba(0, 0, 0, 0.07)",
                transform,
                opacity: offset > 2 ? 0.65 : 1,
                transition:
                  isTop && tilt.active
                    ? "transform 0.12s ease-out, box-shadow 0.25s ease"
                    : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.3s ease, opacity 0.3s ease",
                display: "flex",
                flexDirection: "column",
              }}
            >
              <Box sx={{ flex: 1, overflow: "hidden", backgroundColor: "#eee8df" }}>
                <img
                  src={photo.src}
                  alt={photo.alt}
                  fetchPriority={isTop ? "high" : "auto"}
                  loading={isTop ? "eager" : "lazy"}
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </Box>
              <Box
                sx={{
                  position: "absolute",
                  left: 14,
                  right: 14,
                  bottom: 9,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <Typography
                  sx={{
                    fontFamily: '"Playfair Display", serif',
                    fontStyle: "italic",
                    fontSize: "0.85rem",
                    color: "text.secondary",
                  }}
                >
                  {photo.caption}
                </Typography>
                <Typography variant="caption" color="textSecondary" sx={{ fontSize: "0.72rem" }}>
                  {index + 1} / {PHOTOS.length}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Box>
      <Typography variant="caption" color="textSecondary" sx={{ mt: 2.75 }}>
        {hint}
      </Typography>
    </Box>
  );
}

export default PolaroidStack;
