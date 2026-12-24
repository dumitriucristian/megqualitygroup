import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MEG Quality Group",
  description: "MEG Quality Group brings together MEG Quality in Sweden and MEG EcoSolutions in Latin America.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
