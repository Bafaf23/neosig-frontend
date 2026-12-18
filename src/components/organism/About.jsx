import Icon from "@/components/atom/Icon";
import Label from "@/components/atom/Label";
import Image from "next/image";
import {
  faRecycle,
  faHandshake,
  faEye,
  faCheck,
} from "@fortawesome/free-solid-svg-icons";

export default function About() {
  const valores = [
    {
      icono: faHandshake,
      titulo: "Integridad",
      desc: "Comprometidos con la integridad de la información que nos brindas, para resguardarla con toda la seguridad.",
      colorClass: "text-sky-500 border-sky-500/30 group-hover:bg-sky-500/10",
    },
    {
      icono: faEye,
      titulo: "Transparencia",
      desc: "Procesos auditables en tiempo real, donde podrás supervisar y contactarnos ante cualquier duda.",
      colorClass:
        "text-amber-500 border-amber-500/30 group-hover:bg-amber-500/10",
    },
    {
      icono: faRecycle,
      titulo: "Ecológico",
      desc: "Comprometidos con el medio ambiente, prescindimos del papel para proteger el planeta.",
      colorClass:
        "text-emerald-500 border-emerald-500/30 group-hover:bg-emerald-500/10",
    },
  ];

  return (
    <section id="nosotros" className="px-5 py-15 md:px-12">
      <div className="flex flex-col space-y-16">
        {/* Historia y Valores en 2 columnas */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Columna Izquierda: Historia y Problema */}
          <div className="lg:col-span-6">
            <div className="space-y-5">
              <div>
                <Label className="bg-primery/20 text-primery">
                  Sobre el Proyecto
                </Label>
                <h3 className="text-3xl font-black tracking-tight text-tertiary md:text-4xl mt-3">
                  Nacimos para hacer la vida escolar más facil y gestionarla de
                  forma rapida y precisa.
                </h3>
              </div>
              <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
                NeoSig surge como la solocion definitiva a la carga
                administrativa y academica de los liceos{" "}
                <span className="font-bold text-zinc-700 dark:text-zinc-200">
                  Venezolano.
                </span>{" "}
                Unificamos el flujo de trabajo fragmentados en una sola
                plataforma intuitiva, agil y transparente, donde cada directivo,
                docente, estudiante, profesor y representante cuenta con su rol
                con total claridad.
              </p>

              <p className="text-lg font-medium text-zinc-500 dark:text-zinc-400">
                Eliminamos el desorden de las hojas calcula y actas manueles
                para las instituciones se encargen de los importante:{" "}
                <span className="font-bold text-zinc-700">la educacion</span>
              </p>

              <div>
                <Label className="text-zinc-500" icon={faCheck}>
                  {"100% digital"}
                </Label>
                <Label className="text-zinc-500" icon={faCheck}>
                  {"Diseñada para liceos Venezolanos"}
                </Label>
                <Label className="text-zinc-500" icon={faCheck}>
                  {"Tranquilidad total"}
                </Label>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Tarjetas de Valores */}
          <div className="lg:col-span-6">
            <div className="space-y-4  bg-white p-5 rounded-t-2xl border border-zinc-200 shadow">
              {valores.map((val) => (
                <div
                  key={val.titulo}
                  className="group flex gap-4 rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900/50"
                >
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border bg-zinc-50 transition-colors dark:bg-zinc-900 ${val.colorClass}`}
                  >
                    <Icon icon={val.icono} />
                  </div>
                  <div>
                    <h4
                      className={`mb-1 text-lg font-bold ${val.colorClass.split(" ")[0]}`}
                    >
                      {val.titulo}
                    </h4>
                    <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                      {val.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <div className="bg-tertiary w-full p-5 rounded-b-2xl grid grid-cols-2">
              <div>
                <Image
                  src="/logo-negativoSF.png"
                  width={10}
                  height={10}
                  alt="neosig"
                  quality={100}
                  unoptimized
                  className="object-cover w-50 h-25"
                />
              </div>
              <figure className="text-right">
                <blockquote>
                  <p className="text-zinc-200">
                    {" "}
                    &quot;La nueva cultura es digital y la educacion tiene que
                    ser la primera en ignovarla todo los días, ya que ella tiene
                    al talento&quot;.
                  </p>
                </blockquote>
                <figcaption className="text-zinc-400">
                  — Bryant Facenda, CEO
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
