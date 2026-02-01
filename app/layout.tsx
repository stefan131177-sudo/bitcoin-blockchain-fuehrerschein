import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="de">
      <body>
        <Header />
        <main className="max-w-6xl mx-auto px-4 md:px-6 py-10 md:py-14">
  {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
