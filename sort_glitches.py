import os
from ultralytics import YOLO

model = YOLO("best.pt")
INPUT_DIR = "static/glitches"

results = []

for file in os.listdir(INPUT_DIR):
    if file.endswith(('.png','.jpg')):
        result = model(f"{INPUT_DIR}/{file}")
        for r in result:
            if r.boxes and len(r.boxes) > 0:
                conf = r.boxes.conf[0].item()
                results.append((file, conf))
                print(f"{file}: {conf:.3f}")
            else:
                print(f"{file}: NO GLITCH")

# Сортируем по убыванию уверенности
results.sort(key=lambda x: x[1], reverse=True)

# Выводим топ-10
print("\n🏆 ТОП-10 ГЛИТЧЕЙ:")
for file, conf in results[:10]:
    print(f"{file} (уверенность: {conf:.3f})")
