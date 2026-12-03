import os
import random
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt
from PIL import Image
import streamlit as st
import tensorflow as tf

from and_perceptron import run_and_perceptron
from or_perceptron import run_or_perceptron
from xor_mlp import run_xor_mlp

st.set_page_config(page_title="Fruit Variety Recognization", page_icon="🍎", layout="wide")

# Top Header Banner
st.markdown("""
    <div style="background: linear-gradient(90deg, #064e3b, #0f766e); padding: 18px 24px; border-radius: 12px; margin-bottom: 20px;">
        <h1 style="color: white; margin: 0; font-size: 28px;">🍎 Fruit Variety Recognization</h1>
        <p style="color: #d1fae5; margin: 4px 0 0 0; font-size: 14px;">
            Deep Learning Project Dashboard • Perceptron (AND / OR) • MLP (XOR) • Dataset EDA • CNN Classifier
        </p>
    </div>
""", unsafe_allow_html=True)

BASE_DIR = "Fruits Classification"
CLASSES = ["Apple", "Banana", "Grape", "Mango", "Strawberry"]

# Left Navigation Sidebar
st.sidebar.title("📂 Navigation")
page = st.sidebar.radio(
    "Select Module",
    [
        "🏠 Home",
        "⚡ Perceptron: and_perceptron.py",
        "⚡ Perceptron: or_perceptron.py",
        "🧠 MLP: xor_mlp.py",
        "📁 Dataset: Load Dataset",
        "📊 Dataset: EDA",
        "🔬 Models: CNN (cnn_fruit_model.py)"
    ]
)

# ==========================================
# 1. HOME PAGE
# ==========================================
if page == "🏠 Home":
    st.subheader("Project Overview — All Modules")
    col1, col2, col3, col4 = st.columns(4)
    col1.metric("Dataset Size", "10,000 Images", "5 Fruit Classes")
    col2.metric("Perceptron Gates", "AND & OR", "Linearly Separable")
    col3.metric("MLP Gate", "XOR Gate", "Hidden Layer (tanh)")
    col4.metric("Classifier", "3-Block CNN", "64×64 RGB")

    st.markdown("---")
    c1, c2 = st.columns(2)
    with c1:
        st.info("**⚡ Perceptron (`and_perceptron.py` & `or_perceptron.py`)**\n\nSingle-neuron models with Sigmoid activation solving linearly separable boolean logic gates.")
        st.success("**📁 Dataset (`Load Dataset` & `EDA`)**\n\nLoads `Fruits Classification` (`train`, `valid`, `test`) across Apple, Banana, Grape, Mango, and Strawberry.")
    with c2:
        st.warning("**🧠 MLP (`xor_mlp.py`)**\n\nMulti-Layer Perceptron (`2 → 4 → 1`) overcoming linear separability limits to solve the XOR gate.")
        st.error("**🔬 Models (`cnn_fruit_model.py`)**\n\nConvolutional Neural Network trained on fruit images with live image upload & prediction testing.")

# ==========================================
# 2. AND PERCEPTRON
# ==========================================
elif page == "⚡ Perceptron: and_perceptron.py":
    st.subheader("⚡ Simple AND Perceptron (`and_perceptron.py`)")
    X, y, probs, preds, w, b = run_and_perceptron()

    col1, col2 = st.columns([1.1, 1])
    with col1:
        st.markdown("#### Truth Table & Model Predictions")
        df = pd.DataFrame({
            "Input X1": X[:, 0].astype(int),
            "Input X2": X[:, 1].astype(int),
            "Actual (AND)": y,
            "Probability": np.round(probs, 4),
            "Predicted": preds
        })
        st.dataframe(df, use_container_width=True)
        st.code(f"Learned Weights: w1={w[0]:.3f}, w2={w[1]:.3f} | Bias: b={b:.3f}")

    with col2:
        st.markdown("#### Linear Decision Boundary")
        fig, ax = plt.subplots(figsize=(5, 4))
        for i in range(len(X)):
            color = "green" if y[i] == 1 else "red"
            marker = "o" if y[i] == 1 else "x"
            ax.scatter(X[i, 0], X[i, 1], c=color, s=120, marker=marker, label=f"Class {y[i]}" if i in [0, 3] else "")
        x_vals = np.linspace(-0.2, 1.2, 100)
        y_vals = -(w[0] * x_vals + b) / (w[1] + 1e-6)
        ax.plot(x_vals, y_vals, "--b", label="Decision Boundary")
        ax.set_xlim(-0.2, 1.2)
        ax.set_ylim(-0.2, 1.2)
        ax.set_xlabel("X1")
        ax.set_ylabel("X2")
        ax.set_title("AND Gate Decision Boundary")
        ax.grid(True, alpha=0.3)
        st.pyplot(fig)

# ==========================================
# 3. OR PERCEPTRON
# ==========================================
elif page == "⚡ Perceptron: or_perceptron.py":
    st.subheader("⚡ Simple OR Perceptron (`or_perceptron.py`)")
    X, y, probs, preds, w, b = run_or_perceptron()

    col1, col2 = st.columns([1.1, 1])
    with col1:
        st.markdown("#### Truth Table & Model Predictions")
        df = pd.DataFrame({
            "Input X1": X[:, 0].astype(int),
            "Input X2": X[:, 1].astype(int),
            "Actual (OR)": y,
            "Probability": np.round(probs, 4),
            "Predicted": preds
        })
        st.dataframe(df, use_container_width=True)
        st.code(f"Learned Weights: w1={w[0]:.3f}, w2={w[1]:.3f} | Bias: b={b:.3f}")

    with col2:
        st.markdown("#### Linear Decision Boundary")
        fig, ax = plt.subplots(figsize=(5, 4))
        for i in range(len(X)):
            color = "green" if y[i] == 1 else "red"
            marker = "o" if y[i] == 1 else "x"
            ax.scatter(X[i, 0], X[i, 1], c=color, s=120, marker=marker)
        x_vals = np.linspace(-0.2, 1.2, 100)
        y_vals = -(w[0] * x_vals + b) / (w[1] + 1e-6)
        ax.plot(x_vals, y_vals, "--b", label="Decision Boundary")
        ax.set_xlim(-0.2, 1.2)
        ax.set_ylim(-0.2, 1.2)
        ax.set_xlabel("X1")
        ax.set_ylabel("X2")
        ax.set_title("OR Gate Decision Boundary")
        ax.grid(True, alpha=0.3)
        st.pyplot(fig)

# ==========================================
# 4. MLP XOR GATE
# ==========================================
elif page == "🧠 MLP: xor_mlp.py":
    st.subheader("🧠 Multi-Layer Perceptron — XOR Gate (`xor_mlp.py`)")
    model, X, y, probs, preds = run_xor_mlp()

    col1, col2 = st.columns([1.1, 1])
    with col1:
        st.markdown("#### XOR Truth Table & MLP Output")
        df = pd.DataFrame({
            "Input X1": X[:, 0].astype(int),
            "Input X2": X[:, 1].astype(int),
            "Actual (XOR)": y,
            "Probability": np.round(probs, 4),
            "Predicted": preds
        })
        st.dataframe(df, use_container_width=True)

        st.markdown("#### Interactive XOR Tester")
        c_a, c_b = st.columns(2)
        in1 = c_a.selectbox("Select X1", [0, 1])
        in2 = c_b.selectbox("Select X2", [0, 1])
        test_prob = float(model.predict(np.array([[in1, in2]], dtype=np.float32), verbose=0)[0][0])
        st.success(f"Input [{in1}, {in2}] → Output: **{int(test_prob > 0.5)}** (Confidence: {test_prob:.4f})")

    with col2:
        st.markdown("#### Non-Linear Decision Regions")
        xx, yy = np.meshgrid(np.linspace(-0.2, 1.2, 100), np.linspace(-0.2, 1.2, 100))
        grid = np.c_[xx.ravel(), yy.ravel()]
        zz = model.predict(grid, verbose=0).reshape(xx.shape)

        fig, ax = plt.subplots(figsize=(5, 4))
        ax.contourf(xx, yy, zz, levels=[0, 0.5, 1], colors=["#fecaca", "#bbf7d0"], alpha=0.7)
        for i in range(len(X)):
            ax.scatter(X[i, 0], X[i, 1], c="green" if y[i] == 1 else "red", s=120, edgecolors="black")
        ax.set_title("MLP Non-Linear XOR Boundary")
        ax.set_xlabel("X1")
        ax.set_ylabel("X2")
        st.pyplot(fig)

# ==========================================
# 5. DATASET: LOAD DATASET
# ==========================================
elif page == "📁 Dataset: Load Dataset":
    st.subheader("📁 Load Dataset (`Fruits Classification`)")
    if not os.path.exists(BASE_DIR):
        st.error(f"Folder `{BASE_DIR}` not found! Extract `archive.zip` into the project directory.")
    else:
        rows = []
        for split in ["train", "valid", "test"]:
            split_path = os.path.join(BASE_DIR, split)
            if os.path.exists(split_path):
                for cls in sorted(os.listdir(split_path)):
                    cls_path = os.path.join(split_path, cls)
                    if os.path.isdir(cls_path):
                        count = len([f for f in os.listdir(cls_path) if f.lower().endswith(('.jpg', '.jpeg', '.png'))])
                        rows.append({"Split": split.upper(), "Class": cls, "Image Count": count})
        df_counts = pd.DataFrame(rows)
        pivot_df = df_counts.pivot(index="Class", columns="Split", values="Image Count").fillna(0).astype(int)
        pivot_df["Total"] = pivot_df.sum(axis=1)
        st.dataframe(pivot_df, use_container_width=True)

        st.markdown("#### Sample Images Across Classes")
        cols = st.columns(5)
        train_dir = os.path.join(BASE_DIR, "train")
        for idx, cls in enumerate(sorted(os.listdir(train_dir))[:5]):
            cls_dir = os.path.join(train_dir, cls)
            imgs = os.listdir(cls_dir)
            if imgs:
                sample_img = Image.open(os.path.join(cls_dir, random.choice(imgs)))
                cols[idx].image(sample_img, caption=cls, use_container_width=True)

# ==========================================
# 6. DATASET: EDA
# ==========================================
elif page == "📊 Dataset: EDA":
    st.subheader("📊 Exploratory Data Analysis (EDA)")
    if not os.path.exists(BASE_DIR):
        st.error(f"Folder `{BASE_DIR}` not found!")
    else:
        rows = []
        for split in ["train", "valid", "test"]:
            split_path = os.path.join(BASE_DIR, split)
            if os.path.exists(split_path):
                for cls in sorted(os.listdir(split_path)):
                    cls_path = os.path.join(split_path, cls)
                    if os.path.isdir(cls_path):
                        count = len(os.listdir(cls_path))
                        rows.append({"Split": split, "Class": cls, "Count": count})
        df_eda = pd.DataFrame(rows)

        c1, c2 = st.columns(2)
        with c1:
            st.markdown("#### Class Distribution by Split")
            fig, ax = plt.subplots(figsize=(6, 4))
            pivot = df_eda.pivot(index="Class", columns="Split", values="Count")
            pivot.plot(kind="bar", ax=ax, color=["#10b981", "#f59e0b", "#3b82f6"])
            ax.set_ylabel("Number of Images")
            ax.set_title("Train / Valid / Test Class Balance")
            plt.xticks(rotation=0)
            st.pyplot(fig)

        with c2:
            st.markdown("#### Split Ratio Breakdown")
            split_totals = df_eda.groupby("Split")["Count"].sum()
            fig2, ax2 = plt.subplots(figsize=(5, 4))
            ax2.pie(split_totals, labels=split_totals.index.str.upper(), autopct="%1.1f%%",
                    colors=["#10b981", "#3b82f6", "#f59e0b"], startangle=90)
            ax2.set_title("Dataset Split Proportions")
            st.pyplot(fig2)

# ==========================================
# 7. MODELS: CNN
# ==========================================
elif page == "🔬 Models: CNN (cnn_fruit_model.py)":
    st.subheader("🔬 Convolutional Neural Network (`cnn_fruit_model.py`)")

    if not os.path.exists("cnn_fruit_model.h5"):
        st.warning("`cnn_fruit_model.h5` not found yet. Run `python cnn_fruit_model.py` in your VS Code terminal first!")
    else:
        model = tf.keras.models.load_model("cnn_fruit_model.h5")
        class_names = list(np.load("class_names.npy")) if os.path.exists("class_names.npy") else CLASSES

        if os.path.exists("cnn_history.npy"):
            hist = np.load("cnn_history.npy", allow_pickle=True).item()
            c1, c2 = st.columns(2)
            with c1:
                fig, ax = plt.subplots(figsize=(5, 3.5))
                ax.plot(hist["accuracy"], label="Train Accuracy")
                ax.plot(hist["val_accuracy"], label="Val Accuracy")
                ax.set_title("CNN Training vs Validation Accuracy")
                ax.set_xlabel("Epoch")
                ax.legend()
                st.pyplot(fig)
            with c2:
                fig2, ax2 = plt.subplots(figsize=(5, 3.5))
                ax2.plot(hist["loss"], label="Train Loss")
                ax2.plot(hist["val_loss"], label="Val Loss")
                ax2.set_title("CNN Training vs Validation Loss")
                ax2.set_xlabel("Epoch")
                ax2.legend()
                st.pyplot(fig2)

        st.markdown("---")
        st.markdown("#### Test CNN on a Fruit Image")
        uploaded = st.file_uploader("Upload a fruit image (Apple, Banana, Grape, Mango, Strawberry)", type=["jpg", "jpeg", "png"])
        if uploaded is not None:
            img = Image.open(uploaded).convert("RGB")
            col_img, col_res = st.columns([1, 1.5])
            col_img.image(img, caption="Uploaded Fruit", width=220)

            img_resized = img.resize((64, 64))
            arr = np.expand_dims(np.array(img_resized, dtype=np.float32), axis=0)
            preds = model.predict(arr, verbose=0)[0]
            pred_idx = int(np.argmax(preds))

            with col_res:
                st.success(f"Predicted Variety: **{class_names[pred_idx]}** ({preds[pred_idx]*100:.2f}% confidence)")
                prob_df = pd.DataFrame({"Fruit Class": class_names, "Confidence (%)": np.round(preds * 100, 2)})
                st.bar_chart(prob_df.set_index("Fruit Class"))