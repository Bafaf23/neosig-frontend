"use client";
import Button from "@/components/atom/Button";
import VersionTag from "@/components/atom/VersionTag";
import { RememberProvider } from "@/context/RememberContext";
import { faArrowLeft } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import Link from "next/link";
import { Toaster } from "react-hot-toast";

export default function AuthLayout({ children }) {
  return (
    <RememberProvider>
      {/* 1. Quitamos bg-slate-100 de aquí para que no tape el fondo */}
      <div className="relative flex min-h-dvh w-full md:px-16">
        {/* 2. Fondo en z-0 (en lugar de -z-10) para que quede encima del body pero debajo del formulario */}
        <div className="fixed inset-0 z-0 overflow-hidden bg-[#1B6684]">
          <Image
            src="/SIGMEDIA-v7.webp"
            alt="Fondo Sigace"
            quality={100}
            unoptimized
            className="object-cover object-bottom-left"
            priority
            fill
          />
        </div>

        {/* 4. Formulario en z-10 para estar siempre encima del fondo */}
        <div className="relative z-10 flex w-full items-center justify-center md:justify-end">
          <section className="w-full max-w-xl md:rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-zinc-700 dark:bg-zinc-800 dark:shadow-2xl md:p-16 flex items-center justify-center h-full md:h-fit">
            {children}
          </section>
        </div>
      </div>

      <Toaster
        position="top-right"
        reverseOrder={true}
        toastOptions={{
          className:
            "rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-slate-800 dark:text-zinc-100 shadow-lg font-medium transition-colors",
          duration: 4000,
        }}
      />
    </RememberProvider>
  );
}
