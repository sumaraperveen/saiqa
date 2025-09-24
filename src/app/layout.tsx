import React from "react";
import "./globals.css";

export const metadata = {
  title: "Classroom Accessories",
  description: "Simple Next.js 15 website",
};

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        <header className="p-4 bg-blue-600 text-white flex justify-between">
          <h1 className="text-xl font-bold">Classroom Accessories</h1>
          <nav className="space-x-4">
            <a href="/" className="hover:underline">Home</a>
            <a href="/about" className="hover:underline">About</a>
            <a href="/contact" className="hover:underline">Contact</a>
          </nav>
        </header>
        <main className="p-6">{children}</main>
        <footer className="p-4 bg-gray-200 text-center">
          © 2025 Classroom Accessories
        </footer>
      </body>
    </html>
  );
};

export default Layout;
