export default function SectionHeading({ tag, title, subtitle }) {
  return (
    <div className="mb-10 sm:mb-14">
      <div className="font-mono text-xs sm:text-sm text-emerald-400 mb-2">{tag}</div>
      <h2 className="font-mono text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-3 max-w-2xl text-zinc-400 text-base sm:text-lg">{subtitle}</p>
      )}
    </div>
  );
}
