"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import type { Project } from "@/lib/types";

type PageDetailProps = {
  project: Project;
  onBack: () => void;
  currentPage: number;
  totalPages: number;
  onNext: () => void;
  onPrev: () => void;
};

export function PageDetail({
  project,
  onBack,
  currentPage,
  totalPages,
  onNext,
  onPrev,
}: PageDetailProps) {
  return (
    <motion.div
      key={`page-${project.id}`}
      className="w-full max-w-lg mx-auto"
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ duration: 0.3, type: "spring", stiffness: 100 }}
    >
      {/* Card - Canva launches style */}
      <div className="bg-white overflow-hidden" style={{ borderRadius: "16px", border: "1px solid rgba(0,0,0,0.1)", boxShadow: "2px 6px 30px rgba(0,0,0,0.1)" }}>
        {/* Image with inner rounded */}
        <div className="relative w-full aspect-[4/3] overflow-hidden" style={{ borderRadius: "16px", margin: "8px 8px 0 8px", width: "calc(100% - 16px)" }}>
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 512px"
            priority
          />
        </div>

        {/* Info */}
        <div className="p-6 md:p-8">
          <h3 className="font-[family-name:var(--font-caveat)] text-[1.875rem] md:text-[2.25rem] text-text-dark leading-[1.15]">
            {project.title}
          </h3>
          <p className="mt-3 text-[1rem] text-gray-600 leading-[1.6] font-normal">
            {project.description}
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.tools_used.map((tool) => (
              <span
                key={tool}
                className="px-3 py-1 text-[0.75rem] font-medium text-canva-purple bg-light-purple rounded-full"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between">
        <button
          onClick={onPrev}
          disabled={currentPage === 1}
          className="px-4 py-2 text-[0.875rem] font-medium text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Halaman sebelumnya"
        >
          ← Sebelumnya
        </button>
        <span className="text-[0.75rem] font-medium text-muted">
          {currentPage} / {totalPages}
        </span>
        <button
          onClick={onNext}
          disabled={currentPage === totalPages}
          className="px-4 py-2 text-[0.875rem] font-medium text-muted hover:text-foreground disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          aria-label="Halaman berikutnya"
        >
          Berikutnya →
        </button>
      </div>

      {/* Back to fan */}
      <div className="mt-4 text-center">
        <button
          onClick={onBack}
          className="font-[family-name:var(--font-caveat)] text-[1rem] text-muted hover:text-foreground transition-colors"
        >
          ← Kembali ke tampilan kipas
        </button>
      </div>
    </motion.div>
  );
}
