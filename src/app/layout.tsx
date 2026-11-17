import type { Metadata } from "next";
import { Amiri, Gilda_Display, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

const gilda = Gilda_Display({
  variable: "--font-gilda",
  subsets: ["latin"],
  weight: "400",
});
const hanken = Hanken_Grotesk({
  variable: "--font-hanken",
  subsets: ["latin"],
});
const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Dar Aroussa | Location de caftans et tenues de mariage",
  description:
    "Caftans, takchitas et tenues de cérémonie à louer. Choisissez vos pièces, envoyez votre demande, essayez avant le grand jour.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="fr"
      className={`${gilda.variable} ${hanken.variable} ${amiri.variable} h-full`}
    >
      <body className="min-h-full flex flex-col">
        <a href="#contenu" className="skip-link">
          Aller au contenu
        </a>
        {children}
      </body>
    </html>
  );
}
