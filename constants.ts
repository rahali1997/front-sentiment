
export const PREDEFINED_SCENARIOS: { [key: string]: string } = {
  'Market Crash': 'A severe and sudden drop in stock prices across major indices, triggered by a significant economic or geopolitical event. Assumes a 30% drop in broad market indices like the S&P 500.',
  'Interest Rate Spike': 'The central bank unexpectedly raises benchmark interest rates by 200 basis points to combat inflation, causing bond prices to fall and borrowing costs to rise.',
  'Oil Price Surge': 'Geopolitical instability in the Middle East leads to a sudden 50% surge in crude oil prices, impacting inflation, transportation costs, and consumer spending.',
  'Recession': 'Two consecutive quarters of negative GDP growth, leading to higher unemployment, lower consumer confidence, and reduced corporate earnings.',
};

export const API_BASE_URL = 'http://localhost:5000/api/';
