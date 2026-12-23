"use client";

import React from "react";
import { usePathname } from "next/navigation";
import { Header } from "./Header";

/** Routes rendered without the app shell (no header). */
const PUBLIC_ROUTES = ["/login"];

const Index: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const pathname = usePathname();
  const isPublic = PUBLIC_ROUTES.some(
    (route) => pathname === route || pathname.startsWith(`${route}/`),
  );

  if (isPublic) return <>{children}</>;

  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main className="flex-1 p-6">{children}</main>
    </div>
  );
};

export default Index;
