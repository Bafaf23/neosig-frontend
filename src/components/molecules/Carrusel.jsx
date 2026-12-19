"use client";
import { useState, useEffect } from "react";
import Image from "next/image";

const SLIDES = [
  {
    id: "slide-1",
    class: "bg-[#edab1f]/25 text-[#edab1f] ring-[#edab1f]/40",
    tag: ["Ágil", "Actualizado"],
    title: "Gestión Académica y Administrativa",
    description:
      "Te ayudamos a gestionar la información académica detallada de todos los estudiantes activos para que tengas siempre centralizada y actualizada toda la información.",
    src: "/fondo.jpeg",
  },
  {
    id: "slide-2",
    class: "bg-[#c71f4b]/25 text-[#ff7597] ring-[#c71f4b]/50",
    tag: ["Ágil", "Rápido", "Moderno"],
    title: "Entrega de Informes a los Representantes",
    description:
      "No atrases la entrega de informes a los representantes; con NEOSIG deja que cada representante detalle en tiempo real las calificaciones de sus representados.",
    src: "/fondo.jpeg",
  },
  {
    id: "slide-3",
    class: "bg-[#edab1f]/25 text-[#edab1f] ring-[#edab1f]/40",
    tag: ["MPPE", "En segundos", "CDCEE"],
    title: "Carga de Calificaciones",
    description:
      "Tu equipo docente también tiene un rol y responsabilidades administrativas. Deja que los docentes carguen calificaciones y luego audita cada una de ellas en los períodos activos.",
    src: "/fondo.jpeg",
  },
  {
    id: "slide-4",
    class: "bg-[#b59ea5]/25 text-[#e5d4da] ring-[#b59ea5]/40",
    tag: ["MPPE", "En segundos", "EMG-31059"],
    title: "Siempre a tiempo",
    description:
      "Entrega en tiempo récord los reportes pertinentes al MPPE y atiende a las solicitudes de documentos certificados con el formato del MPPE.",
    src: "/fondo.jpeg",
  },
  {
    id: "slide-5",
    class: "bg-[#1ed4de]/25 text-[#1ed4de] ring-[#1ed4de]/40",
    tag: ["Consulta", "En segundos"],
    title: "¡Hey! Tú también eres importante",
    description:
      "Puedes entrar al sistema o consultar en el botón consulta y seguir de cerca tu récord académico en tiempo real.",
    src: "/fondo.jpeg",
  },
];

export default function Carrusel({ items = SLIDES }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = items.length;

  useEffect(() => {
    if (total <= 1) return;

    const intervalId = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 10000);

    return () => clearInterval(intervalId);
  }, [total]);

  if (total === 0) return null;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Carrusel de contenido"
      className="relative h-96 w-full min-w-0 overflow-hidden rounded-2xl bg-zinc-900 text-white sm:h-112 lg:h-128"
    >
      {/* Pista deslizable a todo el alto */}
      <div
        className="flex h-full w-full transition-transform duration-300 ease-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {items.map((item, idx) => (
          <div
            key={item.id}
            className="relative flex h-full w-full shrink-0 flex-col justify-end p-4 pb-16 sm:p-6 sm:pb-20 lg:px-12 lg:pb-28"
          >
            {/* Imagen de fondo */}
            {item.src && (
              <Image
                src={item.src}
                alt={item.title}
                fill
                quality={100}
                unoptimized
                priority={idx === 0}
                className="z-0 object-cover"
              />
            )}

            {/* Degradado oscuro para legibilidad */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-10 bg-linear-to-t from-black/80 via-black/40 to-transparent"
            />

            {/* Texto del slide */}
            <div className="relative z-20 max-w-7xl space-y-2 sm:space-y-3">
              {Array.isArray(item.tag) && item.tag.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  {item.tag.map((t) => (
                    <span
                      key={`${item.id}-${t}`}
                      className={`rounded-full px-2.5 py-1 text-[0.65rem] font-bold tracking-wider uppercase ring-1 backdrop-blur-xs sm:px-3 sm:text-xs ${item.class || "bg-emerald-500/20 text-emerald-200 ring-emerald-400/40"}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}

              <h3 className="text-2xl font-extrabold tracking-tight text-white drop-shadow-xs sm:text-3xl">
                {item.title}
              </h3>

              <p className="text-sm leading-relaxed text-zinc-100/90 sm:text-base lg:text-lg">
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Indicadores */}
      <div className="absolute inset-x-0 bottom-0 z-30 flex items-center justify-center gap-2 md:bottom-5">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Ir a diapositiva ${idx + 1}: ${item.title}`}
            className={`h-2.5 rounded-full transition-all ${
              idx === activeIndex ? "w-7 bg-white" : "w-2.5 bg-white/45"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
