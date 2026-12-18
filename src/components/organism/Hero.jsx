import Carrusel from "../molecules/Carrusel";
import Link from "next/link";
import Button from "../atom/Button";
import Label from "../atom/Label";
import Icon from "../atom/Icon";
import CardState from "../atom/CardState";

import {
  faBlackboard,
  faBook,
  faBuildingColumns,
  faCalendar,
  faCheck,
  faFileAlt,
  faFileCircleCheck,
  faGraduationCap,
  faGrinStars,
  faStairs,
  faUpload,
  faUser,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

const companys = [
  {
    logo: "https://pub-133d60caf0c346d9bd682d3fa8a1b6f9.r2.dev/juandeescalona/logo_JE_sin-fondo.png",
    name: "U.E.N Juan de Escalona",
  },
];

const card = [
  {
    titel: "Reportes y constancias",
    menssage: "Formatos listos y ordenados al instante para el liceo.",
    icon: faUser,
  },
  {
    titel: "Control por roles",
    menssage: "Docentes cargan, cordinacion audita y aprueban.",
    icon: faFileAlt,
  },
  {
    titel: "Consultas estudiantil",
    menssage:
      "Estudiantantes y representantes revisan calificaciones en tiempo real.",
    icon: faGraduationCap,
  },
];

export default function Hero() {
  return (
    <section
      id="hero"
      className="w-full px-4 py-10 md:px-15 md:py-16 grid grid-cols-1 lg:grid-cols-12 items-center gap-8"
    >
      <div className="max-w-2xl lg:col-span-7 space-y-6">
        <div>
          <Label
            className="bg-emerald-500/20 border border-emerald-500 text-emerald-700 text-sm"
            icon={faGrinStars}
          >
            Gestión Administrativa y Académica
          </Label>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-tertiary mt-5 tracking-tight">
            Todo liceo conectado y al día, sin fricción.
          </h1>
        </div>

        <p className="text-zinc-500 text-base sm:text-lg">
          Centraliza la información académica y administrativa de tu institución
          en un solo lugar, accesible para toda la comunidad educativa.
        </p>

        <div className="pt-4 flex flex-wrap items-center gap-3">
          <Link
            href="https://wa.me/+5804241736193"
            target="_black"
            className="rounded-2xl bg-primery px-7 py-4 font-semibold text-white shadow-sm transition-all hover:bg-blue-800 active:scale-95"
          >
            Iniciar cotización
          </Link>
          <Link
            href="#planes"
            className="rounded-2xl px-7 py-4 border border-zinc-300 font-semibold text-zinc-600 transition-colors hover:bg-zinc-200/50"
          >
            Ver todos los servicios
          </Link>
        </div>
        <div>
          <Label
            className="text-sm text-zinc-500"
            icon={faCheck}
            classIcon="text-green-500"
          >
            {"Reportes"}
          </Label>
          <Label
            className="text-sm text-zinc-500"
            icon={faCheck}
            classIcon="text-green-500"
          >
            {"Constancias"}
          </Label>
          <Label
            className="text-sm text-zinc-500"
            icon={faCheck}
            classIcon="text-green-500"
          >
            {"Reportes MPPE en formato EMG-31059"}
          </Label>
        </div>
      </div>

      {/* Espacio reservado para la columna derecha (imagen, mockup o tarjeta) */}
      <div className="lg:col-span-5">
        <Carrusel />
      </div>

      <div className="flex gap-5 lg:col-span-12 place-content-center mt-5">
        {card.map((cap, index) => (
          <div
            key={index++}
            className="p-5 rounded-2xl bg-white border border-zinc-200 flex gap-4 max-w-md shadow"
          >
            <span className="text-2xl text-primery bg-zinc-400/20 p-3 rounded-2xl w-15 h-12 flex justify-center items-center">
              <Icon icon={cap.icon} />
            </span>
            <div>
              <h3 className="text-xl font-bold text-primery">{cap.titel}</h3>
              <p className="text-zinc-500">{cap.menssage}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
