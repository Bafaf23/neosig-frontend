import CardState from "@/components/atom/CardState";
import Icon from "@/components/atom/Icon";
import About from "@/components/organism/About";
import Hero from "@/components/organism/Hero";
import Plans from "@/components/organism/Plans";
import {
  faOpenai,
  faPhoenixFramework,
  faWikipediaW,
} from "@fortawesome/free-brands-svg-icons";
import { faMagento } from "@fortawesome/free-brands-svg-icons/faMagento";
import { faPhabricator } from "@fortawesome/free-brands-svg-icons/faPhabricator";
import {
  faArrowRightArrowLeft,
  faPhoneSquare,
  faTimeline,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

const WA_LINK = "https://wa.link/urfdhq";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <section className="w-full p-15 flex justify-center">
        <div className="bg-tertiary w-full rounded-2xl relative overflow-hidden shadow-md flex flex-col md:block p-6 md:p-8">
          <div className="relative z-10 space-y-2 mb-6 md:mb-0 md:pr-48 lg:pr-56">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-zinc-200">
              ¿No tienes página web?
            </h2>
            <p className="text-zinc-300 text-base md:text-lg font-semibold dark:text-zinc-300">
              Nosotros la hacemos por ti. Y es 100% tuya
            </p>
            <p className="text-zinc-300 text-sm md:text-base font-normal max-w-xl mb-5 dark:text-zinc-300">
              Si eres uno de{" "}
              <span className="font-semibold text-secundary">
                nuestros primeros 10 clientes
              </span>
              , la página web te sale completamente gratis.
            </p>
            <Link
              href={WA_LINK}
              target="_black"
              className="bg-primery px-7 py-2 rounded-xl text-lg text-white font-bold cursor-pointer"
            >
              Preguntar por la promoción
            </Link>
          </div>

          <div className="bg-primery relative md:absolute bottom-0 right-0 left-0 md:left-auto md:top-0 md:bottom-0 w-full md:w-1/3 min-h-30 md:min-h-0 rounded-2xl md:rounded-none md:rounded-l-full md:rounded-bl-2xl flex justify-center items-center p-6">
            <Icon
              icon={faWikipediaW}
              className="text-3xl md:text-4xl text-emerald-50 shrink-0 transform -rotate-12"
            />
            <Icon
              icon={faWikipediaW}
              className="text-4xl md:text-5xl text-emerald-50 shrink-0 transform rotate-6"
            />
            <Icon
              icon={faWikipediaW}
              className="text-3xl md:text-4xl text-emerald-50 shrink-0 transform -rotate-12"
            />
          </div>
        </div>
      </section>
      <Plans />

      <section className="w-full flex justify-center p-15 ">
        <div className="bg-white w-full  dark:bg-zinc-800 rounded-2xl relative overflow-hidden shadow-md  p-6 md:p-8 flex flex-col md:block">
          <div className="relative z-10 space-y-2 md:pl-48 lg:pl-56 flex flex-col items-start md:items-end text-left md:text-right">
            <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-primery dark:text-zinc-200">
              ¿Eres cliente de otro sistema?
            </h2>
            <p className="text-slate-600 text-base md:text-lg font-semibold dark:text-zinc-300">
              Trae tu data con nosotros fácil.
            </p>
            <p className="text-slate-500 text-sm md:text-base font-normal max-w-xl mb-3 dark:text-zinc-300">
              Si tienes datos en otro{" "}
              <span className="font-semibold text-primery">
                sistema de gestión
              </span>
              , tenemos para ti el servicio de migración de datos.
            </p>
            <Link
              href={WA_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primery px-7 py-2.5 rounded-xl text-base md:text-lg text-white font-bold transition-colors shadow-sm inline-block mb-3 md:mb-0"
            >
              Preguntar por la promoción
            </Link>
          </div>

          <div className="bg-primery relative md:absolute bottom-0 left-0 md:top-0 md:bottom-0 w-full md:w-1/3 min-h-30 md:min-h-0 rounded-2xl  md:rounded-r-lg  md:rounded-br-full flex justify-center items-center ">
            <Icon
              icon={faArrowRightArrowLeft}
              className="text-3xl md:text-7xl text-white shrink-0 transform -rotate-12"
            />
          </div>
        </div>
      </section>
    </>
  );
}
