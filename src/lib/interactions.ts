import { NutrientInteraction, Species } from '../types';
import { nutrientInteractions } from '../data/interactions';

export function detectInteractions(
  nutrientValues: Record<string, number>,
  species?: Species
): NutrientInteraction[] {
  const triggeredInteractions: NutrientInteraction[] = [];

  nutrientInteractions.forEach((interaction) => {
    const valueA = nutrientValues[interaction.nutrient_a];
    const valueB = nutrientValues[interaction.nutrient_b];

    if (valueA !== undefined && valueB !== undefined && (valueA > 0 || valueB > 0)) {
      if (interaction.species_specific) {
        if (species && interaction.species_specific.includes(species)) {
          triggeredInteractions.push(interaction);
        }
      } else {
        triggeredInteractions.push(interaction);
      }
    }
  });

  return triggeredInteractions.sort((a, b) => {
    const severityOrder = { high: 0, medium: 1, low: 2 };
    return severityOrder[a.severity] - severityOrder[b.severity];
  });
}

export function getInteractionsByNutrient(nutrientId: string): NutrientInteraction[] {
  return nutrientInteractions.filter(
    (interaction) =>
      interaction.nutrient_a === nutrientId || interaction.nutrient_b === nutrientId
  );
}

export function getSeverityColor(severity: 'low' | 'medium' | 'high'): string {
  switch (severity) {
    case 'high':
      return 'bg-red-100 text-red-800 border-red-300';
    case 'medium':
      return 'bg-orange-100 text-orange-800 border-orange-300';
    case 'low':
      return 'bg-yellow-100 text-yellow-800 border-yellow-300';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-300';
  }
}

export function getInteractionTypeColor(type: 'synergistic' | 'antagonistic'): string {
  return type === 'synergistic'
    ? 'bg-green-100 text-green-800 border-green-300'
    : 'bg-red-100 text-red-800 border-red-300';
}

export function getInteractionSummary(interactions: NutrientInteraction[]): {
  high: number;
  medium: number;
  low: number;
  synergistic: number;
  antagonistic: number;
} {
  return {
    high: interactions.filter((i) => i.severity === 'high').length,
    medium: interactions.filter((i) => i.severity === 'medium').length,
    low: interactions.filter((i) => i.severity === 'low').length,
    synergistic: interactions.filter((i) => i.type === 'synergistic').length,
    antagonistic: interactions.filter((i) => i.type === 'antagonistic').length
  };
}
