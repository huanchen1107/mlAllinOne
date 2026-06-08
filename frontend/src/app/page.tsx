"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Search, 
  ArrowRight,
  TrendingUp,
  Binary,
  GitFork,
  Shuffle,
  Network,
  MapPin,
  Cpu,
  Grid,
  Sliders,
  Brain
} from "lucide-react";
import styles from "./page.module.css";

const getApiBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL || window.location.origin;

// Algorithm metadata for display
const ALGO_METADATA: Record<string, {
  category: string;
  badgeClass: string;
  tags: string[];
  icon: React.ComponentType<any>;
  summary: string;
}> = {
  "linear-regression": {
    category: "回歸 (Regression)",
    badgeClass: styles.badgeRegression,
    tags: ["監督式學習", "回歸"],
    icon: TrendingUp,
    summary: "建立連續數值預測模型，理解自變數與應變數之間的線性相關性。"
  },
  "logistic-regression": {
    category: "二分類 (Classification)",
    badgeClass: styles.badgeClassification,
    tags: ["監督式學習", "分類"],
    icon: Binary,
    summary: "利用 Sigmoid 函數將線性組合映射為機率值，常用於信用評估與醫療診斷。"
  },
  "decision-tree": {
    category: "分類/回歸 (Tree Model)",
    badgeClass: styles.badgeClassification,
    tags: ["監督式學習", "分類", "樹狀結構"],
    icon: GitFork,
    summary: "基於特徵分裂規則構建易於理解與可視化的決策邏輯路徑。"
  },
  "random-forest": {
    category: "集成學習 (Ensemble)",
    badgeClass: styles.badgeClassification,
    tags: ["監督式學習", "分類", "集成學習"],
    icon: Shuffle,
    summary: "結合多棵決策樹的 Bagging 技術，有效降低過擬合風險並提升預測效能。"
  },
  "support-vector-machine": {
    category: "分類/回歸 (SVM)",
    badgeClass: styles.badgeClassification,
    tags: ["監督式學習", "分類", "間隔最大化"],
    icon: Network,
    summary: "尋找最佳分類超平面，並透過核函數將低維度資料映射至高維度空間。"
  },
  "k-nearest-neighbors": {
    category: "分類/回歸 (Instance-based)",
    badgeClass: styles.badgeClassification,
    tags: ["監督式學習", "分類", "非參數型"],
    icon: MapPin,
    summary: "基於距離計算的惰性學習演算法，將樣本歸類為其最近的 K 個鄰居的投票結果。"
  },
  "naive-bayes": {
    category: "機率分類 (Naive Bayes)",
    badgeClass: styles.badgeClassification,
    tags: ["監督式學習", "分類", "貝氏定理"],
    icon: Cpu,
    summary: "基於特徵條件獨立性假設的機率分類器，極速且適用於垃圾郵件過濾。"
  },
  "k-means-clustering": {
    category: "聚類 (Clustering)",
    badgeClass: styles.badgeClustering,
    tags: ["非監督式學習", "聚類"],
    icon: Grid,
    summary: "基於歐式距離將資料迭代劃分為 K 個群組，實現無標籤資料的自動歸類。"
  },
  "principal-component-analysis": {
    category: "降維 (Dimensionality Reduction)",
    badgeClass: styles.badgeDR,
    tags: ["非監督式學習", "降維"],
    icon: Sliders,
    summary: "最大化保留投影變異數的正交特徵轉換，簡化高維資料維度以利分析與可視化。"
  },
  "neural-networks": {
    category: "深度學習 (Neural Net)",
    badgeClass: styles.badgeDR,
    tags: ["監督式學習", "深度學習"],
    icon: Brain,
    summary: "模仿大腦神經網絡的多層感知器，利用反向傳播擬合高度複雜的非線性函數。"
  }
};

interface AlgorithmSummary {
  id: string;
  name_zh: string;
  name_en: string;
  title: string;
  image: string;
  short_intro: string;
}

export default function HomePage() {
  const [algorithms, setAlgorithms] = useState<AlgorithmSummary[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState("All");
  const [loading, setLoading] = useState(true);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  useEffect(() => {
    const syncTheme = () => {
      setIsDarkTheme(document.documentElement.getAttribute("data-theme") !== "light");
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    // Fetch algorithm summary list from FastAPI
    fetch(`${getApiBaseUrl()}/api/algorithms`)
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((data: AlgorithmSummary[]) => {
        setAlgorithms(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to fetch from backend, loading fallback summary list:", err);
        // Fallback hardcoded summary list
        const fallbackList: AlgorithmSummary[] = Object.keys(ALGO_METADATA).map(id => {
          const nameZh = id === "linear-regression" ? "線性回歸" :
                         id === "logistic-regression" ? "邏輯回歸" :
                         id === "decision-tree" ? "決策樹" :
                         id === "random-forest" ? "隨機森林" :
                         id === "support-vector-machine" ? "支持向量機" :
                         id === "k-nearest-neighbors" ? "K 最近鄰" :
                         id === "naive-bayes" ? "朴素貝葉斯" :
                         id === "k-means-clustering" ? "K 均值聚類" :
                         id === "principal-component-analysis" ? "主成分分析" : "神經網絡";
          
          const nameEn = id.split("-").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" ");
          
          return {
            id,
            name_zh: nameZh,
            name_en: nameEn,
            title: `${nameZh}（${nameEn}）`,
            image: `image_${Object.keys(ALGO_METADATA).indexOf(id) + 2}.png`,
            short_intro: ALGO_METADATA[id].summary
          };
        });
        setAlgorithms(fallbackList);
        setLoading(false);
      });
  }, []);

  const handleFilterClick = (filter: string) => {
    setActiveFilter(filter);
  };

  const filteredAlgorithms = algorithms.filter((algo) => {
    const meta = ALGO_METADATA[algo.id] || { category: "", tags: [] };
    
    // Search filter
    const matchesSearch = 
      algo.name_zh.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.name_en.toLowerCase().includes(searchQuery.toLowerCase()) ||
      algo.short_intro.toLowerCase().includes(searchQuery.toLowerCase());
      
    if (!matchesSearch) return false;
    
    // Category filter
    if (activeFilter === "All") return true;
    if (activeFilter === "Supervised") return meta.tags.includes("監督式學習");
    if (activeFilter === "Unsupervised") return meta.tags.includes("非監督式學習");
    if (activeFilter === "Classification") return meta.tags.includes("分類");
    if (activeFilter === "Regression") return meta.tags.includes("回歸");
    if (activeFilter === "Clustering") return meta.tags.includes("聚類");
    if (activeFilter === "DR") return meta.tags.includes("降維");
    
    return true;
  });

  return (
    <div className={styles.container}>
      {/* Hero Header */}
      <section
        className={styles.hero}
        style={{ gridTemplateColumns: isDarkTheme ? "1fr" : undefined }}
      >
        <div className={styles.heroText}>
          <h1 className={styles.title}>經典機器學習演算法<br />互動學習平台</h1>
          <p className={styles.desc}>
            本平台將《十大機器學習演算法研讀報告》轉化為可互動的學習環境。透過深度指引、Python程式碼對照與即時調整參數的 Playground，幫助您掌握機器學習核心原理。
          </p>
        </div>
        {!isDarkTheme ? (
          <img 
            src="/images/image_1.png" 
            alt="ML Overview Hero" 
            className={styles.heroImage} 
            hidden={isDarkTheme}
            style={{ display: isDarkTheme ? "none" : "block" }}
          />
        ) : null}
      </section>

      {/* Search and Filters */}
      <section className={styles.controls}>
        <div className={styles.searchBox}>
          <Search className={styles.searchIcon} size={18} />
          <input 
            type="text" 
            placeholder="搜尋演算法名稱、介紹..." 
            className={styles.searchInput}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.filters}>
          {[
            { id: "All", name: "全部演算法" },
            { id: "Supervised", name: "監督式學習" },
            { id: "Unsupervised", name: "非監督式學習" },
            { id: "Classification", name: "分類演算法" },
            { id: "Regression", name: "回歸分析" },
            { id: "Clustering", name: "聚類分析" },
            { id: "DR", name: "降維技術" }
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => handleFilterClick(f.id)}
              className={`${styles.filterBtn} ${activeFilter === f.id ? styles.activeFilterBtn : ""}`}
            >
              {f.name}
            </button>
          ))}
        </div>
      </section>

      {/* Grid of Algorithms */}
      {loading ? (
        <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)", fontSize: "1.1rem" }}>
          載入機器學習演算法中...
        </div>
      ) : (
        <section className={styles.grid}>
          {filteredAlgorithms.map((algo) => {
            const meta = ALGO_METADATA[algo.id] || { category: "演算法", badgeClass: "", icon: Brain };
            const IconComponent = meta.icon;
            
            return (
              <div key={algo.id} className={styles.card}>
                <div className={styles.cardHeader}>
                  <div className={styles.iconWrapper}>
                    <IconComponent size={24} />
                  </div>
                  <span className={`${styles.badge} ${meta.badgeClass}`}>
                    {meta.category}
                  </span>
                </div>
                
                <div className={styles.cardTitle}>
                  <h3 className={styles.cardNameZh}>{algo.name_zh}</h3>
                  <span className={styles.cardNameEn}>{algo.name_en}</span>
                </div>
                
                <p className={styles.cardDesc}>
                  {algo.short_intro}
                </p>
                
                <div className={styles.cardFooter}>
                  <Link href={`/algorithm/${algo.id}`} style={{ width: "100%" }}>
                    <div className={styles.learnMoreBtn}>
                      <span>開始學習與執行</span>
                      <ArrowRight size={16} />
                    </div>
                  </Link>
                </div>
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
