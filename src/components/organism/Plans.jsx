import Label from "../atom/Label";
import Icon from "@/components/atom/Icon";
import { fa500px } from "@fortawesome/free-brands-svg-icons";
import {
  faBlackboard,
  faBook,
  faBuildingColumns,
  faCalendar,
  faCheckCircle,
  faCheckToSlot,
  faFileCircleCheck,
  faPumpMedical,
  faPumpSoap,
  faUpload,
  faUpLong,
  faUserPlus,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

export default function Plans() {
  const funtions = [
    {
      icon: faCheckToSlot,
      titel: "Gestión de Calificaciones",
      subTitel: "Carga y audita las calificaciones",
      description:
        "Los profesores registran las calificaciones de forma rápida e intuitiva. Coordinación audita y aprueba cada registro en tiempo real.",
      tags: ["Control por momentos y períodos escolares"],
      des: {
        name: "Momento 2 - Evaluaciones",
        desc1: "Matemática: 18pts -",
        status1: "carga completa",
        status2: "pendiente por auditoría",
        desc2: "Física: 16pts -",
      },
    },
    {
      icon: faFileCircleCheck,
      titel: "Documentos y Reportes MPPE EMG-31059",
      subTitel: "Constancias y actas al instante",
      description:
        "Emisión ágil de constancias de estudios, boletines de calificaciones, acta de evaluación final lista para control académico, sin retrasos.",
      tags: ["Formatos personalizados del MPPE"],
      des: {
        name: "Constancia de estudio generada",
        desc1: "Estudiante: Pedro Ramírez",
        desc2: "Formato Oficial MPPE - Descargar PDF",
      },
    },
    {
      icon: faUsers,
      titel: "Control Administrativo & Matrícula",
      subTitel: "Matrícula y control de expedientes",
      description:
        "Organiza el censo escolar, secciones, períodos activos y el historial académico de cada estudiante en expedientes digitales seguros y accesibles.",
      tags: ["Historial escolar centralizado", "La información es tuya"],
      des: {
        name: "Expediente estudiantil",
        desc1: "Sección: 4to - A - 32 Alumnos",
        desc2: "Estatus: inscrito activo 2026-2027",
      },
    },
  ];

  return (
    <section id="planes" className="px-6 py-16 w-full">
      {/* Encabezado */}
      <div className="mb-12 text-center max-w-2xl mx-auto">
        <div>
          <Label className="bg-primery/30 text-primery">
            {"Funciones claves"}
          </Label>
          <h2 className="mt-3 text-5xl font-extrabold  text-tertiary">
            Todo lo que tu liceo necesita en un solo lugar
          </h2>
        </div>
        <p className="mt-4 text-slate-500 dark:text-zinc-300">
          Herramientas pensadas y desarrolladas para la gestión ágil del
          personal docente, administrativo, estudiantes y representantes.
        </p>
      </div>

      <div className="mx-auto max-w-7xl space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {funtions.map((f, index) => (
            <div
              key={index++}
              className={`relative p-6 flex flex-col justify-between rounded-3xl border border-zinc-200 dark:bg-zinc-900 bg-white transition-all hover:-translate-y-1 overflow-hidden shadow`}
            >
              <div className="space-y-4">
                {/* Título e icono */}
                <div className="flex items-start gap-4 ">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-slate-100 dark:bg-zinc-700 text-slate-700 dark:text-zinc-200">
                    <Icon icon={f.icon} className="text-xl" />
                  </div>
                  <div className="w-full">
                    <div className="flex gap-2 items-center justify-between">
                      <h5 className="text-xl font-extrabold text-slate-800 dark:text-zinc-100">
                        {f.titel}
                      </h5>
                    </div>
                  </div>
                </div>
                {/* Descripción */}
                <div>
                  <p className="text-lg font-bold text-slate-800 dark:text-zinc-100">
                    {f.subTitel}
                  </p>
                  <p className="mt-1 text-md text-slate-500 dark:text-zinc-400 leading-relaxed">
                    {f.description}
                  </p>
                </div>
                <div className="p-5 border border-zinc-200 rounded-2xl space-y-2">
                  <h3 className="text-tertiary font-bold capitalize">
                    {f.des.name}
                  </h3>
                  <div className="text-zinc-500">
                    <p>
                      {f.des.desc1}{" "}
                      <span className="text-green-700">{f.des.status1}</span>
                    </p>
                    <p>
                      {f.des.desc2}{" "}
                      <span className="text-amber-500">{f.des.status2}</span>
                    </p>
                  </div>
                </div>
                {f.tags.map((tag) => (
                  <Label
                    key={tag}
                    className="text-zinc-400 text-xs"
                    icon={faCheckCircle}
                  >
                    {tag}
                  </Label>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
