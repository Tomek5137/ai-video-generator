export default function SectionLabel({ index, children, className = "" }: { index: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-4 text-muted ${className}`} data-reveal="fade">
      <span className="eyebrow text-accent">{index}</span>
      <span className="h-px w-10 bg-current opacity-40" />
      <span className="eyebrow">{children}</span>
    </div>
  );
}
