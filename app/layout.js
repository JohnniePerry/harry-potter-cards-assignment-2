import "./globals.css";
import Header from "../components/Header";
import Footer from "../components/Footer";

export const metadata = {
  title: "Harry Potter Character Archive",
  description: "A character archive for the wizarding world.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
    <body className="flex min-h-screen flex-col bg-[#605D88] text-[#F6EDDC]">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}