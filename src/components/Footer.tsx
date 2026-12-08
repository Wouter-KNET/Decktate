import { i18n } from "../i18n";

export function Footer() {
  return (
    <footer className="relative z-20 mt-12 text-center text-[10px] text-gray-400 uppercase tracking-widest pb-6">
      {i18n.footer.copyright}
    </footer>
  );
}
