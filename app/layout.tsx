import type { Metadata } from "next";
import { Inter } from "next/font/google";
import StarCursor from "./components/star-cursor";
import starCursorStyles from "./components/star-cursor.module.css";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AXILOGY",
  description:
    "Create robust and future-proof software solutions customized to your business needs",
  generator: "v0.dev",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} ${starCursorStyles.scope}`}>
        {children}
        <StarCursor />
      </body>
    </html>
  );
}

import "./globals.css";
import "./add.css";
