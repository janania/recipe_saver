from flask import Flask, request, jsonify
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.options import Options
from urllib.parse import urlparse
import time


app = Flask(__name__)

def is_valid_instagram_url(url):
    if not isinstance(url, str):
        return False

    try:
        parsed = urlparse(url)

        return (
            parsed.scheme == "https"
            and parsed.netloc in [
                "www.instagram.com",
                "instagram.com"
            ]
            and parsed.path.startswith(("/reel/", "/p/"))
        )
    except ValueError:
        return False

def scrape_instagram_caption(url):
    chrome_options = Options()

    # Keep browser visible while debugging
    # Uncomment later for deployment
    # chrome_options.add_argument("--headless=new")

    chrome_options.add_argument("--disable-gpu")
    chrome_options.add_argument("--no-sandbox")
    chrome_options.add_argument("--disable-dev-shm-usage")

    driver = webdriver.Chrome(options=chrome_options)
    driver.set_page_load_timeout(30)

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

        if not best_caption:
            raise ValueError("No Instagram caption found")

        return best_caption

    finally:
        driver.quit()


@app.route("/scrape", methods=["POST"])
def scrape():

    data = request.get_json()

    url = data.get("url")

    if not is_valid_instagram_url(url):
        return jsonify({
            "error": "A valid Instagram post or Reel URL is required"
        }), 400


    try:
        caption = scrape_instagram_caption(url)

        return jsonify({
            "caption": caption
        })

    except Exception:
        app.logger.exception("Instagram scraping failed")

        return jsonify({
            "error": "Unable to retrieve Instagram caption"
        }), 502


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=8000
    )