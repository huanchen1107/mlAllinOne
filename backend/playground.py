import numpy as np
import pandas as pd
from sklearn.datasets import make_regression, make_moons, make_blobs
from sklearn.linear_model import LinearRegression, LogisticRegression
from sklearn.tree import DecisionTreeClassifier
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.neighbors import KNeighborsClassifier
from sklearn.naive_bayes import GaussianNB
from sklearn.cluster import KMeans
from sklearn.decomposition import PCA
from sklearn.neural_network import MLPClassifier
from sklearn.metrics import mean_squared_error, r2_score, accuracy_score, precision_score, recall_score, f1_score, silhouette_score

def run_linear_regression(params):
    noise = float(params.get("noise", 10.0))
    n_samples = int(params.get("n_samples", 100))
    fit_intercept = bool(params.get("fit_intercept", True))
    
    # Generate data
    X, y = make_regression(n_samples=n_samples, n_features=1, noise=noise, random_state=42)
    
    # Fit model
    model = LinearRegression(fit_intercept=fit_intercept)
    model.fit(X, y)
    y_pred = model.predict(X)
    
    # Calculate metrics
    mse = float(mean_squared_error(y, y_pred))
    r2 = float(r2_score(y, y_pred))
    
    # Sort for plotting the line
    sort_idx = np.argsort(X[:, 0])
    line_x = X[sort_idx, 0]
    line_y = y_pred[sort_idx]
    
    points = [{"x": float(x), "y": float(y_val)} for x, y_val in zip(X[:, 0], y)]
    line = [{"x": float(lx), "y": float(ly)} for lx, ly in zip(line_x, line_y)]
    
    code = f"""import numpy as np
from sklearn.datasets import make_regression
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_squared_error, r2_score

# 1. 產生合成資料
X, y = make_regression(n_samples={n_samples}, n_features=1, noise={noise}, random_state=42)

# 2. 初始化並訓練線性回歸模型
model = LinearRegression(fit_intercept={fit_intercept})
model.fit(X, y)

# 3. 預測與評估
y_pred = model.predict(X)
print("均方誤差 (MSE):", mean_squared_error(y, y_pred))
print("決定係數 (R^2):", r2_score(y, y_pred))
"""
    
    return {
        "points": points,
        "line": line,
        "metrics": {
            "Mean Squared Error (MSE)": round(mse, 4),
            "R^2 Score": round(r2, 4)
        },
        "code": code
    }

def run_classification_model(model_id, params):
    # Retrieve parameters based on model_id
    noise = float(params.get("noise", 0.2))
    n_samples = int(params.get("n_samples", 100))
    
    # Generate classification dataset (using moons for non-linear, blobs for linear if needed)
    # We will use make_moons because it creates beautiful non-linear boundary shapes
    X, y = make_moons(n_samples=n_samples, noise=noise, random_state=42)
    
    # Instantiate appropriate model
    if model_id == "logistic-regression":
        C = float(params.get("C", 1.0))
        penalty = params.get("penalty", "l2")
        # liblinear solver is stable for small datasets and supports l1/l2
        model = LogisticRegression(C=C, penalty=penalty, solver="liblinear", random_state=42)
        code_instantiate = f"model = LogisticRegression(C={C}, penalty='{penalty}', solver='liblinear', random_state=42)"
        code_imports = "from sklearn.linear_model import LogisticRegression"
    
    elif model_id == "decision-tree":
        max_depth = params.get("max_depth", None)
        if max_depth is not None and max_depth != "None" and max_depth != "":
            max_depth = int(max_depth)
        else:
            max_depth = None
        criterion = params.get("criterion", "gini")
        min_samples_split = int(params.get("min_samples_split", 2))
        model = DecisionTreeClassifier(max_depth=max_depth, criterion=criterion, min_samples_split=min_samples_split, random_state=42)
        code_instantiate = f"model = DecisionTreeClassifier(max_depth={max_depth}, criterion='{criterion}', min_samples_split={min_samples_split}, random_state=42)"
        code_imports = "from sklearn.tree import DecisionTreeClassifier"
        
    elif model_id == "random-forest":
        n_estimators = int(params.get("n_estimators", 50))
        max_depth = params.get("max_depth", None)
        if max_depth is not None and max_depth != "None" and max_depth != "":
            max_depth = int(max_depth)
        else:
            max_depth = None
        model = RandomForestClassifier(n_estimators=n_estimators, max_depth=max_depth, random_state=42)
        code_instantiate = f"model = RandomForestClassifier(n_estimators={n_estimators}, max_depth={max_depth}, random_state=42)"
        code_imports = "from sklearn.ensemble import RandomForestClassifier"
        
    elif model_id == "support-vector-machine":
        C = float(params.get("C", 1.0))
        kernel = params.get("kernel", "rbf")
        gamma = params.get("gamma", "scale")
        model = SVC(C=C, kernel=kernel, gamma=gamma, random_state=42)
        code_instantiate = f"model = SVC(C={C}, kernel='{kernel}', gamma='{gamma}', random_state=42)"
        code_imports = "from sklearn.svm import SVC"
        
    elif model_id == "k-nearest-neighbors":
        n_neighbors = int(params.get("n_neighbors", 5))
        weights = params.get("weights", "uniform")
        metric = params.get("metric", "minkowski")
        model = KNeighborsClassifier(n_neighbors=n_neighbors, weights=weights, metric=metric)
        code_instantiate = f"model = KNeighborsClassifier(n_neighbors={n_neighbors}, weights='{weights}', metric='{metric}')"
        code_imports = "from sklearn.neighbors import KNeighborsClassifier"
        
    elif model_id == "naive-bayes":
        var_smoothing = float(params.get("var_smoothing", 1e-9))
        model = GaussianNB(var_smoothing=var_smoothing)
        code_instantiate = f"model = GaussianNB(var_smoothing={var_smoothing})"
        code_imports = "from sklearn.naive_bayes import GaussianNB"
        
    elif model_id == "neural-networks":
        hidden_layers_str = params.get("hidden_layer_sizes", "16,16")
        hidden_layer_sizes = tuple(int(x.strip()) for x in hidden_layers_str.split(",") if x.strip())
        activation = params.get("activation", "relu")
        learning_rate_init = float(params.get("learning_rate_init", 0.01))
        max_iter = int(params.get("max_iter", 200))
        model = MLPClassifier(hidden_layer_sizes=hidden_layer_sizes, activation=activation, learning_rate_init=learning_rate_init, max_iter=max_iter, random_state=42)
        code_instantiate = f"model = MLPClassifier(hidden_layer_sizes={hidden_layer_sizes}, activation='{activation}', learning_rate_init={learning_rate_init}, max_iter={max_iter}, random_state=42)"
        code_imports = "from sklearn.neural_network import MLPClassifier"
        
    else:
        raise ValueError(f"Unknown model_id: {model_id}")
        
    # Fit model
    model.fit(X, y)
    y_pred = model.predict(X)
    
    # Calculate metrics
    acc = float(accuracy_score(y, y_pred))
    p = float(precision_score(y, y_pred, zero_division=0))
    r = float(recall_score(y, y_pred, zero_division=0))
    f1 = float(f1_score(y, y_pred, zero_division=0))
    
    # Generate decision boundary meshgrid
    # Determine bounds
    x_min, x_max = float(X[:, 0].min() - 0.5), float(X[:, 0].max() + 0.5)
    y_min, y_max = float(X[:, 1].min() - 0.5), float(X[:, 1].max() + 0.5)
    
    # Create grid (25x25 is high-enough resolution for dynamic visual but low enough to transfer quickly)
    grid_size = 25
    xx, yy = np.meshgrid(np.linspace(x_min, x_max, grid_size), np.linspace(y_min, y_max, grid_size))
    grid_points = np.c_[xx.ravel(), yy.ravel()]
    
    # Predict probabilities or classes on the grid
    Z = model.predict(grid_points)
    
    points = [{"x": float(pt[0]), "y": float(pt[1]), "label": int(lbl)} for pt, lbl in zip(X, y)]
    boundary = [{"x": float(gp[0]), "y": float(gp[1]), "label": int(lbl)} for gp, lbl in zip(grid_points, Z)]
    
    metrics = {
        "Accuracy": round(acc, 4),
        "Precision": round(p, 4),
        "Recall": round(r, 4),
        "F1-Score": round(f1, 4)
    }
    
    # Special details for specific models
    if model_id == "support-vector-machine":
        metrics["Support Vectors count"] = len(model.support_)
    elif model_id == "decision-tree":
        metrics["Tree Depth"] = int(model.get_depth())
        metrics["Leaves Count"] = int(model.get_n_leaves())
        
    code = f"""import numpy as np
from sklearn.datasets import make_moons
{code_imports}
from sklearn.metrics import accuracy_score, classification_report

# 1. 產生月牙形分類資料
X, y = make_moons(n_samples={n_samples}, noise={noise}, random_state=42)

# 2. 初始化並訓練模型
{code_instantiate}
model.fit(X, y)

# 3. 預測與評估
y_pred = model.predict(X)
print("準確率 (Accuracy):", accuracy_score(y, y_pred))
print("\\n分類報告:\\n", classification_report(y, y_pred))
"""
    
    res = {
        "points": points,
        "boundary": boundary,
        "metrics": metrics,
        "code": code
    }
    
    if model_id == "neural-networks" and hasattr(model, "loss_curve_"):
        res["loss_curve"] = [float(l) for l in model.loss_curve_]
        
    return res


def run_kmeans(params):
    n_clusters = int(params.get("n_clusters", 3))
    init = params.get("init", "k-means++")
    n_samples = int(params.get("n_samples", 120))
    
    # Generate blobs for clustering
    X, y_true = make_blobs(n_samples=n_samples, centers=3, cluster_std=0.7, random_state=42)
    
    # Fit KMeans
    model = KMeans(n_clusters=n_clusters, init=init, random_state=42, n_init="auto")
    y_pred = model.fit_predict(X)
    
    # Metrics
    inertia = float(model.inertia_)
    try:
        sil = float(silhouette_score(X, y_pred)) if n_clusters > 1 else 0.0
    except:
        sil = 0.0
        
    points = [{"x": float(pt[0]), "y": float(pt[1]), "label": int(lbl)} for pt, lbl in zip(X, y_pred)]
    centroids = [{"x": float(c[0]), "y": float(c[1]), "label": idx} for idx, c in enumerate(model.cluster_centers_)]
    
    # We can also predict bounds to show clusters background regions
    x_min, x_max = float(X[:, 0].min() - 0.5), float(X[:, 0].max() + 0.5)
    y_min, y_max = float(X[:, 1].min() - 0.5), float(X[:, 1].max() + 0.5)
    xx, yy = np.meshgrid(np.linspace(x_min, x_max, 25), np.linspace(y_min, y_max, 25))
    grid_points = np.c_[xx.ravel(), yy.ravel()]
    Z = model.predict(grid_points)
    boundary = [{"x": float(gp[0]), "y": float(gp[1]), "label": int(lbl)} for gp, lbl in zip(grid_points, Z)]
    
    code = f"""import numpy as np
from sklearn.datasets import make_blobs
from sklearn.cluster import KMeans
from sklearn.metrics import silhouette_score

# 1. 產生聚類資料
X, _ = make_blobs(n_samples={n_samples}, centers=3, cluster_std=0.7, random_state=42)

# 2. 初始化並訓練 K-Means
model = KMeans(n_clusters={n_clusters}, init='{init}', random_state=42, n_init='auto')
y_pred = model.fit_predict(X)

# 3. 評估
print("群內平方和 (Inertia):", model.inertia_)
print("輪廓係數 (Silhouette Score):", silhouette_score(X, y_pred))
print("聚類中心點 (Centroids):\\n", model.cluster_centers_)
"""
    
    return {
        "points": points,
        "centroids": centroids,
        "boundary": boundary,
        "metrics": {
            "Inertia (Within-cluster SS)": round(inertia, 2),
            "Silhouette Score": round(sil, 4)
        },
        "code": code
    }

def run_pca(params):
    n_components = int(params.get("n_components", 2))
    n_samples = int(params.get("n_samples", 100))
    
    # Generate 3D blobs to demonstrate PCA projection
    X, y = make_blobs(n_samples=n_samples, n_features=3, centers=3, cluster_std=0.9, random_state=42)
    
    # Fit PCA
    model = PCA(n_components=n_components)
    X_proj = model.fit_transform(X)
    
    # Explained Variance
    explained_variance = [float(x) for x in model.explained_variance_ratio_]
    total_var = sum(explained_variance)
    
    # Format points for frontend visualization
    # Original 3D coordinates and corresponding projected 2D coordinates
    points = [
        {
            "x3d": float(X[i, 0]),
            "y3d": float(X[i, 1]),
            "z3d": float(X[i, 2]),
            "x": float(X_proj[i, 0]), # PC1
            "y": float(X_proj[i, 1]) if n_components > 1 else 0.0, # PC2
            "label": int(y[i])
        }
        for i in range(len(X))
    ]
    
    # Principal Component vectors (in the original space)
    components = model.components_.tolist()
    
    metrics = {
        "PC1 Explained Variance": f"{round(explained_variance[0]*100, 2)}%"
    }
    if n_components > 1:
        metrics["PC2 Explained Variance"] = f"{round(explained_variance[1]*100, 2)}%"
    metrics["Total Explained Variance Ratio"] = f"{round(total_var*100, 2)}%"
    
    code = f"""import numpy as np
from sklearn.datasets import make_blobs
from sklearn.decomposition import PCA

# 1. 產生三維合成資料 (3特徵)
X, y = make_blobs(n_samples={n_samples}, n_features=3, centers=3, cluster_std=0.9, random_state=42)

# 2. 初始化並訓練 PCA 降維模型
model = PCA(n_components={n_components})
X_proj = model.fit_transform(X)

# 3. 評估
print("各主成分解釋方差比例 (Explained Variance Ratio):", model.explained_variance_ratio_)
print("累計解釋方差比例 (Total Variance Ratio):", sum(model.explained_variance_ratio_))
print("主成分載荷向量 (Principal Components):\\n", model.components_)
"""
    
    return {
        "points": points,
        "components": components,
        "metrics": metrics,
        "code": code
    }

def run_playground(model_id, params):
    if model_id == "linear-regression":
        return run_linear_regression(params)
    elif model_id == "k-means-clustering":
        return run_kmeans(params)
    elif model_id == "principal-component-analysis":
        return run_pca(params)
    else:
        return run_classification_model(model_id, params)
