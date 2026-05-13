export function PageTitle({
  title,
  totalPages,
}: {
  title: string;
  totalPages: number;
}) {
  return (
    <div className="text-center mb-6 sm:mb-8 md:mb-10">
      <h1 className="flex items-end justify-center gap-3 text-foreground">
        <span className="font-[family-name:var(--font-canva-sans)] text-[2rem] sm:text-[2.625rem] md:text-[3.438rem] lg:text-[4.25rem] font-bold leading-none pb-[0.05em]">
          Hasya
        </span>
        <span className="font-[family-name:var(--font-caveat)] text-[1.75rem] sm:text-[2.25rem] md:text-[3rem] lg:text-[3.75rem] leading-none relative">
          <span className="absolute inset-x-[-4px] bottom-[5%] h-[35%] bg-yellow/30 -skew-x-1 -z-10 rounded-sm" />
          Portofolio
        </span>
      </h1>
      <p className="mt-2 sm:mt-3 md:mt-4 font-[family-name:var(--font-caveat)] text-[1rem] sm:text-[1.125rem] md:text-[1.25rem] text-muted">
        {totalPages} Pages
      </p>
    </div>
  );
}
