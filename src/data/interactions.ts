import { NutrientInteraction } from '../types';

export const nutrientInteractions: NutrientInteraction[] = [
  {
    nutrient_a: 'calcium',
    nutrient_b: 'phosphorus',
    type: 'antagonistic',
    description: 'High calcium reduces phosphorus absorption. Optimal Ca:P ratio is 1:1 to 2:1 for most species',
    severity: 'high'
  },
  {
    nutrient_a: 'calcium',
    nutrient_b: 'zinc',
    type: 'antagonistic',
    description: 'Excess calcium interferes with zinc absorption',
    severity: 'medium'
  },
  {
    nutrient_a: 'calcium',
    nutrient_b: 'magnesium',
    type: 'antagonistic',
    description: 'High calcium reduces magnesium absorption',
    severity: 'low'
  },
  {
    nutrient_a: 'zinc',
    nutrient_b: 'copper',
    type: 'antagonistic',
    description: 'High zinc reduces copper absorption and can induce copper deficiency',
    severity: 'high'
  },
  {
    nutrient_a: 'zinc',
    nutrient_b: 'iron',
    type: 'antagonistic',
    description: 'High zinc interferes with iron absorption',
    severity: 'medium'
  },
  {
    nutrient_a: 'iron',
    nutrient_b: 'copper',
    type: 'antagonistic',
    description: 'Excess iron reduces copper absorption',
    severity: 'medium'
  },
  {
    nutrient_a: 'copper',
    nutrient_b: 'molybdenum',
    type: 'antagonistic',
    description: 'High molybdenum reduces copper availability and can induce copper deficiency',
    severity: 'high'
  },
  {
    nutrient_a: 'copper',
    nutrient_b: 'sulfur',
    type: 'antagonistic',
    description: 'High sulfur reduces copper absorption (forms insoluble copper sulfide)',
    severity: 'medium'
  },
  {
    nutrient_a: 'selenium',
    nutrient_b: 'vitamin_e',
    type: 'synergistic',
    description: 'Both are antioxidants and spare each other; they work together to prevent oxidative damage',
    severity: 'high'
  },
  {
    nutrient_a: 'vitamin_d3',
    nutrient_b: 'calcium',
    type: 'synergistic',
    description: 'Vitamin D3 is essential for calcium absorption and metabolism',
    severity: 'high'
  },
  {
    nutrient_a: 'vitamin_d3',
    nutrient_b: 'phosphorus',
    type: 'synergistic',
    description: 'Vitamin D3 enhances phosphorus absorption and utilization',
    severity: 'high'
  },
  {
    nutrient_a: 'vitamin_c',
    nutrient_b: 'iron',
    type: 'synergistic',
    description: 'Vitamin C enhances iron absorption and reduces it to the ferrous form',
    severity: 'medium'
  },
  {
    nutrient_a: 'vitamin_b12',
    nutrient_b: 'cobalt',
    type: 'synergistic',
    description: 'Cobalt is a component of vitamin B12; adequate cobalt is needed for B12 synthesis in ruminants',
    severity: 'high'
  },
  {
    nutrient_a: 'methionine',
    nutrient_b: 'cysteine',
    type: 'synergistic',
    description: 'Methionine can be converted to cysteine; they are considered together as sulfur amino acids',
    severity: 'high'
  },
  {
    nutrient_a: 'phenylalanine',
    nutrient_b: 'tyrosine',
    type: 'synergistic',
    description: 'Phenylalanine can be converted to tyrosine; they are considered together as aromatic amino acids',
    severity: 'medium'
  },
  {
    nutrient_a: 'lysine',
    nutrient_b: 'arginine',
    type: 'antagonistic',
    description: 'Excess lysine can interfere with arginine absorption due to competition for transport',
    severity: 'low'
  },
  {
    nutrient_a: 'leucine',
    nutrient_b: 'isoleucine',
    type: 'antagonistic',
    description: 'Branched-chain amino acids compete for absorption; excess leucine reduces isoleucine uptake',
    severity: 'medium'
  },
  {
    nutrient_a: 'leucine',
    nutrient_b: 'valine',
    type: 'antagonistic',
    description: 'Branched-chain amino acids compete for absorption; excess leucine reduces valine uptake',
    severity: 'medium'
  },
  {
    nutrient_a: 'sodium',
    nutrient_b: 'potassium',
    type: 'antagonistic',
    description: 'Electrolyte balance is critical; excess sodium can increase potassium excretion',
    severity: 'low'
  },
  {
    nutrient_a: 'vitamin_k3',
    nutrient_b: 'vitamin_e',
    type: 'antagonistic',
    description: 'Very high levels of vitamin E can interfere with vitamin K function',
    severity: 'low'
  },
  {
    nutrient_a: 'vitamin_a',
    nutrient_b: 'vitamin_d3',
    type: 'antagonistic',
    description: 'Excess vitamin A can reduce vitamin D3 effectiveness and vice versa',
    severity: 'low'
  },
  {
    nutrient_a: 'vitamin_a',
    nutrient_b: 'vitamin_e',
    type: 'synergistic',
    description: 'Vitamin E protects vitamin A from oxidation',
    severity: 'medium'
  },
  {
    nutrient_a: 'choline',
    nutrient_b: 'methionine',
    type: 'synergistic',
    description: 'Both serve as methyl donors and can partially spare each other',
    severity: 'medium'
  },
  {
    nutrient_a: 'vitamin_b6',
    nutrient_b: 'methionine',
    type: 'synergistic',
    description: 'Vitamin B6 is required for amino acid metabolism including methionine',
    severity: 'low'
  },
  {
    nutrient_a: 'manganese',
    nutrient_b: 'calcium',
    type: 'antagonistic',
    description: 'Excess calcium reduces manganese absorption',
    severity: 'medium'
  },
  {
    nutrient_a: 'manganese',
    nutrient_b: 'phosphorus',
    type: 'antagonistic',
    description: 'High phosphorus can reduce manganese availability',
    severity: 'low'
  },
  {
    nutrient_a: 'iodine',
    nutrient_b: 'selenium',
    type: 'synergistic',
    description: 'Both are needed for proper thyroid function; selenium is required for iodine metabolism',
    severity: 'medium'
  },
  {
    nutrient_a: 'linoleic_acid',
    nutrient_b: 'alpha_linolenic_acid',
    type: 'antagonistic',
    description: 'Omega-6 and omega-3 compete for metabolic enzymes; balance is critical for inflammation control',
    severity: 'medium'
  },
  {
    nutrient_a: 'epa',
    nutrient_b: 'dha',
    type: 'synergistic',
    description: 'Both omega-3 long-chain fatty acids work together for cardiovascular and neurological health',
    severity: 'low'
  },
  {
    nutrient_a: 'vitamin_b9',
    nutrient_b: 'vitamin_b12',
    type: 'synergistic',
    description: 'Both required for DNA synthesis and red blood cell formation; work in same metabolic pathways',
    severity: 'medium'
  },
  {
    nutrient_a: 'biotin',
    nutrient_b: 'zinc',
    type: 'synergistic',
    description: 'Both important for skin and feather/hair health',
    severity: 'low'
  }
];
