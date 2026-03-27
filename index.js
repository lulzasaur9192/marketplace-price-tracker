
const axios = require('axios');

const API_BASE = process.env.MARKETPLACE_PRICE_API_URL || 'https://marketplace-price-api-production.up.railway.app';
const API_KEY = process.env.RAPIDAPI_KEY;

async function trackPrice(productId, marketplace = 'ebay') {
  const response = await axios.get(`${API_BASE}/track`, {
    params: { productId, marketplace },
    headers: { 'X-RapidAPI-Key': API_KEY }
  });
  return response.data;
}

async function getPriceHistory(productId, marketplace = 'ebay') {
  const response = await axios.get(`${API_BASE}/history`, {
    params: { productId, marketplace },
    headers: { 'X-RapidAPI-Key': API_KEY }
  });
  return response.data;
}

module.exports = { trackPrice, getPriceHistory };
