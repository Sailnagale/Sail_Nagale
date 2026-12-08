import "./globals.css";
import Navbar from "./components/shared/Navbar";
import Starfield from "./components/shared/Starfield";
import Footer from "./components/shared/Footer";
import CatChatbot from "./components/shared/CatChatbot";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#050505] text-white relative flex flex-col min-h-screen">
        <Starfield />
        <Navbar />
        <main className="relative z-10 flex-grow">{children}</main>
        <Footer />
        <CatChatbot />
      </body>
    </html>
  );
}
