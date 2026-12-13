import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "REMESLO – Priestor pre tvorcov a organizátorov",
  description: "Platforma, ktorá prepája remeselníkov a organizátorov podujatí.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sk"><body><div className="shell">{children}</div></body></html>;
}
