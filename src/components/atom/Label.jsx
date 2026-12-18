import Icon from "./Icon";

/**
 * Componente de etiqueta (Label) para resaltar estados o categorías.
 * Permite personalizar colores mediante Tailwind y asegura un formato de texto consistente.
 * * @component
 * @param {Object} props
 * @param {string} props.children - El texto o contenido a mostrar dentro de la etiqueta.
 * @param {string} [props.className] - Clases de Tailwind para colores de fondo y texto.
 * @returns {JSX.Element} Un span estilizado con bordes redondeados y texto en mayúsculas.
 */
export default function Label({
  children,
  className = "text-red-300",
  icon,
  classIcon,
}) {
  return (
    <span className={`shrink-0 rounded-full px-3 py-1 font-bold ${className}`}>
      {icon && <Icon icon={icon} className={classIcon} />}
      {children}
    </span>
  );
}
