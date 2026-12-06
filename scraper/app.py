from flask import Flask, request, jsonify
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
import time


app = Flask(__name__)


def scrape_instagram_caption(url):
    chrome_options = Options()

    # Keep browser visible while debugging
    # Uncomment later for deployment
    # chrome_options.add_argument("--headless=new")

    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Chrome(options=chrome_options)

    try:
        driver.get(url)

        # Give Instagram time to load
        time.sleep(10)

        # Find caption text
        spans = driver.find_elements(
            By.CSS_SELECTOR,
            "main span"
        )

        best_caption = ""

        for span in spans:
            text = span.text.strip()

            # Keep longest text block
            if len(text) > len(best_caption):
                best_caption = text

        return best_caption

    finally:
        driver.quit()


@app.route("/scrape", methods=["POST"])
def scrape():

    data = request.get_json()

    url = data.get("url")

    if not url:
        return jsonify({
            "error": "Instagram URL is required"
        }), 400


    caption = scrape_instagram_caption(url)


    return jsonify({
        "caption": caption
    })


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=8000
    )