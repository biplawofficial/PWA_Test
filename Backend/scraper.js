const axios = require("axios");
const cheerio = require("cheerio");

async function fetchPrice(url) {
  try {
    const { data } = await axios.get(url, {
      headers: {
        "User-Agent": "Mozilla/5.0"
      }
    });

    const $ = cheerio.load(data);

    // Try multiple selectors
    let priceText =
      $(".a-price-whole").first().text() ||
      $("._30jeq3").first().text() ||
      $(".price").first().text();

    if (!priceText) return null;

    const price = parseFloat(priceText.replace(/[^0-9.]/g, ""));
    return price;
  } catch (err) {
    console.log("Scraping error:", err.message);
    return null;
  }
}

module.exports = fetchPrice;
