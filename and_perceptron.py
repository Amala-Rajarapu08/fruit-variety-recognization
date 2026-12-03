import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models

def run_and_perceptron():
    X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=np.float32)
    y = np.array([0, 0, 0, 1], dtype=np.float32)

    model = models.Sequential([
        layers.Dense(1, input_shape=(2,), activation='sigmoid')
    ])
    model.compile(optimizer=tf.keras.optimizers.SGD(learning_rate=0.5),
                  loss='binary_crossentropy', metrics=['accuracy'])
    model.fit(X, y, epochs=500, verbose=0)

    probs = model.predict(X, verbose=0).flatten()
    preds = (probs > 0.5).astype(int)
    weights, bias = model.layers[0].get_weights()
    return X, y.astype(int), probs, preds, weights.flatten(), bias[0]

if __name__ == "__main__":
    X, y, probs, preds, w, b = run_and_perceptron()
    print("--- Simple AND Perceptron ---")
    for inp, act, prb, prd in zip(X, y, probs, preds):
        print(f"Input: {inp.astype(int)} | Actual: {act} | Prob: {prb:.4f} | Pred: {prd}")