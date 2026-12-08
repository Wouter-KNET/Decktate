import { i18n } from "../i18n";

export function Header() {
  return (
    <header className="relative z-20 mb-10 text-center">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900 mb-2">
        {i18n.header.title}
      </h1>
      <p className="text-gray-500 text-sm">
        {i18n.header.subtitle}
      </p>
    </header>
  );
}
