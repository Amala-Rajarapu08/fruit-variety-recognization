import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models

def run_xor_mlp():
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)
    y = np.array([0, 1, 1, 0], dtype=np.float32)

    model = models.Sequential([
        layers.Dense(4, input_shape=(2,), activation='tanh'),
        layers.Dense(1, activation='sigmoid')
    ])
    model.compile(optimizer=tf.keras.optimizers.Adam(learning_rate=0.05),
                  loss='binary_crossentropy', metrics=['accuracy'])
    model.fit(X, y, epochs=1000, verbose=0)

    probs = model.predict(X, verbose=0).flatten()
    preds = (probs > 0.5).astype(int)
    return model, X, y.astype(int), probs, preds

if __name__ == "__main__":
    _, X, y, probs, preds = run_xor_mlp()
    print("--- MLP XOR Gate ---")
    for inp, act, prb, prd in zip(X, y, probs, preds):
        print(f"Input: {inp.astype(int)} | Actual: {act} | Prob: {prb:.4f} | Pred: {prd}")