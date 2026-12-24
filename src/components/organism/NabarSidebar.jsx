"use client";

import Button from "../atom/Button";
import Profile from "../atom/Profile";
import Image from "next/image";
import NavLink from "../molecules/NavLink";
import { useAuth } from "@/context/AuthContext";
import {
  faHome,
  faSignOutAlt,
  faListCheck,
  faPenToSquare,
  faSitemap,
  faCalendarCheck,
  faBowlRice,
  faClipboardList,
  faUserPlus,
  faUserGraduate,
  faBuilding,
  faUsers,
  faGraduationCap,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { usePathname } from "next/navigation";

export const menuLink = {
  profesor: [
    {
      icon: faHome,
      label: "Inicio",

      href: `/dashboard/profesor`,
    },
    {
      icon: faListCheck,
      label: "Plan Evaluativo",
      href: `/dashboard/profesor/planEvaluativo`,
    },
    {
      icon: faPenToSquare,
      label: "Cargas de Notas",
      href: `/dashboard/profesor/cargarNotas`,
    },
    /* {
      icon: faUserCheck,
      label: "Asistencias",
      href: `/dashboard/Profesor/asistencia`,
    }, */
  ],
  estudiante: [
    {
      icon: faHome,
      label: "Mi Inicio",
      href: "/dashboard/estudiante",
    },
    {
      icon: faListCheck,
      label: "Mis Calificaciones",
      href: "/dashboard/estudiante/notas",
    },
    /* {
      icon: faGraduationCap,
      label: "Mi récord académico",
      href: "/dashboard/estudiante/record",
    }, */
  ],
  administrador: [
    {
      icon: faHome,
      label: "Mi Inicio",
      href: "/dashboard/administrador",
    },
    {
      icon: faSitemap,
      label: "Control de Secciones",
      href: "/dashboard/administrador/controlSecciones",
    },
    {
      icon: faBowlRice,
      label: "Asignaturas",
      href: "/dashboard/administrador/gestionAsignaturas",
    },
    {
      icon: faClipboardList,
      label: "Carga académica",
      href: "/dashboard/administrador/cargaAcademica",
    },
    /* {
      icon: faUserMinus,
      label: "Retiros y Traslados",
      href: "/dashboard/administrators/materias",
    }, */

    {
      icon: faUserPlus,
      label: "Gestión de personal",
      href: "/dashboard/administrador/gestionPersonal",
    },
    {
      icon: faUserGraduate,
      label: "Gestión de estudiantes",
      href: "/dashboard/administrador/gestionEstudiantes",
    },
    {
      icon: faCalendarCheck,
      label: "Configuración Momentos",
      href: "/dashboard/administrador/lapsos",
    },
    {
      icon: faGraduationCap,
      label: "Promociones",
      href: "/dashboard/administrador/promociones",
    },
  ],
  sudo: [
    {
      icon: faHome,
      label: "Mi Inicio",
      href: "/dashboard/sudo",
    },
    {
      icon: faUsers,
      label: "Gestión de Usuarios",
      href: "/dashboard/sudo/gestionUsuarios",
    },
    {
      icon: faBuilding,
      label: "Instituciones",
      href: "/dashboard/sudo/instituciones",
    },
    {
      icon: faStar,
      label: "Servicios",
      href: "/dashboard/sudo/servicios",
    },
  ],
  gestion: [
    {
      icon: faHome,
      label: "Mi Inicio",
      href: "/dashboard/administrador",
    },
    {
      icon: faSitemap,
      label: "Control de Secciones",
      href: "/dashboard/administrador/controlSecciones",
    },
    {
      icon: faBowlRice,
      label: "Asignaturas",
      href: "/dashboard/administrador/gestionAsignaturas",
    },
    {
      icon: faUserGraduate,
      label: "Gestión de estudiantes",
      href: "/dashboard/administrador/gestionEstudiantes",
    },
  ],
};

export default function NavbarSidebar() {
  const { user, loading, handleLogout } = useAuth();
  const pathname = usePathname();
  if (loading) return;
  if (!user) return;

  const role =
    user?.user.role == "director" ? "administrador" : user.user?.role;

  const currentLinks = menuLink[role];

  return (
    <aside
      className={`hidden p-3 transition-all duration-300 md:flex-col lg:flex w-1/5 bg-tertiary`}
    >
      <div className={`w-full h-fit flex justify-center`}>
        <Image
          src="/logo-negativoSF.png"
          quality={100}
          unoptimized
          width={200}
          height={200}
          alt="logo"
          className="object-contain"
        />
      </div>

      <nav className={`flex grow flex-col space-y-2 `}>
        {currentLinks.map((link, index) => (
          <NavLink
            key={index}
            href={link.href}
            label={link.label}
            icon={link.icon}
            active={pathname === link.href}
          />
        ))}
      </nav>
      <Profile user={user?.user} />
      {/* Cerrar sesión */}
      <div className="mt-2 border-t border-zinc-600/30 pt-4 dark:border-zinc-800">
        <Button
          icon={faSignOutAlt}
          onClick={() => handleLogout()}
          classNameBtn={`flex items-center gap-3 w-full text-zinc-100 p-2 hover:bg-red-500/30 hover:text-red-500 rounded-lg transition-all text-md dark:text-zinc-500 dark:hover:bg-red-600/20 dark:hover:text-red-500`}
        >
          {"Cerrar sesión"}
        </Button>
      </div>
    </aside>
  );
}
