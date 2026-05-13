import { useI18n } from "../i18n";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer data-testid="site-footer" className="border-t border-zinc-900 py-10">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 font-mono text-xs text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="text-emerald-400">{">"}</span>
          <span>Thiago Alves Feitosa — © {t.footer.year}</span>
        </div>
        <div className="text-zinc-600">{t.footer.built}</div>
      </div>
    </footer>
  );
}
