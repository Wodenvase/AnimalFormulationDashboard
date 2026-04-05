// Commodity Price API Integration
// Uses mock data for common feed ingredients
// In production, integrate with real APIs like USDA, CME, or agricultural commodity exchanges

export interface CommodityPrice {
  ingredient_id: string;
  ingredient_name: string;
  price_per_mt: number;
  currency: 'INR' | 'USD';
  market: 'Local' | 'Regional' | 'National' | 'International';
  date: string;
  source: string;
}

// Mock commodity prices for Indian market (as of 2024)
// These represent realistic minimum prices for tracking
const COMMODITY_BASELINE_PRICES: Record<string, { basePrice: number; volatility: number }> = {
  // Energy Grains
  'corn': { basePrice: 21000, volatility: 0.05 },
  'wheat': { basePrice: 25000, volatility: 0.05 },
  'barley': { basePrice: 18000, volatility: 0.04 },
  'sorghum': { basePrice: 20000, volatility: 0.05 },
  'rice_bran': { basePrice: 18000, volatility: 0.04 },

  // Protein Sources
  'soybean_meal_48': { basePrice: 78000, volatility: 0.07 },
  'canola_meal': { basePrice: 65000, volatility: 0.06 },
  'sunflower_meal': { basePrice: 68000, volatility: 0.05 },
  'fish_meal_65': { basePrice: 125000, volatility: 0.08 },
  'meat_bone_meal': { basePrice: 110000, volatility: 0.07 },
  'blood_meal': { basePrice: 95000, volatility: 0.08 },
  'corn_gluten_meal': { basePrice: 75000, volatility: 0.06 },
  'full_fat_soybean': { basePrice: 72000, volatility: 0.06 },
  'palm_kernel_meal': { basePrice: 45000, volatility: 0.06 },
  'cottonseed_meal': { basePrice: 62000, volatility: 0.06 },
  'ddgs': { basePrice: 48000, volatility: 0.05 },

  // Dairy Products
  'whey_powder': { basePrice: 42000, volatility: 0.04 },
  'skim_milk_powder': { basePrice: 58000, volatility: 0.04 },

  // Fat Sources
  'soybean_oil': { basePrice: 95000, volatility: 0.08 },
  'palm_oil': { basePrice: 82000, volatility: 0.07 },
  'fish_oil': { basePrice: 145000, volatility: 0.09 },
  'poultry_fat': { basePrice: 88000, volatility: 0.07 },

  // Other Feed Materials
  'alfalfa_meal': { basePrice: 38000, volatility: 0.05 },
  'brewers_yeast': { basePrice: 92000, volatility: 0.06 },
  'pea_protein': { basePrice: 85000, volatility: 0.06 },
  'krill_meal': { basePrice: 185000, volatility: 0.10 },
  'insect_meal': { basePrice: 155000, volatility: 0.08 },
};

// Get realistic commodity prices with market-based variation
export function getCommoditiesPrices(): CommodityPrice[] {
  const today = new Date().toISOString().split('T')[0];
  const prices: CommodityPrice[] = [];

  Object.keys(COMMODITY_BASELINE_PRICES).forEach(ingredientId => {
    prices.push({
      ingredient_id: ingredientId,
      ingredient_name: getIngredientName(ingredientId),
      price_per_mt: getPriceWithVariation(ingredientId),
      currency: 'INR',
      market: getMarketForIngredient(ingredientId),
      date: today,
      source: getSourceForIngredient(ingredientId)
    });
  });

  return prices;
}

// Get historical commodity prices for trend analysis (last 7 days)
export function getCommodityPriceHistory(ingredientId: string, days: number = 7): CommodityPrice[] {
  const baseline = COMMODITY_BASELINE_PRICES[ingredientId];
  if (!baseline) return [];

  const prices: CommodityPrice[] = [];
  const ingredientName = getIngredientName(ingredientId);
  const market = getMarketForIngredient(ingredientId);

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);

    prices.push({
      ingredient_id: ingredientId,
      ingredient_name: ingredientName,
      price_per_mt: baseline.basePrice * (1 + (Math.random() - 0.5) * baseline.volatility * 2),
      currency: 'INR',
      market: market,
      date: date.toISOString().split('T')[0],
      source: 'Agricultural Commodity Exchange'
    });
  }

  return prices;
}

// Get price variation based on market dynamics
function getPriceWithVariation(ingredientId: string): number {
  const baseline = COMMODITY_BASELINE_PRICES[ingredientId];
  if (!baseline) return 0;

  // Simulate realistic market variation (±volatility)
  const variation = (Math.random() - 0.5) * baseline.volatility * 2;
  return Math.round(baseline.basePrice * (1 + variation));
}

// Map ingredient IDs to display names
function getIngredientName(ingredientId: string): string {
  const names: Record<string, string> = {
    // Energy Grains
    'corn': 'Corn (Yellow)',
    'wheat': 'Wheat',
    'barley': 'Barley',
    'sorghum': 'Sorghum (Milo)',
    'rice_bran': 'Rice Bran',
    // Protein Sources
    'soybean_meal_48': 'Soybean Meal (48% CP)',
    'canola_meal': 'Canola Meal',
    'sunflower_meal': 'Sunflower Meal',
    'fish_meal_65': 'Fish Meal (65% CP)',
    'meat_bone_meal': 'Meat & Bone Meal',
    'blood_meal': 'Blood Meal',
    'corn_gluten_meal': 'Corn Gluten Meal',
    'full_fat_soybean': 'Full Fat Soybean',
    'palm_kernel_meal': 'Palm Kernel Meal',
    'cottonseed_meal': 'Cottonseed Meal',
    'ddgs': 'DDGS (Distillers Dried Grains)',
    // Dairy Products
    'whey_powder': 'Whey Powder',
    'skim_milk_powder': 'Skim Milk Powder',
    // Fat Sources
    'soybean_oil': 'Soybean Oil',
    'palm_oil': 'Palm Oil',
    'fish_oil': 'Fish Oil',
    'poultry_fat': 'Poultry Fat',
    // Other Materials
    'alfalfa_meal': 'Alfalfa Meal',
    'brewers_yeast': 'Brewers Yeast',
    'pea_protein': 'Pea Protein Concentrate',
    'krill_meal': 'Krill Meal',
    'insect_meal': 'Black Soldier Fly Larvae Meal'
  };
  return names[ingredientId] || ingredientId;
}

// Get appropriate market classification for ingredient
function getMarketForIngredient(ingredientId: string): 'Local' | 'Regional' | 'National' | 'International' {
  const markets: Record<string, 'Local' | 'Regional' | 'National' | 'International'> = {
    // Energy Grains - National/Regional
    'corn': 'National',
    'wheat': 'National',
    'barley': 'Regional',
    'sorghum': 'National',
    'rice_bran': 'Local',
    // Protein Sources - National/Regional/International
    'soybean_meal_48': 'National',
    'canola_meal': 'National',
    'sunflower_meal': 'National',
    'fish_meal_65': 'International',
    'meat_bone_meal': 'International',
    'blood_meal': 'Regional',
    'corn_gluten_meal': 'National',
    'full_fat_soybean': 'National',
    'palm_kernel_meal': 'International',
    'cottonseed_meal': 'Regional',
    'ddgs': 'National',
    // Dairy Products - National
    'whey_powder': 'National',
    'skim_milk_powder': 'National',
    // Fat Sources - International/National
    'soybean_oil': 'International',
    'palm_oil': 'International',
    'fish_oil': 'International',
    'poultry_fat': 'Regional',
    // Other Materials - Regional/International
    'alfalfa_meal': 'Regional',
    'brewers_yeast': 'Regional',
    'pea_protein': 'National',
    'krill_meal': 'International',
    'insect_meal': 'International'
  };
  return markets[ingredientId] || 'Local';
}

// Get source for ingredient
function getSourceForIngredient(ingredientId: string): string {
  const sources: Record<string, string> = {
    // Energy Grains
    'corn': 'Agricultural Commodity Exchange',
    'wheat': 'Agricultural Commodity Exchange',
    'barley': 'Agricultural Market',
    'sorghum': 'Agricultural Market',
    'rice_bran': 'Rice Processing Industry',
    // Protein Sources (Plant)
    'soybean_meal_48': 'Agricultural Commodity Exchange',
    'canola_meal': 'Oilseed Processing',
    'sunflower_meal': 'Oilseed Processing',
    'corn_gluten_meal': 'Corn Processing Industry',
    'full_fat_soybean': 'Agricultural Commodity Exchange',
    'palm_kernel_meal': 'Palm Processing Industry',
    'cottonseed_meal': 'Cotton Processing',
    'ddgs': 'Ethanol Production Industry',
    'pea_protein': 'Agricultural Market',
    // Protein Sources (Animal)
    'fish_meal_65': 'Global Trade Platform',
    'meat_bone_meal': 'Animal Rendering Industry',
    'blood_meal': 'Animal Processing',
    // Dairy Products
    'whey_powder': 'Dairy Industry',
    'skim_milk_powder': 'Dairy Industry',
    // Fat Sources
    'soybean_oil': 'Global Commodity Market',
    'palm_oil': 'Global Commodity Market',
    'fish_oil': 'Fisheries Industry',
    'poultry_fat': 'Poultry Processing',
    // Other Materials
    'alfalfa_meal': 'Forage Industry',
    'brewers_yeast': 'Brewing Industry',
    'krill_meal': 'Fisheries Industry',
    'insect_meal': 'Insect Production'
  };
  return sources[ingredientId] || 'Agricultural Market';
}

// Fetch prices from external API (placeholder for real integration)
export async function fetchCommodityPricesFromAPI(): Promise<CommodityPrice[]> {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Return mock prices
    return getCommoditiesPrices();

    // In production, replace with actual API call:
    // const response = await fetch('https://api.agricultural-exchange.com/prices');
    // return response.json();
  } catch (error) {
    console.error('Failed to fetch commodity prices:', error);
    return [];
  }
}
