from ultralytics import YOLO
import os
import shutil

MODEL_PATH = "/Users/macbook-pro/Desktop/glitch-site/best.pt"

model = YOLO(MODEL_PATH)

INPUT_DIR = "to_check"
OUTPUT_DIR = "static/glitches"

os.makedirs(INPUT_DIR, exist_ok=True)

print("🔍 Ищу глитчи в папке to_check/")

for file in os.listdir(INPUT_DIR):
    if file.endswith(('.png','.jpg','.jpeg')):
        results = model(f"{INPUT_DIR}/{file}")
        for result in results:
            if result.boxes and len(result.boxes) > 0:
                new_name = f"found_{file}"
                shutil.copy(f"{INPUT_DIR}/{file}", f"{OUTPUT_DIR}/{new_name}")
                print(f"✅ НАЙДЕН ГЛИТЧ: {file}")
            else:
                print(f"❌ Не глитч: {file}")
