"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  Brain, 
  Home, 
  BookOpen, 
  TrendingUp, 
  Network, 
  GitFork, 
  Shuffle, 
  Cpu, 
  MapPin, 
  Grid, 
  Sliders, 
  Menu, 
  X,
  Binary,
  Sun,
  Moon
} from "lucide-react";
import styles from "./Sidebar.module.css";

// Fixed list of the 10 classic algorithms
export const ALGORITHMS = [
  { id: "linear-regression", name: "線性回歸", icon: TrendingUp, subtitle: "Linear Regression" },
  { id: "logistic-regression", name: "邏輯回歸", icon: Binary, subtitle: "Logistic Regression" },
  { id: "decision-tree", name: "決策樹", icon: GitFork, subtitle: "Decision Tree" },
  { id: "random-forest", name: "隨機森林", icon: Shuffle, subtitle: "Random Forest" },
  { id: "support-vector-machine", name: "支持向量機", icon: Network, subtitle: "SVM" },
  { id: "k-nearest-neighbors", name: "K 最近鄰", icon: MapPin, subtitle: "KNN" },
  { id: "naive-bayes", name: "朴素貝葉斯", icon: Cpu, subtitle: "Naive Bayes" },
  { id: "k-means-clustering", name: "K 均值聚類", icon: Grid, subtitle: "K-Means" },
  { id: "principal-component-analysis", name: "主成分分析", icon: Sliders, subtitle: "PCA" },
  { id: "neural-networks", name: "神經網絡", icon: Brain, subtitle: "Neural Networks" },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    const initialTheme = savedTheme || "dark";
    setTheme(initialTheme);
    document.documentElement.setAttribute("data-theme", initialTheme);
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Mobile Top Header */}
      <div className={styles.mobileHeader}>
        <div className={styles.mobileTitle}>ML 經典演算法平台</div>
        <button className={styles.hamburgerBtn} onClick={toggleSidebar}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Backdrop for mobile */}
      {isOpen && (
        <div className={`${styles.backdrop} ${styles.backdropOpen}`} onClick={closeSidebar} />
      )}

      {/* Sidebar container */}
      <aside className={`${styles.sidebar} ${isOpen ? styles.sidebarOpen : ""}`}>
        <div className={styles.logoArea}>
          <div className={styles.logoTitle}>
            <Brain size={26} />
            <span>ML Platform</span>
          </div>
          <div className={styles.logoSubtitle}>十大機器學習演算法</div>
        </div>

        <nav className={styles.navContainer}>
          <Link href="/" onClick={closeSidebar}>
            <div className={`${styles.navItem} ${pathname === "/" ? styles.activeNavItem : ""}`}>
              <Home size={18} />
              <span>首頁儀表板</span>
            </div>
          </Link>

          <div style={{ height: "1rem" }} />
          <div className={styles.navSectionTitle}>演算法學習指引</div>

          {ALGORITHMS.map((algo) => {
            const path = `/algorithm/${algo.id}`;
            const isActive = pathname === path;
            const Icon = algo.icon;
            
            return (
              <Link key={algo.id} href={path} onClick={closeSidebar}>
                <div className={`${styles.navItem} ${isActive ? styles.activeNavItem : ""}`}>
                  <Icon size={18} />
                  <div style={{ display: "flex", flexDirection: "column" }}>
                    <span>{algo.name}</span>
                    <span style={{ fontSize: "0.7rem", opacity: 0.6 }}>{algo.subtitle}</span>
                  </div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* Theme Toggle Area */}
        <div className={styles.toggleArea}>
          <span className={styles.toggleLabel}>切換主題場景</span>
          <button className={styles.toggleBtn} onClick={toggleTheme} title="切換深色/淺色模式">
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>
      </aside>
    </>
  );
}
