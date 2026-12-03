import os

import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models

BASE_DIR = "Fruits Classification"
TRAIN_DIR = os.path.join(BASE_DIR, "train")
VALID_DIR = os.path.join(BASE_DIR, "valid")
TEST_DIR = os.path.join(BASE_DIR, "test")

CLASS_NAMES = ["Apple", "Banana", "Grape", "Mango", "Strawberry"]
IMG_SIZE = (128, 128)
BATCH_SIZE = 32
EPOCHS = 10
AUTOTUNE = tf.data.AUTOTUNE


def load_datasets():
    train_ds = tf.keras.utils.image_dataset_from_directory(
        TRAIN_DIR,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        seed=42,
    )
    class_names = train_ds.class_names
    if class_names != CLASS_NAMES:
        raise ValueError(
            f"Expected class folders {CLASS_NAMES}, found {class_names} in {TRAIN_DIR}"
        )

    val_ds = tf.keras.utils.image_dataset_from_directory(
        VALID_DIR,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        shuffle=False,
    )
    test_ds = tf.keras.utils.image_dataset_from_directory(
        TEST_DIR,
        image_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        shuffle=False,
    )
    if val_ds.class_names != class_names or test_ds.class_names != class_names:
        raise ValueError("Train, validation, and test folders must have matching classes.")

    def preprocess(images, labels):
        return tf.keras.applications.resnet50.preprocess_input(images), labels

    train_ds = train_ds.map(preprocess, num_parallel_calls=AUTOTUNE)
    val_ds = val_ds.map(preprocess, num_parallel_calls=AUTOTUNE)
    test_ds = test_ds.map(preprocess, num_parallel_calls=AUTOTUNE)
    return (
        train_ds.prefetch(AUTOTUNE),
        val_ds.prefetch(AUTOTUNE),
        test_ds.prefetch(AUTOTUNE),
    )


def build_model():
    backbone = tf.keras.applications.ResNet50(
        include_top=False,
        weights="imagenet",
        input_shape=(128, 128, 3),
    )
    backbone.trainable = False

    inputs = layers.Input(shape=(128, 128, 3))
    features = backbone(inputs, training=False)
    features = layers.GlobalAveragePooling2D()(features)
    features = layers.Dense(128, activation="relu")(features)
    features = layers.Dropout(0.3)(features)
    outputs = layers.Dense(5, activation="softmax")(features)
    model = models.Model(inputs, outputs, name="resnet50_fruit_classifier")
    model.compile(
        optimizer=tf.keras.optimizers.Adam(learning_rate=1e-3),
        loss="sparse_categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def train_resnet_fruit_model():
    train_ds, val_ds, test_ds = load_datasets()
    model = build_model()
    model.summary()

    history = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS)
    test_loss, test_accuracy = model.evaluate(test_ds, verbose=0)

    model.save("resnet_fruit_model.h5")
    np.save("class_names.npy", np.array(CLASS_NAMES))
    np.save("resnet_fruit_history.npy", history.history)
    print(
        f"ResNet50 test accuracy: {test_accuracy * 100:.2f}% | "
        f"test loss: {test_loss:.4f}"
    )
    print("Saved resnet_fruit_model.h5")


if __name__ == "__main__":
    train_resnet_fruit_model()
