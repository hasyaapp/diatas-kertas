"use client";

import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import Image from "next/image";
import type { Book, Project } from "@/lib/types";
import { useState, useEffect, useCallback } from "react";
import { PageDetail } from "./PageDetail";

type BookFanOutProps = {
  book: Book;
  projects: Project[];
  onClose: () => void;
};

export function BookFanOut({ book, projects, onClose }: BookFanOutProps) {
  const [focusedPage, setFocusedPage] = useState<number | null>(null);
  const totalPages = projects.length;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (focusedPage !== null) {
          setFocusedPage(null);
        } else {
          onClose();
        }
      }
      if (focusedPage !== null) {
        if (e.key === "ArrowRight" && focusedPage < totalPages - 1) {
          setFocusedPage(focusedPage + 1);
        }
        if (e.key === "ArrowLeft" && focusedPage > 0) {
          setFocusedPage(focusedPage - 1);
        }
      }
    },
    [focusedPage, totalPages, onClose]
  );

  useEffect(() => {
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: "rgba(255,255,255,0.96)" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 px-6 py-5 flex items-center justify-between z-10">
        <button
          onClick={onClose}
          className="flex items-center gap-2 text-muted hover:text-foreground transition-colors p-2 -ml-2 rounded-full hover:bg-surface"
          aria-label="Kembali ke rak buku"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="text-[0.813rem] hidden sm:inline">Kembali</span>
        </button>
        <div className="text-center">
          <h2 className="font-[family-name:var(--font-caveat)] text-[1.5rem] md:text-[1.875rem] leading-[1.1]">
            {book.title}
          </h2>
          <p className="text-[0.688rem] text-muted tracking-[0.15em] uppercase mt-0.5">
            {totalPages} halaman
          </p>
        </div>
        <div className="w-20" />
      </div>

      {/* Fan-out pages */}
      <div className="flex-1 flex items-center justify-center w-full px-4" style={{ perspective: "1200px" }}>
        <AnimatePresence mode="wait">
          {focusedPage === null ? (
            <motion.div
              key="fan"
              className="relative w-[280px] h-[360px] sm:w-[320px] sm:h-[400px] md:w-[380px] md:h-[480px]"
              style={{ transformStyle: "preserve-3d" }}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 0.4, type: "spring", stiffness: 80 }}
            >
              {projects.map((project, i) => {
                // Fan spread like stacked cards - each rotated slightly more
                const totalSpread = Math.min(40, totalPages * 8);
                const startAngle = -totalSpread / 2;
                const angle = startAngle + (i / (totalPages - 1 || 1)) * totalSpread;
                const translateX = angle * 1.2;
                const zIndex = totalPages - i;

                return (
                  <motion.button
                    key={project.id}
                    className="absolute inset-0 bg-white cursor-pointer overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    style={{
                      transformOrigin: "bottom center",
                      borderRadius: "16px",
                      border: "1px solid rgba(0,0,0,0.1)",
                      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
                      zIndex,
                    }}
                    initial={{ rotate: 0, x: 0, opacity: 0 }}
                    animate={{
                      rotate: angle,
                      x: translateX,
                      opacity: 1,
                    }}
                    transition={{
                      delay: i * 0.04,
                      duration: 0.5,
                      type: "spring",
                      stiffness: 100,
                      damping: 14,
                    }}
                    whileHover={{
                      y: -20,
                      scale: 1.04,
                      zIndex: 50,
                      boxShadow: "2px 6px 30px rgba(0,0,0,0.1)",
                      transition: { duration: 0.2 },
                    }}
                    onClick={() => setFocusedPage(i)}
                    aria-label={`Lihat karya: ${project.title}`}
                  >
                    <div className="w-full h-full flex flex-col">
                      {/* Image - Canva card style with hover scale */}
                      <div className="flex-1 relative overflow-hidden" style={{ borderRadius: "16px", margin: "8px 8px 0 8px" }}>
                        <Image
                          src={project.image}
                          alt={project.title}
                          fill
                          className="object-cover transition-transform duration-300 hover:scale-105"
                          sizes="(max-width: 768px) 280px, 380px"
                        />
                      </div>
                      {/* Content - title + badge */}
                      <div className="px-4 py-3">
                        <p className="font-[family-name:var(--font-caveat)] text-[1rem] sm:text-[1.125rem] text-text-dark truncate">
                          {project.title}
                        </p>
                      </div>
                    </div>
                  </motion.button>
                );
              })}
            </motion.div>
          ) : (
            <PageDetail
              project={projects[focusedPage]}
              onBack={() => setFocusedPage(null)}
              currentPage={focusedPage + 1}
              totalPages={totalPages}
              onNext={() =>
                setFocusedPage((prev) =>
                  prev !== null && prev < totalPages - 1 ? prev + 1 : prev
                )
              }
              onPrev={() =>
                setFocusedPage((prev) =>
                  prev !== null && prev > 0 ? prev - 1 : prev
                )
              }
            />
          )}
        </AnimatePresence>
      </div>

      {/* Bottom hint */}
      {focusedPage === null && (
        <motion.p
          className="absolute bottom-8 font-[family-name:var(--font-caveat)] text-[1rem] text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          Klik halaman untuk melihat detail
        </motion.p>
      )}
    </motion.div>
  );
}


