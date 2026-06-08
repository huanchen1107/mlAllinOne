"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter, useParams } from "next/navigation";
import { 
  ArrowLeft, 
  BookOpen, 
  Play, 
  Terminal, 
  Copy, 
  Check, 
  Loader2,
  TrendingUp,
  Brain,
  Binary,
  GitFork,
  Shuffle,
  Network,
  MapPin,
  Cpu,
  Grid,
  Sliders
} from "lucide-react";
import { 
  ScatterChart, 
  Scatter, 
  XAxis, 
  YAxis, 
  ZAxis,
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  ComposedChart,
  Line,
  LineChart,
  CartesianGrid
} from "recharts";
import styles from "./page.module.css";

const getApiBaseUrl = () =>
  process.env.NEXT_PUBLIC_API_BASE_URL || window.location.origin;

// Section Icon map
const SECTION_ICONS: Record<string, React.ComponentType<any>> = {
  "introduction": BookOpen,
  "theoretical_assumption": Brain,
  "mathematical_formula": Sliders,
  "training_process": Cpu,
  "data_preprocessing": Sliders,
  "typical_case": TrendingUp,
  "advantages": Grid,
  "disadvantages": Network,
  "evaluation_metrics": Sliders,
  "parameter_tuning": Cpu,
  "algorithm_comparison": Shuffle,
  "big_data_context": Cpu,
  "application_scenarios": TrendingUp,
  "programming_implementation": Terminal,
  "future_development": Brain,
  "robustness_improvement": Cpu,
  "common_errors": Binary,
  "visualization": GitFork
};

// Section headers mapping for cleaner rendering
const SECTION_LABELS: Record<string, string> = {
  "introduction": "演算法概述 (Overview)",
  "theoretical_assumption": "理論假設與前提 (Theory)",
  "mathematical_formula": "數學公式與架構 (Mathematics)",
  "training_process": "訓練與參數優化 (Training)",
  "data_preprocessing": "資料預處理需求 (Preprocessing)",
  "typical_case": "典型教學案例 (Use Case)",
  "advantages": "演算法優點 (Advantages)",
  "disadvantages": "限制與缺點 (Disadvantages)",
  "evaluation_metrics": "模型評估指標 (Metrics)",
  "parameter_tuning": "超參數調整與正則化 (Tuning)",
  "algorithm_comparison": "與其他模型對比 (Comparison)",
  "big_data_context": "大數據環境運算 (Big Data)",
  "application_scenarios": "核心應用場景 (Applications)",
  "programming_implementation": "開源套件實作指引 (Implementation)",
  "future_development": "前沿與未來發展 (Future)",
  "robustness_improvement": "提升模型穩健性 (Robustness)",
  "common_errors": "實務常見錯誤 (Common Errors)",
  "visualization": "可視化分析決策 (Visualization)"
};

interface AlgorithmContent {
  id: string;
  name_zh: string;
  name_en: string;
  title: string;
  image: string;
  sections: Record<string, string>;
}

// Fallback content in case API is unavailable during load
const FALLBACK_SECTIONS: Record<string, string> = {
  "introduction": "此演算法是機器學習核心模型之一。詳細內容正在向伺服器載入中...",
  "theoretical_assumption": "載入中...",
  "mathematical_formula": "載入中...",
  "training_process": "載入中...",
  "data_preprocessing": "載入中...",
  "typical_case": "載入中...",
  "advantages": "載入中...",
  "disadvantages": "載入中...",
  "evaluation_metrics": "載入中...",
  "parameter_tuning": "載入中...",
  "algorithm_comparison": "載入中...",
  "big_data_context": "載入中...",
  "application_scenarios": "載入中...",
  "programming_implementation": "載入中...",
  "future_development": "載入中...",
  "robustness_improvement": "載入中...",
  "common_errors": "載入中...",
  "visualization": "載入中..."
};

// Color palettes for classification categories
const CLASS_COLORS = ["#ef4444", "#6366f1", "#10b981", "#fbbf24", "#ec4899", "#06b6d4", "#f97316"];
const BOUNDARY_COLORS = ["#f87171", "#818cf8", "#34d399", "#fcd34d", "#f472b6", "#22d3ee", "#fb923c"];

export default function AlgorithmDetailPage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [activeTab, setActiveTab] = useState<"learn" | "playground" | "code">("playground");
  const [content, setContent] = useState<AlgorithmContent>({
    id: id,
    name_zh: id.split("-").join(" "),
    name_en: id.split("-").join(" "),
    title: id,
    image: "image_1.png",
    sections: FALLBACK_SECTIONS
  });

  // Playground state
  const [playParams, setPlayParams] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(false);
  const [playResult, setPlayResult] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Load content
  useEffect(() => {
    fetch(`${getApiBaseUrl()}/api/algorithms/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("API error");
        return res.json();
      })
      .then((data: AlgorithmContent) => {
        setContent(data);
      })
      .catch((err) => {
        console.error("Failed to load algorithm data from API, using fallback header information:", err);
        // Map ID to default human labels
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
        
        setContent({
          id,
          name_zh: nameZh,
          name_en: nameEn,
          title: `${nameZh}（${nameEn}）`,
          image: `image_${["linear-regression", "logistic-regression", "decision-tree", "random-forest", "support-vector-machine", "k-nearest-neighbors", "naive-bayes", "k-means-clustering", "principal-component-analysis", "neural-networks"].indexOf(id) + 2}.png`,
          sections: FALLBACK_SECTIONS
        });
      });

    // Set default values for parameters
    const defaults: Record<string, Record<string, any>> = {
      "linear-regression": { noise: 10, n_samples: 100, fit_intercept: "true" },
      "logistic-regression": { C: 1.0, penalty: "l2", noise: 0.2, n_samples: 100 },
      "decision-tree": { max_depth: "5", criterion: "gini", min_samples_split: 2, noise: 0.2, n_samples: 100 },
      "random-forest": { n_estimators: 50, max_depth: "5", noise: 0.2, n_samples: 100 },
      "support-vector-machine": { C: 1.0, kernel: "rbf", gamma: "scale", noise: 0.2, n_samples: 100 },
      "k-nearest-neighbors": { n_neighbors: 5, weights: "uniform", metric: "minkowski", noise: 0.2, n_samples: 100 },
      "naive-bayes": { var_smoothing: 1e-9, noise: 0.2, n_samples: 100 },
      "k-means-clustering": { n_clusters: 3, init: "k-means++", n_samples: 120 },
      "principal-component-analysis": { n_components: 2, n_samples: 100 },
      "neural-networks": { hidden_layer_sizes: "16,16", activation: "relu", learning_rate_init: 0.01, max_iter: 200, noise: 0.2, n_samples: 100 }
    };
    
    setPlayParams(defaults[id] || {});
  }, [id]);

  // Run playground simulation
  const runSimulation = () => {
    setLoading(true);
    
    // Parse fit_intercept bool
    const parsedParams = { ...playParams };
    if (parsedParams.fit_intercept !== undefined) {
      parsedParams.fit_intercept = parsedParams.fit_intercept === "true" || parsedParams.fit_intercept === true;
    }

    fetch(`${getApiBaseUrl()}/api/playground/${id}/run`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ params: parsedParams })
    })
      .then((res) => {
        if (!res.ok) throw new Error("Simulation failed");
        return res.json();
      })
      .then((data) => {
        setPlayResult(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Simulation endpoint failed: ", err);
        setLoading(false);
        alert("模型執行失敗，請檢查後端是否正常啟動，且參數輸入正確。");
      });
  };

  // Run initial simulation on tab switch to Playground
  useEffect(() => {
    if (activeTab === "playground" && !playResult && Object.keys(playParams).length > 0) {
      runSimulation();
    }
  }, [activeTab, playParams]);

  // Copy code utility
  const copyCodeToClipboard = () => {
    const textToCopy = playResult?.code || `// Run simulation first to generate code`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Dynamically render hyperparameter controllers
  const renderParamControls = () => {
    const handleParamChange = (key: string, val: any) => {
      setPlayParams(prev => ({ ...prev, [key]: val }));
    };

    switch (id) {
      case "linear-regression":
        return (
          <>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>雜訊強度 (Noise)</span>
                <span>{playParams.noise}</span>
              </div>
              <input 
                type="range" min="0" max="50" step="1" 
                value={playParams.noise || 10} 
                onChange={(e) => handleParamChange("noise", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>樣本數量 (N Samples)</span>
                <span>{playParams.n_samples}</span>
              </div>
              <input 
                type="range" min="20" max="200" step="5" 
                value={playParams.n_samples || 100} 
                onChange={(e) => handleParamChange("n_samples", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>擬合截距 (Fit Intercept)</label>
              <select 
                value={String(playParams.fit_intercept)} 
                onChange={(e) => handleParamChange("fit_intercept", e.target.value)}
                className={styles.selectInput}
              >
                <option value="true">True (包含截距)</option>
                <option value="false">False (強制過原點)</option>
              </select>
            </div>
          </>
        );
      
      case "logistic-regression":
        return (
          <>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>正則化強度 (C)</label>
              <select 
                value={playParams.C || 1.0} 
                onChange={(e) => handleParamChange("C", Number(e.target.value))}
                className={styles.selectInput}
              >
                <option value="0.01">0.01 (強正則化)</option>
                <option value="0.1">0.1</option>
                <option value="1.0">1.0 (預設)</option>
                <option value="10.0">10.0</option>
                <option value="100.0">100.0 (弱正則化)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>處罰項種類 (Penalty)</label>
              <select 
                value={playParams.penalty || "l2"} 
                onChange={(e) => handleParamChange("penalty", e.target.value)}
                className={styles.selectInput}
              >
                <option value="l2">L2 正則化</option>
                <option value="l1">L1 正則化 (Lasso)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>資料雜訊 (Noise)</span>
                <span>{playParams.noise}</span>
              </div>
              <input 
                type="range" min="0.05" max="0.6" step="0.05" 
                value={playParams.noise || 0.2} 
                onChange={(e) => handleParamChange("noise", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );
      
      case "decision-tree":
        return (
          <>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>最大深度 (Max Depth)</label>
              <select 
                value={playParams.max_depth || "5"} 
                onChange={(e) => handleParamChange("max_depth", e.target.value)}
                className={styles.selectInput}
              >
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="None">None (無限限制)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>評估分裂準則 (Criterion)</label>
              <select 
                value={playParams.criterion || "gini"} 
                onChange={(e) => handleParamChange("criterion", e.target.value)}
                className={styles.selectInput}
              >
                <option value="gini">Gini (基尼不純度)</option>
                <option value="entropy">Entropy (資訊熵)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>最小分裂樣本數</span>
                <span>{playParams.min_samples_split}</span>
              </div>
              <input 
                type="range" min="2" max="10" step="1" 
                value={playParams.min_samples_split || 2} 
                onChange={(e) => handleParamChange("min_samples_split", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );

      case "random-forest":
        return (
          <>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>決策樹數量 (Estimators)</span>
                <span>{playParams.n_estimators}</span>
              </div>
              <input 
                type="range" min="5" max="150" step="5" 
                value={playParams.n_estimators || 50} 
                onChange={(e) => handleParamChange("n_estimators", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>最大深度 (Max Depth)</label>
              <select 
                value={playParams.max_depth || "5"} 
                onChange={(e) => handleParamChange("max_depth", e.target.value)}
                className={styles.selectInput}
              >
                <option value="3">3</option>
                <option value="5">5</option>
                <option value="10">10</option>
                <option value="None">None</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>資料雜訊 (Noise)</span>
                <span>{playParams.noise}</span>
              </div>
              <input 
                type="range" min="0.05" max="0.5" step="0.05" 
                value={playParams.noise || 0.2} 
                onChange={(e) => handleParamChange("noise", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );

      case "support-vector-machine":
        return (
          <>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>懲罰參數 (C)</label>
              <select 
                value={playParams.C || 1.0} 
                onChange={(e) => handleParamChange("C", Number(e.target.value))}
                className={styles.selectInput}
              >
                <option value="0.1">0.1 (容忍誤差)</option>
                <option value="1.0">1.0</option>
                <option value="10.0">10.0</option>
                <option value="100.0">100.0 (嚴格分類)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>核函數種類 (Kernel)</label>
              <select 
                value={playParams.kernel || "rbf"} 
                onChange={(e) => handleParamChange("kernel", e.target.value)}
                className={styles.selectInput}
              >
                <option value="rbf">RBF (高斯核)</option>
                <option value="linear">Linear (線性核)</option>
                <option value="poly">Poly (多項式核)</option>
                <option value="sigmoid">Sigmoid 核</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>影響半徑 (Gamma)</label>
              <select 
                value={playParams.gamma || "scale"} 
                onChange={(e) => handleParamChange("gamma", e.target.value)}
                className={styles.selectInput}
              >
                <option value="scale">Scale (特徵自適應)</option>
                <option value="auto">Auto (倒數特徵數)</option>
              </select>
            </div>
          </>
        );

      case "k-nearest-neighbors":
        return (
          <>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>鄰居個數 (K Neighbors)</span>
                <span>{playParams.n_neighbors}</span>
              </div>
              <input 
                type="range" min="1" max="15" step="1" 
                value={playParams.n_neighbors || 5} 
                onChange={(e) => handleParamChange("n_neighbors", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>權重分配規則 (Weights)</label>
              <select 
                value={playParams.weights || "uniform"} 
                onChange={(e) => handleParamChange("weights", e.target.value)}
                className={styles.selectInput}
              >
                <option value="uniform">Uniform (均等投票)</option>
                <option value="distance">Distance (反比於距離)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>距離度量 (Metric)</label>
              <select 
                value={playParams.metric || "minkowski"} 
                onChange={(e) => handleParamChange("metric", e.target.value)}
                className={styles.selectInput}
              >
                <option value="minkowski">Minkowski (閔氏距離)</option>
                <option value="euclidean">Euclidean (歐氏距離)</option>
                <option value="manhattan">Manhattan (曼哈頓距離)</option>
              </select>
            </div>
          </>
        );

      case "naive-bayes":
        return (
          <>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>變異數平滑係數 (Smoothing)</label>
              <select 
                value={playParams.var_smoothing || 1e-9} 
                onChange={(e) => handleParamChange("var_smoothing", Number(e.target.value))}
                className={styles.selectInput}
              >
                <option value="1e-9">1e-9 (預設)</option>
                <option value="1e-5">1e-5</option>
                <option value="1e-3">1e-3</option>
                <option value="1e-1">0.1</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>資料雜訊 (Noise)</span>
                <span>{playParams.noise}</span>
              </div>
              <input 
                type="range" min="0.05" max="0.5" step="0.05" 
                value={playParams.noise || 0.2} 
                onChange={(e) => handleParamChange("noise", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );

      case "k-means-clustering":
        return (
          <>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>中心點數量 (K Clusters)</span>
                <span>{playParams.n_clusters}</span>
              </div>
              <input 
                type="range" min="1" max="5" step="1" 
                value={playParams.n_clusters || 3} 
                onChange={(e) => handleParamChange("n_clusters", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>初始中心選擇 (Init)</label>
              <select 
                value={playParams.init || "k-means++"} 
                onChange={(e) => handleParamChange("init", e.target.value)}
                className={styles.selectInput}
              >
                <option value="k-means++">K-Means++ (智慧初始化)</option>
                <option value="random">Random (隨機選點)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>樣本數量 (N Samples)</span>
                <span>{playParams.n_samples}</span>
              </div>
              <input 
                type="range" min="30" max="250" step="10" 
                value={playParams.n_samples || 120} 
                onChange={(e) => handleParamChange("n_samples", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );

      case "principal-component-analysis":
        return (
          <>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>保留主成分數</span>
                <span>{playParams.n_components}</span>
              </div>
              <input 
                type="range" min="1" max="2" step="1" 
                value={playParams.n_components || 2} 
                onChange={(e) => handleParamChange("n_components", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>樣本數量 (N Samples)</span>
                <span>{playParams.n_samples}</span>
              </div>
              <input 
                type="range" min="20" max="200" step="10" 
                value={playParams.n_samples || 100} 
                onChange={(e) => handleParamChange("n_samples", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );

      case "neural-networks":
        return (
          <>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>隱藏層節點架構</label>
              <input 
                type="text" 
                value={playParams.hidden_layer_sizes || "16,16"} 
                onChange={(e) => handleParamChange("hidden_layer_sizes", e.target.value)}
                placeholder="例如: 16,16"
                className={styles.textInput}
              />
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>激活函數 (Activation)</label>
              <select 
                value={playParams.activation || "relu"} 
                onChange={(e) => handleParamChange("activation", e.target.value)}
                className={styles.selectInput}
              >
                <option value="relu">ReLU (線性修正單元)</option>
                <option value="tanh">Tanh (雙曲正切)</option>
                <option value="logistic">Sigmoid (邏輯函數)</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <label className={styles.inputLabel}>初始學習率</label>
              <select 
                value={playParams.learning_rate_init || 0.01} 
                onChange={(e) => handleParamChange("learning_rate_init", Number(e.target.value))}
                className={styles.selectInput}
              >
                <option value="0.001">0.001</option>
                <option value="0.01">0.01</option>
                <option value="0.1">0.1</option>
              </select>
            </div>
            <div className={styles.inputGroup}>
              <div className={styles.inputLabel}>
                <span>最大迭代次數 (Epochs)</span>
                <span>{playParams.max_iter}</span>
              </div>
              <input 
                type="range" min="50" max="600" step="50" 
                value={playParams.max_iter || 200} 
                onChange={(e) => handleParamChange("max_iter", Number(e.target.value))}
                className={styles.sliderInput} 
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  // Render Visual Charts
  const renderVisualization = () => {
    if (!playResult) {
      return (
        <div style={{ color: "var(--text-muted)", textAlign: "center", padding: "4rem" }}>
          點擊左側「開始執行模型」載入互動圖表
        </div>
      );
    }

    if (id === "linear-regression") {
      return (
        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" dataKey="x" name="X 特徵" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <YAxis type="number" dataKey="y" name="Y 目標" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              <Scatter name="原始資料點" data={playResult.points} fill="#818cf8" stroke="var(--primary)" />
              <Line 
                name="回歸擬合線" 
                data={playResult.line} 
                type="monotone" 
                dataKey="y" 
                stroke="#10b981" 
                strokeWidth={3} 
                dot={false} 
                activeDot={false} 
              />
              <Legend />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (id === "k-means-clustering") {
      // Group points by cluster label
      const maxClusters = Math.max(...(playResult.points?.map((p: any) => p.label) || [0]), 1) + 1;
      const groupedScatters = [];
      const groupedBoundaries = [];

      for (let i = 0; i < maxClusters; i++) {
        const clusterPts = playResult.points?.filter((p: any) => p.label === i) || [];
        const boundaryPts = playResult.boundary?.filter((p: any) => p.label === i) || [];
        
        if (boundaryPts.length > 0) {
          groupedBoundaries.push(
            <Scatter 
              key={`boundary-${i}`} 
              name={`聚類邊界 ${i}`} 
              data={boundaryPts} 
              fill={BOUNDARY_COLORS[i % BOUNDARY_COLORS.length]} 
              opacity={0.08} 
              shape="square" 
            />
          );
        }

        if (clusterPts.length > 0) {
          groupedScatters.push(
            <Scatter 
              key={`cluster-${i}`} 
              name={`群組 ${i}`} 
              data={clusterPts} 
              fill={CLASS_COLORS[i % CLASS_COLORS.length]} 
              stroke="rgba(0,0,0,0.5)"
              strokeWidth={1}
            />
          );
        }
      }

      return (
        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" dataKey="x" name="X1" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <YAxis type="number" dataKey="y" name="X2" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <ZAxis range={[25, 100]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              {/* Plot boundary blocks first */}
              {groupedBoundaries}
              {/* Plot cluster points */}
              {groupedScatters}
              {/* Centroids */}
              <Scatter 
                name="群組中心點 (Centroids)" 
                data={playResult.centroids} 
                fill="#ffffff" 
                stroke="#000" 
                strokeWidth={2}
                shape="triangle" 
              />
              <Legend />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      );
    }

    if (id === "principal-component-analysis") {
      // Projected 2D points colored by original labels
      const maxClasses = Math.max(...(playResult.points?.map((p: any) => p.label) || [0]), 1) + 1;
      const scatters = [];

      for (let i = 0; i < maxClasses; i++) {
        const pts = playResult.points?.filter((p: any) => p.label === i) || [];
        if (pts.length > 0) {
          scatters.push(
            <Scatter 
              key={`pca-class-${i}`}
              name={`原始標籤群組 ${i}`}
              data={pts}
              fill={CLASS_COLORS[i % CLASS_COLORS.length]}
            />
          );
        }
      }

      return (
        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" dataKey="x" name="PC1 (主成分 1)" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <YAxis type="number" dataKey="y" name="PC2 (主成分 2)" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              {scatters}
              <Legend />
            </ScatterChart>
          </ResponsiveContainer>
        </div>
      );
    }

    // Default classification model visualization (using boundary points and training points)
    const trainClass0 = playResult.points?.filter((p: any) => p.label === 0) || [];
    const trainClass1 = playResult.points?.filter((p: any) => p.label === 1) || [];
    const boundClass0 = playResult.boundary?.filter((p: any) => p.label === 0) || [];
    const boundClass1 = playResult.boundary?.filter((p: any) => p.label === 1) || [];

    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "2rem", width: "100%" }}>
        <div className={styles.chartContainer}>
          <ResponsiveContainer width="100%" height="100%">
            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
              <XAxis type="number" dataKey="x" name="X1 特徵" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <YAxis type="number" dataKey="y" name="X2 特徵" stroke="var(--text-muted)" domain={['auto', 'auto']} />
              <ZAxis range={[20, 100]} />
              <Tooltip cursor={{ strokeDasharray: '3 3' }} />
              {/* Plot transparent decision boundary blocks */}
              <Scatter name="預測類別 0 (背景區域)" data={boundClass0} fill="#ef4444" opacity={0.08} shape="square" />
              <Scatter name="預測類別 1 (背景區域)" data={boundClass1} fill="#6366f1" opacity={0.08} shape="square" />
              {/* Solid training points */}
              <Scatter name="類別 0 資料點" data={trainClass0} fill="#ef4444" stroke="rgba(0,0,0,0.6)" strokeWidth={1} />
              <Scatter name="類別 1 資料點" data={trainClass1} fill="#6366f1" stroke="rgba(0,0,0,0.6)" strokeWidth={1} />
              <Legend />
            </ScatterChart>
          </ResponsiveContainer>
        </div>

        {/* Neural network loss curve */}
        {id === "neural-networks" && playResult.loss_curve && (
          <div className={styles.chartCard} style={{ minHeight: "280px" }}>
            <div className={styles.chartHeader}>
              <div className={styles.chartTitle}>收斂過程: 訓練損失曲線 (Loss Curve)</div>
            </div>
            <div className={styles.chartContainer} style={{ height: "200px" }}>
              <ResponsiveContainer width="100%" height="100%">
                <LineChart 
                  data={playResult.loss_curve.map((l: number, idx: number) => ({ epoch: idx + 1, loss: l }))}
                  margin={{ top: 10, right: 20, bottom: 10, left: 10 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                  <XAxis dataKey="epoch" stroke="var(--text-muted)" />
                  <YAxis stroke="var(--text-muted)" />
                  <Tooltip />
                  <Line type="monotone" dataKey="loss" stroke="#f59e0b" strokeWidth={2} dot={false} name="交叉熵損失 (Loss)" />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.header}>
        <Link href="/" className={styles.backLink}>
          <ArrowLeft size={16} />
          <span>返回演算法總覽</span>
        </Link>
        <div className={styles.titleGroup}>
          <h1 className={styles.titleZh}>{content.name_zh}</h1>
          <span className={styles.titleEn}>{content.name_en}</span>
        </div>
      </section>

      {/* Tabs */}
      <nav className={styles.tabBar}>
        <button 
          onClick={() => setActiveTab("playground")}
          className={`${styles.tabBtn} ${activeTab === "playground" ? styles.activeTabBtn : ""}`}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <Play size={16} />
            <span>實驗室 Playground</span>
          </div>
        </button>
        <button 
          onClick={() => setActiveTab("learn")}
          className={`${styles.tabBtn} ${activeTab === "learn" ? styles.activeTabBtn : ""}`}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <BookOpen size={16} />
            <span>學習指引 Guide</span>
          </div>
        </button>
        <button 
          onClick={() => setActiveTab("code")}
          className={`${styles.tabBtn} ${activeTab === "code" ? styles.activeTabBtn : ""}`}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.35rem" }}>
            <Terminal size={16} />
            <span>程式實作 Code</span>
          </div>
        </button>
      </nav>

      {/* Tab Content */}
      <section className={styles.tabContent}>
        {activeTab === "learn" && (
          <div className={styles.guideLayout}>

            {/* List all 18 sections grouped cleanly */}
            <div className={styles.contentGrid}>
              {Object.entries(content.sections).map(([key, text]) => {
                const IconComponent = SECTION_ICONS[key] || BookOpen;
                return (
                  <div key={key} className={styles.sectionCard}>
                    <div className={styles.sectionHeader}>
                      <IconComponent size={20} className={styles.sectionIcon} />
                      <h3 className={styles.sectionTitle}>{SECTION_LABELS[key] || key}</h3>
                    </div>
                    <p className={styles.sectionText}>{text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {activeTab === "playground" && (
          <div className={styles.playgroundLayout}>
            {/* Hyperparameter sidebar */}
            <div className={styles.controlPanel}>
              <h2 className={styles.panelTitle}>控制面板 (Parameters)</h2>
              {renderParamControls()}
              <button 
                className={styles.runBtn} 
                onClick={runSimulation}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 size={16} className="animate-spin" />
                    <span>計算中...</span>
                  </>
                ) : (
                  <>
                    <Play size={16} />
                    <span>開始執行模型</span>
                  </>
                )}
              </button>
            </div>

            {/* Simulation output visual & metrics */}
            <div className={styles.visualPanel}>
              <div className={styles.chartCard}>
                <div className={styles.chartHeader}>
                  <h3 className={styles.chartTitle}>擬合結果 / 決策邊界 (2D Visualization)</h3>
                </div>
                {loading && (
                  <div className={styles.loadingOverlay}>
                    <Loader2 size={24} className="animate-spin" style={{ marginRight: "0.5rem" }} />
                    <span>正在執行機器學習模型訓練與繪圖...</span>
                  </div>
                )}
                {isMounted && renderVisualization()}
              </div>

              {playResult?.metrics && (
                <div className={styles.visualPanel}>
                  <h3 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--foreground)" }}>模型評估指標 (Performance Metrics)</h3>
                  <div className={styles.metricsGrid}>
                    {Object.entries(playResult.metrics).map(([k, v]: any) => (
                      <div key={k} className={styles.kpiCard}>
                        <span className={styles.kpiLabel}>{k}</span>
                        <span className={styles.kpiValue}>{v}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === "code" && (
          <div className={styles.codeCard}>
            <div className={styles.codeHeader}>
              <div className={styles.codeTitle}>
                <Terminal size={18} />
                <span>scikit-learn 典型程式碼範本</span>
              </div>
              <button className={styles.copyBtn} onClick={copyCodeToClipboard}>
                {copied ? (
                  <>
                    <Check size={14} style={{ color: "var(--secondary)" }} />
                    <span style={{ color: "var(--secondary)" }}>已複製！</span>
                  </>
                ) : (
                  <>
                    <Copy size={14} />
                    <span>複製程式碼</span>
                  </>
                )}
              </button>
            </div>
            <pre className={styles.preBlock}>
              <code className={styles.codeBlock}>
                {playResult?.code || `import numpy as np
# 請先切換至「實驗室 Playground」頁籤並點擊「開始執行模型」，
# 系統將根據您設定的超參數即時生成對應的 scikit-learn 執行程式碼！`}
              </code>
            </pre>
          </div>
        )}
      </section>
    </div>
  );
}
