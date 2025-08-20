

import { Inter } from "next/font/google";
import "./globals.css"


export const metadata = {
  title: "Gestión de Turnos y Servicios",
  description: "Plataforma para gestionar turnos y servicios de manera eficiente",
    generator: 'v0.app'
}



const inter = Inter({ subsets: ["latin"] });

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={inter.className}>{children}</body>
    </html>
  );
}

