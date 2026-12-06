const axios = require("axios");

async function scrapeInstagram(url) {

    try {

        const response = await axios.post(
            "http://localhost:8000/scrape",
            {
                url: url
            }
        );

        return response.data.caption;

    } catch (error) {

        console.error(
            "Scraper service error:",
            error.message
        );

        throw new Error(
            "Unable to scrape Instagram caption"
        );
    }
}


module.exports = scrapeInstagram;