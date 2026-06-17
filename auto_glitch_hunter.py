import os
import time
import random
import shutil
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC
from ultralytics import YOLO
from PIL import Image

# ========== НАСТРОЙКИ ==========
OUTPUT_DIR = "static/glitches"
TO_CHECK_DIR = "to_check"
os.makedirs(TO_CHECK_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Загружаем YOLO
model = YOLO("best.pt")

# Настройки браузера (без GUI для скорости)
options = Options()
options.add_argument("--headless")  # убрать, если хочешь видеть процесс
options.add_argument("--window-size=1920,1080")

driver = webdriver.Chrome(options=options)

# ========== ФУНКЦИИ ==========
def random_coords():
    lat = random.uniform(-85, 85)
    lng = random.uniform(-180, 180)
    return lat, lng

def go_to_street_view(lat, lng):
    url = f"https://www.google.com/maps/@{lat},{lng},17z"
    driver.get(url)
    time.sleep(3)

    try:
        # Нажимаем на слои
        layers = driver.find_element(By.XPATH, "//button[@aria-label='Слои']")
        layers.click()
        time.sleep(1)

        # Включаем спутник
        sat = driver.find_element(By.XPATH, "//button[@aria-label='Спутник']")
        sat.click()
        time.sleep(2)

        # Нажимаем на человечка (street view)
        pegman = driver.find_element(By.ID, "pane")
        driver.execute_script("arguments[0].click();", pegman)
        time.sleep(5)

        return True
    except Exception as e:
        print(f"⚠️ Не удалось войти в Street View: {e}")
        return False

def save_screenshot(index):
    filename = f"auto_{index}.png"
    path = os.path.join(TO_CHECK_DIR, filename)
    driver.save_screenshot(path)
    return path

def check_with_yolo(image_path):
    results = model(image_path)
    for r in results:
        if r.boxes and len(r.boxes) > 0:
            return True
    return False

# ========== ГЛАВНЫЙ ЦИКЛ ==========
print("🔍 Автоматический охотник за глитчами запущен!")

found = 0
attempts = 0
max_attempts = 50

while found < 10 and attempts < max_attempts:
    attempts += 1
    lat, lng = random_coords()
    print(f"📍 Попытка {attempts}: {lat:.4f}, {lng:.4f}")

    if go_to_street_view(lat, lng):
        screenshot_path = save_screenshot(attempts)
        print(f"📸 Скриншот сохранён: {screenshot_path}")

        if check_with_yolo(screenshot_path):
            new_name = f"found_auto_{attempts}.png"
            shutil.copy(screenshot_path, os.path.join(OUTPUT_DIR, new_name))
            print(f"✅ НАЙДЕН ГЛИТЧ! Сохранён как {new_name}")
            found += 1
        else:
            print("❌ Глитч не найден")
    else:
        print("⚠️ Не удалось загрузить Street View")

    time.sleep(2)

driver.quit()
print(f"🎯 Готово! Найдено {found} глитчей за {attempts} попыток.")
