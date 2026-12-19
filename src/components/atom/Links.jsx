import Icon from "./Icon";
import Link from "next/link";

/**
 * Enlace con soporte para el componente Icon, estilizado para mayor comodidad.
 *
 * @component
 * @param {object} props
 * @param {string} props.direction - Dirección del enlace, interna o externa.
 * @param {string} props.icon - Componente Icon
 * @param {string} props.className - Clases de Tailwind para personalizar el enlace.
 * @param {string} props.label - Texto del enlace.
 * @param {string} props.classNameIcon - Clases para personalizar el icono.
 * @returns {JSX.Element}
 */

export default function Links({
  direction,
  icon,
  className,
  label,
  classNameIcon,
}) {
  return (
    <Link href={direction} className={className}>
      {icon && <Icon icon={icon} className={classNameIcon} />}
      {label}
    </Link>
  );
}
