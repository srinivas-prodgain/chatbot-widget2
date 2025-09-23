import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Chatbot Widget",
  description: "Embeddable Chatbot Widget",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="w-[350px] h-[500px] overflow-hidden bg-white">
        {children}
      </body>
    </html>
  );
}
