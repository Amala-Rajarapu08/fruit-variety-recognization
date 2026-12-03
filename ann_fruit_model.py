import os

import numpy as np
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.preprocessing.image import ImageDataGenerator

BASE_DIR = "Fruits Classification"
TRAIN_DIR = os.path.join(BASE_DIR, "train")
VALID_DIR = os.path.join(BASE_DIR, "valid")
TEST_DIR = os.path.join(BASE_DIR, "test")

CLASS_NAMES = ["Apple", "Banana", "Grape", "Mango", "Strawberry"]
IMG_SIZE = (128, 128)
BATCH_SIZE = 32
EPOCHS = 10


def load_datasets():
    train_datagen = ImageDataGenerator(rescale=1.0 / 255)
    eval_datagen = ImageDataGenerator(rescale=1.0 / 255)

    train_ds = train_datagen.flow_from_directory(
        TRAIN_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode="categorical",
        classes=CLASS_NAMES,
    )
    val_ds = eval_datagen.flow_from_directory(
        VALID_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode="categorical",
        classes=CLASS_NAMES,
        shuffle=False,
    )
    test_ds = eval_datagen.flow_from_directory(
        TEST_DIR,
        target_size=IMG_SIZE,
        batch_size=BATCH_SIZE,
        class_mode="categorical",
        classes=CLASS_NAMES,
        shuffle=False,
    )
    expected_class_indices = {name: index for index, name in enumerate(CLASS_NAMES)}
    if any(
        dataset.class_indices != expected_class_indices
        for dataset in (train_ds, val_ds, test_ds)
    ):
        raise ValueError("Train, validation, and test folders must have matching classes.")

    return train_ds, val_ds, test_ds


def build_model():
    model = models.Sequential(
        [
            layers.Input(shape=(128, 128, 3)),
            layers.Flatten(),
            layers.Dense(256, activation="relu"),
            layers.Dense(128, activation="relu"),
            layers.Dense(5, activation="softmax"),
        ],
        name="ann_fruit_classifier",
    )
    model.compile(
        optimizer="adam",
        loss="categorical_crossentropy",
        metrics=["accuracy"],
    )
    return model


def train_ann_fruit_model():
    train_ds, val_ds, test_ds = load_datasets()
    model = build_model()
    model.summary()

    history = model.fit(train_ds, validation_data=val_ds, epochs=EPOCHS)
    test_loss, test_accuracy = model.evaluate(test_ds, verbose=0)

    model.save("ann_fruit_model.keras")
    np.save("class_names.npy", np.array(CLASS_NAMES))
    np.save("ann_fruit_history.npy", history.history)
    print(
        f"ANN test accuracy: {test_accuracy * 100:.2f}% | "
        f"test loss: {test_loss:.4f}"
    )
    print("Saved ann_fruit_model.keras")


if __name__ == "__main__":
    train_ann_fruit_model()
