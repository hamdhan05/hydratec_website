import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Hydratec Solutions — School & College Campus ERP, CRM & Custom Software",
  description:
    "Technology. Innovation. Solutions. All-in-one School & College Management ERP with 5 dedicated role portals, installable mobile PWA, Web Push & SMS alerts, plus CRM and custom software.",
  keywords: [
    "Hydratec Solutions",
    "School ERP",
    "College Management System",
    "Campus ERP",
    "Fee Management",
    "CRM Solutions",
    "Business Management Systems",
    "Custom Software Development",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="antialiased selection:bg-[#22D3EE]/30 selection:text-[#071B36]">
        {children}
      </body>
    </html>
  );
}
