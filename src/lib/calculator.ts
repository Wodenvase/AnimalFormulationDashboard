import { NutrientStatus, NRCRequirement, NutrientRecommendation, Species } from '../types';
import { nrcRequirements } from '../data/nrc-requirements';
import { ingredients } from '../data/ingredients';

export function getNutrientStatus(
  actualValue: number,
  requirement: NRCRequirement
): NutrientStatus {
  const { min, optimal, max, upper_limit } = requirement;

  if (upper_limit && actualValue > upper_limit) {
    return 'TOXIC';
  }

  if (max && actualValue > max * 1.5) {
    return 'EXCESS';
  }

  if (max && actualValue > max * 1.2) {
    return 'SLIGHTLY_EXCESS';
  }

  if (actualValue >= optimal * 0.9 && actualValue <= (max || optimal * 1.2)) {
    return 'OPTIMAL';
  }

  if (actualValue >= min * 0.8 && actualValue < optimal * 0.9) {
    return 'LOW';
  }

  if (actualValue >= min * 0.5 && actualValue < min * 0.8) {
    return 'DEFICIENT';
  }

  return 'SEVERELY_DEFICIENT';
}

export function calculateNutritionalScore(
  nutrientValues: Record<string, number>,
  species: Species,
  stage: string
): number {
  const relevantReqs = nrcRequirements.filter(
    (req) => req.species === species && req.stage === stage
  );

  if (relevantReqs.length === 0) return 0;

  let totalScore = 0;
  let nutrientCount = 0;

  relevantReqs.forEach((req) => {
    const actualValue = nutrientValues[req.nutrient_id];
    if (actualValue === undefined) return;

    nutrientCount++;
    const status = getNutrientStatus(actualValue, req);

    switch (status) {
      case 'OPTIMAL':
        totalScore += 100;
        break;
      case 'LOW':
        totalScore += 75;
        break;
      case 'SLIGHTLY_EXCESS':
        totalScore += 70;
        break;
      case 'DEFICIENT':
        totalScore += 40;
        break;
      case 'EXCESS':
        totalScore += 30;
        break;
      case 'SEVERELY_DEFICIENT':
        totalScore += 10;
        break;
      case 'TOXIC':
        totalScore += 0;
        break;
    }
  });

  return nutrientCount > 0 ? Math.round(totalScore / nutrientCount) : 0;
}

export function getRequirementsForSpeciesStage(
  species: Species,
  stage: string
): NRCRequirement[] {
  return nrcRequirements.filter(
    (req) => req.species === species && req.stage === stage
  );
}

export function generateRecommendations(
  nutrientValues: Record<string, number>,
  species: Species,
  stage: string
): NutrientRecommendation[] {
  const requirements = getRequirementsForSpeciesStage(species, stage);
  const recommendations: NutrientRecommendation[] = [];

  requirements.forEach((req) => {
    const actualValue = nutrientValues[req.nutrient_id] || 0;
    const status = getNutrientStatus(actualValue, req);

    if (status !== 'OPTIMAL' && status !== 'SLIGHTLY_EXCESS') {
      const targetValue = status === 'EXCESS' || status === 'TOXIC'
        ? req.optimal
        : req.optimal;

      const suggestedIngredients = findBestIngredientsForNutrient(
        req.nutrient_id,
        targetValue - actualValue
      );

      recommendations.push({
        nutrient_id: req.nutrient_id,
        current_value: actualValue,
        target_value: targetValue,
        status,
        suggested_ingredients: suggestedIngredients
      });
    }
  });

  return recommendations.sort((a, b) => {
    const statusOrder: Record<NutrientStatus, number> = {
      TOXIC: 0,
      SEVERELY_DEFICIENT: 1,
      EXCESS: 2,
      DEFICIENT: 3,
      LOW: 4,
      SLIGHTLY_EXCESS: 5,
      OPTIMAL: 6
    };
    return statusOrder[a.status] - statusOrder[b.status];
  });
}

export function findBestIngredientsForNutrient(
  nutrientId: string,
  deficitAmount: number
): Array<{ ingredient_id: string; amount_needed_kg: number; cost_per_tonne: number }> {
  const suitableIngredients = ingredients
    .filter((ing) => ing.nutrients[nutrientId] && ing.nutrients[nutrientId] > 0)
    .map((ing) => {
      const nutrientPerKg = ing.nutrients[nutrientId];
      const amountNeeded = deficitAmount / nutrientPerKg;

      return {
        ingredient_id: ing.id,
        amount_needed_kg: amountNeeded,
        cost_per_tonne: 0,
        cost_effectiveness: 0
      };
    })
    .sort((a, b) => a.amount_needed_kg - b.amount_needed_kg)
    .slice(0, 3);

  return suitableIngredients.map(({ ingredient_id, amount_needed_kg, cost_per_tonne }) => ({
    ingredient_id,
    amount_needed_kg,
    cost_per_tonne
  }));
}

export function convertUnit(value: number, fromUnit: string, toUnit: string): number {
  const conversions: Record<string, Record<string, number>> = {
    'IU/kg': {
      'mg/kg': 1,
      'mcg/kg': 1000,
      'g/kg': 0.001
    },
    'mg/kg': {
      'IU/kg': 1,
      'g/kg': 0.001,
      'mcg/kg': 1000,
      '%': 0.0001,
      'ppm': 1
    },
    'g/kg': {
      'mg/kg': 1000,
      '%': 0.1,
      'kg/kg': 0.001
    },
    '%': {
      'g/kg': 10,
      'mg/kg': 10000,
      'ppm': 10000
    },
    'ppm': {
      'mg/kg': 1,
      '%': 0.0001
    }
  };

  if (fromUnit === toUnit) return value;

  if (conversions[fromUnit] && conversions[fromUnit][toUnit]) {
    return value * conversions[fromUnit][toUnit];
  }

  return value;
}

export function getStatusColor(status: NutrientStatus): string {
  switch (status) {
    case 'OPTIMAL':
      return 'bg-green-100 text-green-800 border-green-300';
    case 'LOW':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    case 'SLIGHTLY_EXCESS':
      return 'bg-blue-100 text-blue-800 border-blue-300';
    case 'DEFICIENT':
      return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'EXCESS':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'SEVERELY_DEFICIENT':
      return 'bg-red-200 text-red-900 border-red-400';
    case 'TOXIC':
      return 'bg-purple-200 text-purple-900 border-purple-400';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
}

export function getStatusLabel(status: NutrientStatus): string {
  return status.replace(/_/g, ' ');
}
