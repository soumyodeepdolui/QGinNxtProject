import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "QGin",
  description: "AI Question Paper Generator",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <Script src="https://cdn.tailwindcss.com" strategy="beforeInteractive" />
      </body>
    </html>
  );
}
