import Image from "next/image";

/**
 * Logo de SIGACE que recibe una clase para adaptar el color dependiendo del fondo.
 *
 * @component
 * @param {Object} props - Propiedades del componente.
 * @param {string} props.className - Clase para ajustar el color del texto del logo.
 * @returns {JSX.Element}
 */
export default function Logo() {
  return (
    <Image
      src="/favicon.ico"
      alt="Logo NOESIG"
      width={60}
      height={60}
      priority
      quality={100}
      className="object-cover"
    />
  );
}
