"use client";

import { motion } from "framer-motion";
import type { Book, Project } from "@/lib/types";

type BookCoverProps = {
  book: Book;
  projects: Project[];
  index: number;
  onClick: () => void;
};

export function BookCover({ book, projects, index, onClick }: BookCoverProps) {
  return (
    <motion.div
      className="flex flex-col items-center gap-4"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: index * 0.1,
        duration: 0.5,
        type: "spring",
        stiffness: 100,
      }}
    >
      <button
        onClick={onClick}
        className="relative group cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-background rounded-2xl"
        style={{ perspective: "800px" }}
        aria-label={`Buka buku ${book.title} — ${projects.length} karya`}
      >
        {/* Book wrapper - laid flat, lifts on hover */}
        <div className="relative w-[120px] h-[150px] sm:w-[140px] sm:h-[175px] md:w-[160px] md:h-[200px] lg:w-[176px] lg:h-[220px] transition-all duration-400 ease-out group-hover:-translate-y-6 group-hover:scale-105" style={{ transform: "rotateX(12deg)", transformStyle: "preserve-3d" }}>

          {/* 3 paper sheets - stacked with offset like fanned cards */}
          <div
            className="book-page-3 absolute inset-0 rounded-2xl bg-[#e8e8e8]"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.1)" }}
          />
          <div
            className="book-page-2 absolute inset-0 rounded-2xl bg-[#f3f3f3]"
            style={{ boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}
          />
          <div
            className="book-page-1 absolute inset-0 rounded-2xl bg-white"
            style={{ boxShadow: "0 2px 10px rgba(0,0,0,0.1)" }}
          />

          {/* Cover face - includes spine, rotates together on hover */}
          <div
            className="book-cover absolute inset-0 overflow-hidden flex flex-col items-center justify-between py-6 text-center z-10 origin-left"
            style={{
              background: book.cover_style.background,
              boxShadow: `0 12px 32px ${book.cover_style.background}50, 0 4px 12px rgba(0,0,0,0.15)`,
              paddingLeft: "calc(14px + 12px)",
              paddingRight: "12px",
              borderRadius: "8px 12px 12px 8px",
            }}
          >
            {/* Spine inside cover - slight rounding */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[14px]"
              style={{
                background: `linear-gradient(90deg, ${book.cover_style.background}99 0%, ${book.cover_style.background} 100%)`,
                boxShadow: "inset -2px 0 4px rgba(0,0,0,0.2)",
                borderRadius: "8px 0 0 8px",
              }}
            />
            {/* Top subtitle - handwritten Gochi Hand */}
            <p className="font-[family-name:var(--font-caveat)] text-white/85 text-[0.875rem] sm:text-[1rem] md:text-[1.125rem] leading-[1.3]">
              Buka di sini
            </p>

            {/* Center title - responsive */}
            <h3 className="text-white text-[1.125rem] sm:text-[1.25rem] md:text-[1.5rem] lg:text-[1.625rem] font-bold leading-[1.1] tracking-[-0.01em]">
              {book.title}
            </h3>

            {/* Bottom author - handwritten */}
            <p className="font-[family-name:var(--font-caveat)] text-white/85 text-[0.875rem] sm:text-[1rem] md:text-[1.125rem]">
              Hasya
            </p>
          </div>

          {/* Bottom shadow - grows on hover to show floating */}
          <div
            className="absolute -bottom-4 left-2 right-2 h-6 rounded-full blur-lg opacity-0 group-hover:opacity-30 transition-opacity duration-400 z-0"
            style={{ background: "#000" }}
          />
        </div>
      </button>

      {/* Title below - label size, medium weight */}
      <h3 className="text-[0.875rem] font-medium text-foreground text-center">
        {book.title}
      </h3>
    </motion.div>
  );
}
