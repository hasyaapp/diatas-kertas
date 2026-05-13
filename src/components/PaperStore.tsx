"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { PageTitle } from "./Header";
import { BookCover } from "./BookCover";
import { BookFanOut } from "./BookFanOut";
import type { Profile, Book, Project } from "@/lib/types";

type PaperStoreProps = {
  profile: Profile;
  books: Book[];
  projects: Project[];
};

export function PaperStore({ profile, books, projects }: PaperStoreProps) {
  const [openBookId, setOpenBookId] = useState<string | null>(null);

  const openBook = books.find((b) => b.id === openBookId) ?? null;
  const openBookProjects = openBookId
    ? projects.filter((p) => p.book_id === openBookId)
    : [];

  return (
    <>
      {/* Full screen layout - 100vw x 100vh, no scroll */}
      <div className="h-[100dvh] w-screen overflow-hidden flex flex-col py-3">

        {/* Content area - fills remaining space */}
        <div className="flex-1 flex flex-col items-center justify-center w-full px-4">
          <PageTitle title={profile.subtitle} totalPages={projects.length} />

          {/* Book shelf - full width grid */}
          <div className="perspective-container w-full max-w-5xl mx-auto">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 md:gap-5 lg:gap-6 justify-items-center">
              {books.map((book, index) => {
                const bookProjects = projects.filter(
                  (p) => p.book_id === book.id
                );
                return (
                  <BookCover
                    key={book.id}
                    book={book}
                    projects={bookProjects}
                    index={index}
                    onClick={() => setOpenBookId(book.id)}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom nav - in flow, full width balanced */}
        <div className="w-full flex justify-center px-4 pb-8 pt-3">
          <nav
            className="relative flex items-center px-1.5 py-1.5 gap-1"
            style={{
              background: "#fff",
              borderRadius: "48px",
              boxShadow: "0px 0px 0px 0.5px rgba(64,79,109,0.06), 0px 2px 4px rgba(24,44,89,0.14), 0px 6px 12px rgba(24,44,89,0.07)",
            }}
          >
            {/* Store name tab - active with gradient bg */}
            <span
              className="relative z-10 flex items-center justify-center h-10 px-5 font-[family-name:var(--font-caveat)] text-[1.05rem] text-white whitespace-nowrap cursor-default"
              style={{
                borderRadius: "48px",
                background: "linear-gradient(135deg, #00C4CC, #7D2AE8)",
              }}
            >
              {profile.store_name}
            </span>

            {/* WhatsApp tab - with hover */}
            <a
              href={profile.kontak.whatsapp_url}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 flex items-center justify-center gap-2 h-10 px-5 text-[0.875rem] font-medium text-text-dark whitespace-nowrap transition-colors hover:bg-[rgba(64,79,109,0.07)] active:bg-[rgba(64,79,109,0.12)]"
              style={{ borderRadius: "48px" }}
            >
              <svg width="18" height="18" viewBox="0 0 1024 1024" fill="none">
                <rect width="1024" height="1024" rx="265" fill="#25D366"/>
                <path d="M522 141C320.419 141 157 304.419 157 506C157 572.322 174.689 634.507 205.606 688.101L157 871L346.617 826.173C398.664 854.744 458.429 871 522 871C723.581 871 887 707.581 887 506C887 304.419 723.581 141 522 141ZM522 805.624C460.998 805.624 404.254 787.388 356.919 756.079L244.891 784.61L276.314 677.536C242.322 628.944 222.376 569.801 222.376 506C222.376 340.52 356.52 206.376 522 206.376C687.48 206.376 821.624 340.52 821.624 506C821.624 671.48 687.48 805.624 522 805.624Z" fill="white"/>
                <path d="M607.527 554.187L695.836 595.825C699.892 597.737 702.488 601.847 702.123 606.315C701.163 617.934 696.506 641.226 675.626 662.099C616.692 721.033 510.876 654.36 506.577 651.778C480.554 637.799 455.815 619.09 432.374 595.642C408.933 572.201 390.217 547.462 376.238 521.439C373.656 517.14 306.983 411.317 365.917 352.39C386.796 331.51 410.082 326.853 421.701 325.893C426.169 325.528 430.279 328.124 432.192 332.18L473.829 420.489C475.802 424.667 474.937 429.635 471.666 432.899L440.627 463.938C433.915 470.65 431.942 481.1 436.565 489.393C447.887 509.705 463.115 529.259 480.764 547.252C498.757 564.894 518.318 580.129 538.623 591.451C546.917 596.075 557.366 594.108 564.078 587.389L595.117 556.35C598.381 553.086 603.35 552.221 607.527 554.187Z" fill="white"/>
              </svg>
              WhatsApp
            </a>
          </nav>
        </div>
      </div>

      {/* Book fan-out overlay */}
      <AnimatePresence>
        {openBook && (
          <BookFanOut
            book={openBook}
            projects={openBookProjects}
            onClose={() => setOpenBookId(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
