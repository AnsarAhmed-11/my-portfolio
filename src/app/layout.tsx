import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ansar — Full Stack Developer",
  description: "Ansar is a Full Stack Developer crafting thoughtful, high-performance digital products with MERN and Next.js.",
  keywords: ["Full Stack Developer", "MERN", "Next.js", "React", "TypeScript"],
  openGraph: {
    title: "Ansar — Full Stack Developer",
    description: "Building digital experiences that make an impact.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
