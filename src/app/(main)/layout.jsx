import { ThemeProvider } from "@/context/ThemeProvider";
import Header from "@/components/organism/Header";
import Footer from "@/components/organism/Footer";

export default function RootLayout({ children }) {
  return (
    <ThemeProvider>
      <Header />
      <main className="flex-1 flex flex-col">{children}</main>
      <Footer />
    </ThemeProvider>
  );
}
