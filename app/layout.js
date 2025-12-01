import { Poppins } from "next/font/google";
import Footer from "../components/footer";
import Header from "../components/header";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata = {
  title: "NCS Earn Mitra - Loans Made Easy",
  description:
    "Apply for instant loans, personal loans, business loans, home loans and more. Fast approval & minimal documentation.",

  icons: {
    icon: [
      { url: "/NSC.ico" },
      { url: "/NSC-Earn-Mitra-Logo.png", type: "image/png", sizes: "32x32" },
      { url: "/NSC-Earn-Mitra-Logo.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [
      { url: "/NSC-Earn-Mitra-Logo.png", sizes: "180x180", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`flex flex-col min-h-screen ${poppins.className} `}>
        <Header />
        <main className="flex-1 grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
