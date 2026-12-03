# Fruit Variety Dashboard

A React dashboard built with Vite, Tailwind CSS, and Lucide icons for the fruit-classification learning project.

## Run locally

From the workspace root:

```powershell
cd .\dashboard-ui
npm install
npm run dev
```

Open the local URL printed by Vite. To create a production build, run `npm run build` from `dashboard-ui`.

## Dashboard notes

- The Python Source Code tabs load the workspace's actual perceptron, MLP, CNN, ResNet50, EfficientNetB0, and ConvNeXtTiny scripts. Dataset and EDA tabs display their corresponding sections from the root `app.py`.
- Interactive results are frontend demos; they do not execute TensorFlow or read the dataset. The XOR input tester is interactive, and the fruit confidence scores are illustrative.
- The expected dataset layout is `Fruits Classification/train`, `valid`, and `test`.
- Train a transfer-learning model from the workspace root with `python resnet_fruit_model.py`, `python efficientnet_fruit_model.py`, or `python convnext_fruit_model.py`. Each script uses ImageNet weights and saves its `.h5` model in the current directory. The first run may download pretrained weights.
