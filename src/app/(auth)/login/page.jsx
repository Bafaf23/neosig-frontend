import FromLogin from "@/components/organism/FromLogin";

export const metadata = {
  titel: "Iniciar Sesión",
  description: "Inicia sesión para acceder a la plataforma",
};

export default async function LoginPage() {
  return <FromLogin />;
}
