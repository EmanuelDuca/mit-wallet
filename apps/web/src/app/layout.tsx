import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import { t } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const schibsted = Schibsted_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: "Mit Wallet",
  description: t.app.description,
  appleWebApp: { capable: true, title: "Mit Wallet", statusBarStyle: "black-translucent" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#0b0c0e",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={cn("dark h-full antialiased font-sans", schibsted.variable)}>
      <body className="min-h-full">
        {children}
        <Toaster theme="dark" position="bottom-center" mobileOffset={{ bottom: 96 }} />
      </body>
    </html>
  );
}
