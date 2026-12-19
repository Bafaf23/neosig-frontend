import { RememberProvider } from "@/context/RememberContext";
import Image from "next/image";
import { Toaster } from "react-hot-toast";
import { headers } from "next/headers";
import Link from "next/link";

async function getSchoolName(subdomain) {
  if (!subdomain) return null;
  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/schools/check/${subdomain}`,
      { cache: "no-store" },
    );

    if (!res.ok) return null;
    const data = await res.json();
    return data.school_name.slice(5);
  } catch (error) {
    return null;
  }
}

export default async function AuthLayout({ children }) {
  const headerList = await headers();
  const subdomain = headerList.get("x-school-subdomain");
  const schoolName = await getSchoolName(subdomain);

  return (
    <RememberProvider>
      <div className="relative flex min-h-dvh w-full">
        <div className="fixed inset-0 z-0 overflow-hidden ">
          <Image
            src="/fondo.jpeg"
            alt="Fondo Sigace"
            quality={100}
            unoptimized
            className="object-cover"
            priority
            fill
          />
        </div>

        {/* 4. Formulario en z-10 para estar siempre encima del fondo */}
        <div className="relative z-10 flex w-full items-center justify-center">
          <section className="w-full flex-col max-w-xl md:rounded-3xl border border-slate-200 bg-white p-8 shadow-xl dark:border-zinc-700 dark:bg-zinc-800 dark:shadow-2xl md:p-16 flex items-center justify-evenly md:justify-center h-full md:h-fit">
            <Link href="/login">
              <div className="flex items-center justify-center mb-10 dark:hidden">
                <Image
                  src="/logo.png"
                  alt="Noesig - Gestión Académica & Administrativa"
                  width={420}
                  height={120}
                  priority
                  className="w-32 sm:w-50 h-auto object-contain -my-10 sm:-my-12"
                />
                <div className="border-l border h-12 mr-4 rounded-full border-zinc-300 " />
                <div className="font-bold text-slate-800 dark:text-zinc-400 text-center text-lg md:text-2xl">
                  {schoolName ? `${schoolName}` : "Administradores"}
                </div>
              </div>
              <div className="dark:flex items-center justify-center mb-10 hidden">
                <Image
                  src="/logo-negativoSF.png"
                  alt="Noesig - Gestión Académica & Administrativa"
                  width={420}
                  height={120}
                  priority
                  className="w-32 sm:w-50 h-auto object-contain -my-10 sm:-my-12"
                />
                <div className="border-l border h-10 mr-4 rounded-full border-zinc-300 dark:border-zinc-600" />
                <div className="font-bold text-slate-800 dark:text-zinc-200 text-center text-lg md:text-2xl">
                  {schoolName ? `${schoolName}` : "Administradores"}
                </div>
              </div>
            </Link>
            {children}
            <div className="mt-6 space-y-2 text-center">
              <p className="text-zinc-500 dark:text-zinc-400 text-xs">
                Al usar el sistema usted acepta los{" "}
                <Link
                  href="/legal"
                  className="font-semibold text-zinc-700 dark:text-zinc-200 hover:text-secundary underline-offset-4 hover:underline transition-colors"
                >
                  Términos y condiciones
                </Link>{" "}
                del mismo.
              </p>

              <p className="text-zinc-400 dark:text-zinc-500 text-xs">
                © {new Date().getFullYear()} NEOSIG. Todos los derechos
                reservados.
              </p>
            </div>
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
