import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/providers";
import { AppShell } from "@/components/app-shell";

export const metadata: Metadata = {
  title: "Pexcera Creator Studio - Independent Product Concept",
  description: "An AI-assisted EduCreator workflow concept for discovering, designing and validating AI lessons.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full"><Providers><AppShell>{children}</AppShell></Providers></body>
    </html>
  );
}
