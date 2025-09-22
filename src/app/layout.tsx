import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chatbot Widget",
  description: "Embeddable Chatbot Widget using Next.js + Tailwind",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex items-center justify-center min-h-screen bg-gray-50">
        {children}
      </body>
    </html>
  );
}
