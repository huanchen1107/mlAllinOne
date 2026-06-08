import type { Metadata } from "next";
import "./globals.css";
import Sidebar from "@/components/Sidebar";

export const metadata: Metadata = {
  title: "Machine Learning Platform | 十大機器學習演算法互動學習平台",
  description: "探索與執行十大經典機器學習演算法的互動式學習平台。提供深度學習指引、Python程式碼模板與即時互動 Playground。",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-Hant">
      <body>
        <div className="app-container">
          <Sidebar />
          <main className="main-content animate-fade-in">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}

