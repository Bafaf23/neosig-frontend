import Icon from "@/components/atom/Icon";
import Logo from "@/components/atom/Logo";
import {
  faHouseUser,
  faUsers,
  faStar,
  faChevronCircleLeft,
  faChevronCircleDown,
  faCircleChevronDown,
  faChevronDown,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const NAV_OPTIONS = [
  {
    label: "Inicio",
    href: "#hero",
  },
  {
    label: "Sobre el proyecto",
    href: "#nosotros",
  },
  {
    label: "Funciones",
    href: "#planes",
  },
  {
    label: "Servicios para liceo",
    href: "#",
    icon: faChevronDown,
  },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white shadow-sm backdrop-blur-xs dark:border-zinc-700 dark:bg-zinc-900/95">
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 md:px-15 ">
        {/* Logo */}
        <Link
          href="/"
          aria-label="Ir al inicio"
          className="shrink-0 overflow-hidden"
        >
          <Logo />
        </Link>

        {/* Navegación Desktop */}
        <nav
          aria-label="Navegación principal"
          className="hidden items-center gap-2 md:flex md:flex-1"
        >
          {NAV_OPTIONS.map((option) => (
            <Link
              key={option.label}
              href={option.href}
              className="text-sm font-semibold px-4 py-1 rounded-xl text-zinc-500 transition-colors hover:text-zinc-700 lg:text-base dark:text-zinc-200 dark:hover:text-white flex items-center gap-2"
            >
              <span>{option.label}</span>
              {option.icon && <Icon icon={option.icon} />}
            </Link>
          ))}
        </nav>
        {/* Acciones principales */}
        <div className="flex shrink-0 items-center gap-4">
          <Link
            href="/login"
            className="px-3.5 py-2 font-semibold text-zinc-500  transition-all rounded- hover:text-zinc-700"
          >
            Iniciar sesión
          </Link>
          <Link
            href="https://wa.me/+5804241736193"
            target="_black"
            className="rounded-2xl bg-primery px-3.5 py-2 font-semibold text-white shadow-sm transition-all hover:bg-blue-800 active:scale-95 sm:px-5 sm:py-2.5 "
          >
            Iniciar cotizacion
          </Link>
        </div>
      </div>
    </header>
  );
}
