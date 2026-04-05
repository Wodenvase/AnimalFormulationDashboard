import { PriceEntry, OHLCData, FormulationIngredient } from '../types';
import { format, subDays, startOfWeek } from 'date-fns';

export function calculatePriceChange(
  currentPrice: number,
  previousPrice: number
): {
  absolute: number;
  percentage: number;
} {
  const absolute = currentPrice - previousPrice;
  const percentage = previousPrice > 0 ? (absolute / previousPrice) * 100 : 0;

  return {
    absolute: Math.round(absolute * 100) / 100,
    percentage: Math.round(percentage * 100) / 100
  };
}

export function getPriceChangeOverPeriod(
  prices: PriceEntry[],
  days: number
): {
  currentPrice: number;
  previousPrice: number;
  change: { absolute: number; percentage: number };
} | null {
  if (prices.length === 0) return null;

  const sortedPrices = [...prices].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const currentPrice = sortedPrices[0].price_per_mt;
  const cutoffDate = subDays(new Date(sortedPrices[0].date), days);

  const previousPriceEntry = sortedPrices.find(
    (p) => new Date(p.date) <= cutoffDate
  );

  if (!previousPriceEntry) return null;

  const previousPrice = previousPriceEntry.price_per_mt;
  const change = calculatePriceChange(currentPrice, previousPrice);

  return {
    currentPrice,
    previousPrice,
    change
  };
}

export function calculateOHLC(prices: PriceEntry[], period: 'daily' | 'weekly' | 'monthly'): OHLCData[] {
  if (prices.length === 0) return [];

  const sortedPrices = [...prices].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const grouped: Record<string, PriceEntry[]> = {};

  sortedPrices.forEach((price) => {
    const date = new Date(price.date);
    let key: string;

    if (period === 'daily') {
      key = format(date, 'yyyy-MM-dd');
    } else if (period === 'weekly') {
      const weekStart = startOfWeek(date);
      key = format(weekStart, 'yyyy-MM-dd');
    } else {
      key = format(date, 'yyyy-MM');
    }

    if (!grouped[key]) {
      grouped[key] = [];
    }
    grouped[key].push(price);
  });

  return Object.entries(grouped).map(([date, priceGroup]) => {
    const values = priceGroup.map((p) => p.price_per_mt);
    return {
      date,
      open: values[0],
      high: Math.max(...values),
      low: Math.min(...values),
      close: values[values.length - 1]
    };
  });
}

export function normalizePriceToPercentChange(
  prices: PriceEntry[],
  baseDate?: string
): Array<{ date: string; percentage: number }> {
  if (prices.length === 0) return [];

  const sortedPrices = [...prices].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const basePrice = baseDate
    ? sortedPrices.find((p) => p.date === baseDate)?.price_per_mt || sortedPrices[0].price_per_mt
    : sortedPrices[0].price_per_mt;

  return sortedPrices.map((price) => ({
    date: price.date,
    percentage: ((price.price_per_mt - basePrice) / basePrice) * 100
  }));
}

export function calculateFormulaCostWithPriceChange(
  ingredients: FormulationIngredient[],
  currentPrices: Record<string, number>,
  priceChangePercent: number,
  affectedIngredientId?: string
): number {
  let totalCost = 0;

  ingredients.forEach(({ ingredient_id, inclusion_pct }) => {
    const currentPrice = currentPrices[ingredient_id] || 0;
    let adjustedPrice = currentPrice;

    if (!affectedIngredientId || affectedIngredientId === ingredient_id) {
      adjustedPrice = currentPrice * (1 + priceChangePercent / 100);
    }

    totalCost += (adjustedPrice * inclusion_pct) / 100;
  });

  return Math.round(totalCost * 100) / 100;
}

export function analyzeCostSensitivity(
  ingredients: FormulationIngredient[],
  currentPrices: Record<string, number>,
  priceScenarios: number[]
): Array<{
  ingredient_id: string;
  scenarios: Array<{ change_pct: number; new_formula_cost: number; impact: number }>;
}> {
  const baselineCost = calculateFormulaCostWithPriceChange(
    ingredients,
    currentPrices,
    0
  );

  return ingredients.map(({ ingredient_id }) => ({
    ingredient_id,
    scenarios: priceScenarios.map((scenario) => {
      const newCost = calculateFormulaCostWithPriceChange(
        ingredients,
        currentPrices,
        scenario,
        ingredient_id
      );
      return {
        change_pct: scenario,
        new_formula_cost: newCost,
        impact: newCost - baselineCost
      };
    })
  }));
}

export function getTopPriceMovers(
  ingredientPrices: Map<string, PriceEntry[]>,
  days: number,
  limit: number = 5
): Array<{
  ingredient_id: string;
  change: { absolute: number; percentage: number };
  direction: 'up' | 'down';
}> {
  const movers: Array<{
    ingredient_id: string;
    change: { absolute: number; percentage: number };
    direction: 'up' | 'down';
  }> = [];

  ingredientPrices.forEach((prices, ingredient_id) => {
    const changeData = getPriceChangeOverPeriod(prices, days);
    if (changeData) {
      movers.push({
        ingredient_id,
        change: changeData.change,
        direction: changeData.change.absolute >= 0 ? 'up' : 'down'
      });
    }
  });

  return movers
    .sort((a, b) => Math.abs(b.change.percentage) - Math.abs(a.change.percentage))
    .slice(0, limit);
}

export function calculateMovingAverage(prices: PriceEntry[], windowDays: number): number | null {
  if (prices.length === 0) return null;

  const sortedPrices = [...prices].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  const recentPrices = sortedPrices.slice(0, windowDays);
  const sum = recentPrices.reduce((acc, p) => acc + p.price_per_mt, 0);

  return recentPrices.length > 0 ? sum / recentPrices.length : null;
}
