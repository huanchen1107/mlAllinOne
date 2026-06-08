import os
import json
import re

def parse_and_structure():
    scratch_dir = r"C:\Users\admin\.gemini\antigravity-ide\brain\55cc681d-0175-4266-ba42-41e99ac60862\scratch"
    json_path = os.path.join(scratch_dir, "parsed_ml_content.json")
    
    if not os.path.exists(json_path):
        raise FileNotFoundError(f"Source file not found at {json_path}")
        
    with open(json_path, 'r', encoding='utf-8') as f:
        data = json.load(f)
        
    elements = data.get('elements', [])
    
    # We will identify the algorithms.
    # An algorithm starts with 'h2'.
    # It contains an 'image', and then 18 paragraphs ('p').
    
    algorithms = []
    current_algo = None
    p_count = 0
    
    section_keys = [
        "introduction",
        "theoretical_assumption",
        "mathematical_formula",
        "training_process",
        "data_preprocessing",
        "typical_case",
        "advantages",
        "disadvantages",
        "evaluation_metrics",
        "parameter_tuning",
        "algorithm_comparison",
        "big_data_context",
        "application_scenarios",
        "programming_implementation",
        "future_development",
        "robustness_improvement",
        "common_errors",
        "visualization"
    ]
    
    # Regex to clean boilerplate:
    # " 透過深入研究和實踐，你將更熟練掌握此演算法，在實務專案中發揮其價值。"
    # "透過深入研究和實踐，你將更熟練掌握此演算法，在實務專案中發揮其價值。"
    boilerplate_pattern = re.compile(r"\s*透過深入研究和實踐[，,]你將更熟練掌握此演算法[，,]在實務專案中發揮其價值[。.]\s*")

    # Mapping of Chinese H2 titles to key info
    algo_meta = {
        "線性回歸（Linear Regression）": {
            "id": "linear-regression",
            "name_zh": "線性回歸",
            "name_en": "Linear Regression"
        },
        "邏輯回歸（Logistic Regression）": {
            "id": "logistic-regression",
            "name_zh": "邏輯回歸",
            "name_en": "Logistic Regression"
        },
        "決策樹（Decision Tree）": {
            "id": "decision-tree",
            "name_zh": "決策樹",
            "name_en": "Decision Tree"
        },
        "隨機森林（Random Forest）": {
            "id": "random-forest",
            "name_zh": "隨機森林",
            "name_en": "Random Forest"
        },
        "支持向量機（Support Vector Machine）": {
            "id": "support-vector-machine",
            "name_zh": "支持向量機",
            "name_en": "Support Vector Machine"
        },
        "K 最近鄰（K-Nearest Neighbors）": {
            "id": "k-nearest-neighbors",
            "name_zh": "K 最近鄰",
            "name_en": "K-Nearest Neighbors"
        },
        "朴素貝葉斯（Naive Bayes）": {
            "id": "naive-bayes",
            "name_zh": "朴素貝葉斯",
            "name_en": "Naive Bayes"
        },
        "K 均值聚類（K-Means Clustering）": {
            "id": "k-means-clustering",
            "name_zh": "K 均值聚類",
            "name_en": "K-Means Clustering"
        },
        "主成分分析（Principal Component Analysis）": {
            "id": "principal-component-analysis",
            "name_zh": "主成分分析",
            "name_en": "Principal Component Analysis"
        },
        "神經網絡（Neural Networks）": {
            "id": "neural-networks",
            "name_zh": "神經網絡",
            "name_en": "Neural Networks"
        }
    }
    
    intro_paragraphs = []
    
    for el in elements:
        el_type = el.get('type')
        content = el.get('content', '').strip()
        
        if el_type == 'h1':
            continue
        
        if el_type == 'h2':
            # Start of a new algorithm
            if content in algo_meta:
                meta = algo_meta[content]
                current_algo = {
                    "id": meta["id"],
                    "name_zh": meta["name_zh"],
                    "name_en": meta["name_en"],
                    "title": content,
                    "image": "",
                    "sections": {}
                }
                algorithms.append(current_algo)
                p_count = 0
            else:
                current_algo = None
                
        elif el_type == 'image':
            if current_algo is not None and not current_algo["image"]:
                current_algo["image"] = content
                
        elif el_type == 'p':
            if current_algo is None:
                # This is homepage or general introduction content
                cleaned = boilerplate_pattern.sub("", content).strip()
                if cleaned:
                    intro_paragraphs.append(cleaned)
            else:
                # This belongs to current algorithm
                cleaned = boilerplate_pattern.sub("", content).strip()
                if p_count < len(section_keys):
                    sec_key = section_keys[p_count]
                    current_algo["sections"][sec_key] = cleaned
                    p_count += 1
                else:
                    # In case there are more than 18 paragraphs (unexpected)
                    extra_key = f"extra_{p_count}"
                    current_algo["sections"][extra_key] = cleaned
                    p_count += 1
                    
    # Let's save the structured content to a local json
    out_dir = os.path.dirname(os.path.abspath(__file__))
    output_path = os.path.join(out_dir, "structured_content.json")
    
    output_data = {
        "intro": intro_paragraphs,
        "algorithms": algorithms
    }
    
    with open(output_path, 'w', encoding='utf-8') as f:
        json.dump(output_data, f, ensure_ascii=False, indent=2)
        
    print(f"Successfully structured {len(algorithms)} algorithms.")
    print(f"Saved to {output_path}")

if __name__ == "__main__":
    parse_and_structure()
