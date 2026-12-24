import { faCalendar, faSchoolLock } from "@fortawesome/free-solid-svg-icons";
import Icon from "../atom/Icon";
/**
 * Títulos de las páginas que muestran el saludo al usuario o el título de la página.
 *
 * @componet
 * @param {object} props
 * @param {object} props.period - Objeto con los datos del perido
 * @param {string} props.nameI - Título de la página.
 * @returns {JSX.Element}
 */

export default function HeaderDashbord({ nameI, period, moment }) {
  const isActive = period !== "Sin Período Activo";
  return (
    <section
      className={`flex wfull items-center bg-white dark:bg-zinc-800 border border-slate-100 dark:border-zinc-700 p-5 shadow gap-6`}
    >
      {nameI && (
        <h3 className="text-zinc-900 dark:text-zinc-200 font-bold text-3xl">
          {nameI}
        </h3>
      )}
      {period && (
        <div
          className={`px-3 py-1 ${isActive ? "bg-green-600/30 rounded-2xl text-green-800 font-bold text-sm" : " bg-rose-600/30 rounded-2xl text-rose-800 font-bold text-sm"}`}
        >
          <p className="space-x-2">
            {isActive ? (
              <Icon icon={faCalendar} />
            ) : (
              <Icon icon={faSchoolLock} />
            )}
            {isActive ? (
              <>
                <span>{period}</span>
                <span>{moment}</span>
              </>
            ) : (
              <span>Inicia un perido academico para comenzar</span>
            )}
          </p>
        </div>
      )}
    </section>
  );
}
