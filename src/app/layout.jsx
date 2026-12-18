import { ThemeProvider } from "@/context/ThemeProvider";
import "@/globals.css";
import { config } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import Header from "@/components/organism/Header";
import Footer from "@/components/organism/Footer";

config.autoAddCss = false;

export const metadata = {
  title: "NEOSIG | gestión ágil",
  description:
    "Plataforma para inscripción, notas y reportes académicos en instituciones educativas.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body className="flex flex-col min-h-dvh bg-zinc-100 dark:bg-zinc-900 antialiased">
        {children}
      </body>
    </html>
  );
}
