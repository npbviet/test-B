"use client";

import { useEffect, useState } from "react";
import "@/styles/main.scss";
import styles from "./layout.module.scss";
import Button from "@/components/Button/Button";
import { StoreProvider } from "@/store/StoreProvider";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isDark, setIsDark] = useState(false);

  // Toggle class "dark" toàn cục
  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDark]);

  return (
    <html lang="vi">
      <body className={styles.layout}>
        <StoreProvider>
          <Button
            variant="ghost"
            onClick={() => setIsDark(!isDark)}
            className={styles["layout__toggle"]}
          >
            {isDark ? "🌙" : "☀️"}
          </Button>

          {children}
        </StoreProvider>
      </body>
    </html>
  );
}
