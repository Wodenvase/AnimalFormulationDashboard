import { FormulationIngredient, Species } from '../types';
import { ingredients } from '../data/ingredients';
import { getRequirementsForSpeciesStage } from './calculator';

export function calculateTotalNutrientProfile(
  formulationIngredients: FormulationIngredient[]
): Record<string, number> {
  const totalProfile: Record<string, number> = {};

  formulationIngredients.forEach(({ ingredient_id, inclusion_pct }) => {
    const ingredient = ingredients.find((ing) => ing.id === ingredient_id);
    if (!ingredient) return;

    const inclusionDecimal = inclusion_pct / 100;

    Object.entries(ingredient.nutrients).forEach(([nutrientId, value]) => {
      if (!totalProfile[nutrientId]) {
        totalProfile[nutrientId] = 0;
      }
      totalProfile[nutrientId] += value * inclusionDecimal;
    });

    if (ingredient.energy_kcal_kg > 0) {
      if (!totalProfile['me']) {
        totalProfile['me'] = 0;
      }
      totalProfile['me'] += ingredient.energy_kcal_kg * inclusionDecimal;
    }
  });

  return totalProfile;
}

export function calculateNutrientGaps(
  currentProfile: Record<string, number>,
  species: Species,
  stage: string
): Record<string, number> {
  const requirements = getRequirementsForSpeciesStage(species, stage);
  const gaps: Record<string, number> = {};

  requirements.forEach((req) => {
    const currentValue = currentProfile[req.nutrient_id] || 0;
    const gap = req.optimal - currentValue;

    if (Math.abs(gap) > 0.01) {
      gaps[req.nutrient_id] = gap;
    }
  });

  return gaps;
}

export function suggestIngredientsToCloseGap(
  nutrientId: string,
  gapAmount: number,
  currentIngredients: FormulationIngredient[],
  targetCostEffectiveness: boolean = true
): Array<{
  ingredient_id: string;
  name: string;
  suggested_inclusion: number;
  nutrient_contribution: number;
  estimated_cost_impact: number;
}> {
  const currentIngredientIds = currentIngredients.map((i) => i.ingredient_id);

  const candidates = ingredients
    .filter((ing) => {
      return (
        ing.nutrients[nutrientId] &&
        ing.nutrients[nutrientId] > 0 &&
        !currentIngredientIds.includes(ing.id)
      );
    })
    .map((ing) => {
      const nutrientPerKg = ing.nutrients[nutrientId];
      const inclusionNeeded = (Math.abs(gapAmount) / nutrientPerKg) * 100;

      return {
        ingredient_id: ing.id,
        name: ing.name,
        suggested_inclusion: Math.min(inclusionNeeded, 20),
        nutrient_contribution: nutrientPerKg,
        estimated_cost_impact: 0
      };
    })
    .sort((a, b) => {
      if (targetCostEffectiveness) {
        return b.nutrient_contribution - a.nutrient_contribution;
      }
      return a.suggested_inclusion - b.suggested_inclusion;
    })
    .slice(0, 5);

  return candidates;
}

export function validateFormulaBalance(
  formulationIngredients: FormulationIngredient[]
): {
  isBalanced: boolean;
  totalInclusion: number;
  difference: number;
} {
  const totalInclusion = formulationIngredients.reduce(
    (sum, ing) => sum + ing.inclusion_pct,
    0
  );

  return {
    isBalanced: Math.abs(totalInclusion - 100) < 0.01,
    totalInclusion: Math.round(totalInclusion * 100) / 100,
    difference: Math.round((100 - totalInclusion) * 100) / 100
  };
}

export function calculateFormulaCost(
  formulationIngredients: FormulationIngredient[],
  ingredientPrices: Record<string, number>
): number {
  let totalCost = 0;

  formulationIngredients.forEach(({ ingredient_id, inclusion_pct }) => {
    const price = ingredientPrices[ingredient_id] || 0;
    totalCost += (price * inclusion_pct) / 100;
  });

  return totalCost;
}

export function optimizeForCost(
  formulationIngredients: FormulationIngredient[],
  _species: Species,
  _stage: string,
  _ingredientPrices: Record<string, number>,
  _targetNutrients: string[]
): FormulationIngredient[] {
  return formulationIngredients;
}

export function getIngredientContribution(
  ingredient_id: string,
  inclusion_pct: number,
  nutrient_id: string
): number {
  const ingredient = ingredients.find((ing) => ing.id === ingredient_id);
  if (!ingredient || !ingredient.nutrients[nutrient_id]) return 0;

  return (ingredient.nutrients[nutrient_id] * inclusion_pct) / 100;
}

export function getAllIngredientsByCategory(): Record<string, typeof ingredients> {
  const categorized: Record<string, typeof ingredients> = {};

  ingredients.forEach((ing) => {
    if (!categorized[ing.category]) {
      categorized[ing.category] = [];
    }
    categorized[ing.category].push(ing);
  });

  return categorized;
}
