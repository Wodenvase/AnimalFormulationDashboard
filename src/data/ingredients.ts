import { Ingredient } from '../types';

export const ingredients: Ingredient[] = [
  {
    id: 'corn',
    name: 'Corn (Yellow)',
    category: 'Energy Grain',
    dry_matter_pct: 88,
    energy_kcal_kg: 3350,
    nutrients: {
      me: 3350, lysine: 0.28, methionine: 0.20, calcium: 0.02, phosphorus: 0.28,
      crude_fat: 3.8, linoleic_acid: 1.9, sodium: 0.01, potassium: 0.35
    },
    description: 'Primary energy source in poultry and swine diets',
    common_use: 'Broilers, Layers, Swine (30-70% of diet)'
  },
  {
    id: 'wheat',
    name: 'Wheat',
    category: 'Energy Grain',
    dry_matter_pct: 89,
    energy_kcal_kg: 3200,
    nutrients: {
      me: 3200, lysine: 0.35, methionine: 0.22, calcium: 0.05, phosphorus: 0.38,
      crude_fat: 1.8, sodium: 0.01, potassium: 0.42
    },
    description: 'Excellent energy grain with higher protein than corn',
    common_use: 'Poultry, Swine (20-50% of diet)'
  },
  {
    id: 'barley',
    name: 'Barley',
    category: 'Energy Grain',
    dry_matter_pct: 89,
    energy_kcal_kg: 2850,
    nutrients: {
      me: 2850, lysine: 0.42, methionine: 0.20, calcium: 0.05, phosphorus: 0.35,
      crude_fat: 2.1, sodium: 0.02, potassium: 0.50
    },
    description: 'Good energy grain, high in fiber',
    common_use: 'Poultry, Swine, Ruminants (10-40% of diet)'
  },
  {
    id: 'sorghum',
    name: 'Sorghum (Milo)',
    category: 'Energy Grain',
    dry_matter_pct: 89,
    energy_kcal_kg: 3250,
    nutrients: {
      me: 3250, lysine: 0.22, methionine: 0.18, calcium: 0.03, phosphorus: 0.32,
      crude_fat: 3.2, sodium: 0.01, potassium: 0.38
    },
    description: 'Corn alternative, lower in lysine',
    common_use: 'Poultry, Swine (30-60% of diet)'
  },
  {
    id: 'rice_bran',
    name: 'Rice Bran',
    category: 'By-product',
    dry_matter_pct: 90,
    energy_kcal_kg: 2750,
    nutrients: {
      me: 2750, lysine: 0.55, methionine: 0.25, calcium: 0.06, phosphorus: 1.50,
      crude_fat: 12.0, linoleic_acid: 4.5, potassium: 1.20
    },
    description: 'High fat by-product, good source of phosphorus',
    common_use: 'Poultry, Swine (5-20% of diet)'
  },
  {
    id: 'soybean_meal_48',
    name: 'Soybean Meal (48% CP)',
    category: 'Protein Source',
    dry_matter_pct: 89,
    energy_kcal_kg: 2230,
    nutrients: {
      me: 2230, lysine: 3.05, methionine: 0.70, cysteine: 0.75, threonine: 1.93,
      tryptophan: 0.67, arginine: 3.70, calcium: 0.32, phosphorus: 0.65,
      crude_fat: 1.0, potassium: 2.20
    },
    description: 'Gold standard protein source, excellent amino acid profile',
    common_use: 'Poultry, Swine (15-35% of diet)'
  },
  {
    id: 'canola_meal',
    name: 'Canola Meal',
    category: 'Protein Source',
    dry_matter_pct: 89,
    energy_kcal_kg: 1950,
    nutrients: {
      me: 1950, lysine: 2.00, methionine: 0.78, calcium: 0.70, phosphorus: 1.00,
      crude_fat: 3.5, potassium: 1.30
    },
    description: 'Good protein source with balanced amino acids',
    common_use: 'Poultry, Swine (5-15% of diet)'
  },
  {
    id: 'sunflower_meal',
    name: 'Sunflower Meal',
    category: 'Protein Source',
    dry_matter_pct: 90,
    energy_kcal_kg: 1850,
    nutrients: {
      me: 1850, lysine: 1.30, methionine: 0.90, calcium: 0.35, phosphorus: 1.00,
      crude_fat: 1.5
    },
    description: 'Protein source, lower in lysine',
    common_use: 'Poultry, Swine (5-10% of diet)'
  },
  {
    id: 'fish_meal_65',
    name: 'Fish Meal (65% CP)',
    category: 'Animal Protein',
    dry_matter_pct: 92,
    energy_kcal_kg: 2850,
    nutrients: {
      me: 2850, lysine: 4.90, methionine: 1.80, cysteine: 0.65, threonine: 2.60,
      calcium: 4.50, phosphorus: 2.80, crude_fat: 9.0, epa: 1.2, dha: 1.8,
      selenium: 2.5, zinc: 100, iron: 300
    },
    description: 'Premium protein source with excellent amino acid profile and omega-3',
    common_use: 'Aquaculture, Poultry starter (5-15% of diet)'
  },
  {
    id: 'meat_bone_meal',
    name: 'Meat & Bone Meal',
    category: 'Animal Protein',
    dry_matter_pct: 93,
    energy_kcal_kg: 2150,
    nutrients: {
      me: 2150, lysine: 2.50, methionine: 0.70, calcium: 10.00, phosphorus: 5.00,
      crude_fat: 10.0
    },
    description: 'High in calcium and phosphorus, good protein source',
    common_use: 'Poultry, Swine (3-8% of diet) [Not allowed in some regions]'
  },
  {
    id: 'blood_meal',
    name: 'Blood Meal',
    category: 'Animal Protein',
    dry_matter_pct: 92,
    energy_kcal_kg: 2600,
    nutrients: {
      me: 2600, lysine: 7.80, methionine: 1.20, isoleucine: 0.90, calcium: 0.25,
      phosphorus: 0.30, iron: 2500
    },
    description: 'Very high protein, excellent lysine source, high in iron',
    common_use: 'Poultry, Swine (1-3% of diet)'
  },
  {
    id: 'corn_gluten_meal',
    name: 'Corn Gluten Meal',
    category: 'Plant Protein',
    dry_matter_pct: 90,
    energy_kcal_kg: 3650,
    nutrients: {
      me: 3650, lysine: 1.00, methionine: 1.80, calcium: 0.10, phosphorus: 0.50,
      crude_fat: 2.5
    },
    description: 'High energy protein, low in lysine but high in methionine',
    common_use: 'Poultry (5-10% of diet)'
  },
  {
    id: 'full_fat_soybean',
    name: 'Full Fat Soybean',
    category: 'Protein/Fat Source',
    dry_matter_pct: 90,
    energy_kcal_kg: 3500,
    nutrients: {
      me: 3500, lysine: 2.50, methionine: 0.55, calcium: 0.25, phosphorus: 0.60,
      crude_fat: 18.0, linoleic_acid: 9.0
    },
    description: 'High energy protein source with fat, must be heat-treated',
    common_use: 'Poultry, Swine (10-20% of diet)'
  },
  {
    id: 'palm_kernel_meal',
    name: 'Palm Kernel Meal',
    category: 'Plant Protein',
    dry_matter_pct: 91,
    energy_kcal_kg: 1600,
    nutrients: {
      me: 1600, lysine: 0.55, methionine: 0.30, calcium: 0.30, phosphorus: 0.60,
      crude_fat: 8.0
    },
    description: 'Low energy protein source, high in fiber',
    common_use: 'Ruminants, Swine (5-10% of diet)'
  },
  {
    id: 'cottonseed_meal',
    name: 'Cottonseed Meal',
    category: 'Plant Protein',
    dry_matter_pct: 90,
    energy_kcal_kg: 1900,
    nutrients: {
      me: 1900, lysine: 1.85, methionine: 0.60, calcium: 0.20, phosphorus: 1.00,
      crude_fat: 1.5
    },
    description: 'Good protein source but contains gossypol',
    common_use: 'Ruminants, Swine (5-10% of diet)'
  },
  {
    id: 'ddgs',
    name: 'Distillers Dried Grains with Solubles (DDGS)',
    category: 'By-product',
    dry_matter_pct: 88,
    energy_kcal_kg: 2700,
    nutrients: {
      me: 2700, lysine: 0.80, methionine: 0.55, calcium: 0.05, phosphorus: 0.80,
      crude_fat: 10.0, linoleic_acid: 4.8
    },
    description: 'Ethanol by-product, high in protein and fat',
    common_use: 'Poultry, Swine, Ruminants (10-20% of diet)'
  },
  {
    id: 'whey_powder',
    name: 'Whey Powder',
    category: 'Dairy Product',
    dry_matter_pct: 93,
    energy_kcal_kg: 3300,
    nutrients: {
      me: 3300, lysine: 1.00, methionine: 0.25, calcium: 0.90, phosphorus: 0.80,
      sodium: 1.10
    },
    description: 'High lactose, excellent for young animals',
    common_use: 'Piglets, Calves (5-20% of diet)'
  },
  {
    id: 'skim_milk_powder',
    name: 'Skim Milk Powder',
    category: 'Dairy Product',
    dry_matter_pct: 95,
    energy_kcal_kg: 3400,
    nutrients: {
      me: 3400, lysine: 2.80, methionine: 0.90, calcium: 1.30, phosphorus: 1.00,
      sodium: 0.50
    },
    description: 'Premium protein for young animals',
    common_use: 'Piglets, Calves (10-30% of diet)'
  },
  {
    id: 'limestone',
    name: 'Limestone',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      calcium: 38.00
    },
    description: 'Primary calcium source',
    common_use: 'All species (0.5-4% of diet)'
  },
  {
    id: 'dicalcium_phosphate',
    name: 'Dicalcium Phosphate',
    category: 'Mineral',
    dry_matter_pct: 98,
    energy_kcal_kg: 0,
    nutrients: {
      calcium: 23.00, phosphorus: 18.50
    },
    description: 'Balanced calcium and phosphorus source',
    common_use: 'All species (0.5-2% of diet)'
  },
  {
    id: 'monocalcium_phosphate',
    name: 'Monocalcium Phosphate',
    category: 'Mineral',
    dry_matter_pct: 98,
    energy_kcal_kg: 0,
    nutrients: {
      calcium: 16.00, phosphorus: 21.00
    },
    description: 'High phosphorus mineral supplement',
    common_use: 'All species (0.3-1.5% of diet)'
  },
  {
    id: 'salt',
    name: 'Salt (NaCl)',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      sodium: 39.00, chloride: 60.00
    },
    description: 'Sodium and chloride source',
    common_use: 'All species (0.2-0.5% of diet)'
  },
  {
    id: 'sodium_bicarbonate',
    name: 'Sodium Bicarbonate',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      sodium: 27.00
    },
    description: 'Buffer, sodium source',
    common_use: 'Ruminants, Poultry in heat stress (0.1-0.5% of diet)'
  },
  {
    id: 'lysine_hcl_78',
    name: 'Lysine HCl (78%)',
    category: 'Amino Acid',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      lysine: 78.00
    },
    description: 'Synthetic lysine supplement',
    common_use: 'Poultry, Swine (0.1-0.5% of diet)'
  },
  {
    id: 'dl_methionine_99',
    name: 'DL-Methionine (99%)',
    category: 'Amino Acid',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      methionine: 99.00
    },
    description: 'Synthetic methionine supplement',
    common_use: 'Poultry, Swine (0.05-0.3% of diet)'
  },
  {
    id: 'threonine_98',
    name: 'L-Threonine (98%)',
    category: 'Amino Acid',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      threonine: 98.00
    },
    description: 'Synthetic threonine supplement',
    common_use: 'Poultry, Swine (0.05-0.2% of diet)'
  },
  {
    id: 'tryptophan_98',
    name: 'L-Tryptophan (98%)',
    category: 'Amino Acid',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      tryptophan: 98.00
    },
    description: 'Synthetic tryptophan supplement',
    common_use: 'Poultry, Swine (0.01-0.05% of diet)'
  },
  {
    id: 'soybean_oil',
    name: 'Soybean Oil',
    category: 'Fat Source',
    dry_matter_pct: 99,
    energy_kcal_kg: 8800,
    nutrients: {
      me: 8800, crude_fat: 99.0, linoleic_acid: 52.0, alpha_linolenic_acid: 7.0
    },
    description: 'High energy fat source, rich in omega-6',
    common_use: 'All species (1-5% of diet)'
  },
  {
    id: 'palm_oil',
    name: 'Palm Oil',
    category: 'Fat Source',
    dry_matter_pct: 99,
    energy_kcal_kg: 8900,
    nutrients: {
      me: 8900, crude_fat: 99.0, linoleic_acid: 10.0
    },
    description: 'High energy saturated fat',
    common_use: 'All species (1-4% of diet)'
  },
  {
    id: 'fish_oil',
    name: 'Fish Oil',
    category: 'Fat Source',
    dry_matter_pct: 99,
    energy_kcal_kg: 8700,
    nutrients: {
      me: 8700, crude_fat: 99.0, epa: 12.0, dha: 18.0
    },
    description: 'Rich in omega-3 long-chain fatty acids',
    common_use: 'Aquaculture, Poultry (0.5-3% of diet)'
  },
  {
    id: 'poultry_fat',
    name: 'Poultry Fat',
    category: 'Fat Source',
    dry_matter_pct: 99,
    energy_kcal_kg: 8650,
    nutrients: {
      me: 8650, crude_fat: 99.0, linoleic_acid: 20.0
    },
    description: 'Highly digestible fat source',
    common_use: 'Poultry, Swine (1-4% of diet)'
  },
  {
    id: 'vitamin_a_premix',
    name: 'Vitamin A Premix (1,000,000 IU/g)',
    category: 'Vitamin',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      vitamin_a: 1000000000
    },
    description: 'Concentrated vitamin A supplement',
    common_use: 'All species (0.001-0.01% of diet)'
  },
  {
    id: 'vitamin_d3_premix',
    name: 'Vitamin D3 Premix (200,000 IU/g)',
    category: 'Vitamin',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      vitamin_d3: 200000000
    },
    description: 'Concentrated vitamin D3 supplement',
    common_use: 'All species (0.001-0.02% of diet)'
  },
  {
    id: 'vitamin_e_premix',
    name: 'Vitamin E Premix (50% α-tocopherol)',
    category: 'Vitamin',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      vitamin_e: 500000
    },
    description: 'Concentrated vitamin E supplement',
    common_use: 'All species (0.002-0.05% of diet)'
  },
  {
    id: 'choline_chloride_60',
    name: 'Choline Chloride (60%)',
    category: 'Vitamin',
    dry_matter_pct: 98,
    energy_kcal_kg: 0,
    nutrients: {
      choline: 600000
    },
    description: 'Concentrated choline supplement',
    common_use: 'Poultry, Swine (0.05-0.15% of diet)'
  },
  {
    id: 'zinc_oxide',
    name: 'Zinc Oxide',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      zinc: 72000
    },
    description: 'Inorganic zinc source',
    common_use: 'All species (0.01-0.05% of diet)'
  },
  {
    id: 'copper_sulfate',
    name: 'Copper Sulfate',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      copper: 25000
    },
    description: 'Inorganic copper source',
    common_use: 'All species (0.001-0.01% of diet)'
  },
  {
    id: 'ferrous_sulfate',
    name: 'Ferrous Sulfate',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      iron: 30000
    },
    description: 'Inorganic iron source',
    common_use: 'All species (0.01-0.05% of diet)'
  },
  {
    id: 'manganese_oxide',
    name: 'Manganese Oxide',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      manganese: 60000
    },
    description: 'Inorganic manganese source',
    common_use: 'All species (0.005-0.02% of diet)'
  },
  {
    id: 'sodium_selenite',
    name: 'Sodium Selenite',
    category: 'Mineral',
    dry_matter_pct: 99,
    energy_kcal_kg: 0,
    nutrients: {
      selenium: 45000
    },
    description: 'Inorganic selenium source',
    common_use: 'All species (0.0001-0.001% of diet)'
  },
  {
    id: 'selenium_yeast',
    name: 'Selenium Yeast',
    category: 'Mineral',
    dry_matter_pct: 95,
    energy_kcal_kg: 0,
    nutrients: {
      selenium: 2000
    },
    description: 'Organic selenium source, better bioavailability',
    common_use: 'All species (0.005-0.02% of diet)'
  },
  {
    id: 'organic_zinc',
    name: 'Zinc Methionine Complex',
    category: 'Mineral',
    dry_matter_pct: 97,
    energy_kcal_kg: 0,
    nutrients: {
      zinc: 20000, methionine: 15000
    },
    description: 'Organic zinc with higher bioavailability',
    common_use: 'All species (0.01-0.05% of diet)'
  },
  {
    id: 'organic_manganese',
    name: 'Manganese Methionine Complex',
    category: 'Mineral',
    dry_matter_pct: 97,
    energy_kcal_kg: 0,
    nutrients: {
      manganese: 16000, methionine: 12000
    },
    description: 'Organic manganese with higher bioavailability',
    common_use: 'All species (0.01-0.03% of diet)'
  },
  {
    id: 'phytase',
    name: 'Phytase (Enzyme)',
    category: 'Enzyme',
    dry_matter_pct: 98,
    energy_kcal_kg: 0,
    nutrients: {},
    description: 'Enzyme that releases phosphorus from phytate',
    common_use: 'Poultry, Swine (0.005-0.02% of diet)'
  },
  {
    id: 'xylanase',
    name: 'Xylanase (Enzyme)',
    category: 'Enzyme',
    dry_matter_pct: 98,
    energy_kcal_kg: 0,
    nutrients: {},
    description: 'Enzyme that breaks down non-starch polysaccharides',
    common_use: 'Poultry, Swine (0.005-0.02% of diet)'
  },
  {
    id: 'beta_glucanase',
    name: 'β-Glucanase (Enzyme)',
    category: 'Enzyme',
    dry_matter_pct: 98,
    energy_kcal_kg: 0,
    nutrients: {},
    description: 'Enzyme for barley and oat-based diets',
    common_use: 'Poultry, Swine (0.005-0.02% of diet)'
  },
  {
    id: 'alfalfa_meal',
    name: 'Alfalfa Meal',
    category: 'Forage',
    dry_matter_pct: 90,
    energy_kcal_kg: 1800,
    nutrients: {
      me: 1800, lysine: 0.70, calcium: 1.50, phosphorus: 0.25, vitamin_a: 80000,
      vitamin_e: 50, potassium: 2.50
    },
    description: 'Good source of vitamins and minerals',
    common_use: 'Ruminants, Rabbits (5-15% in non-ruminant diets)'
  },
  {
    id: 'brewers_yeast',
    name: 'Brewers Yeast',
    category: 'Protein Source',
    dry_matter_pct: 93,
    energy_kcal_kg: 2900,
    nutrients: {
      me: 2900, lysine: 3.80, methionine: 0.80, vitamin_b1: 15, vitamin_b2: 40,
      vitamin_b3: 400, vitamin_b5: 100, vitamin_b6: 40, vitamin_b9: 30,
      vitamin_b12: 0.001
    },
    description: 'Rich in B-vitamins and protein',
    common_use: 'Poultry, Swine (2-5% of diet)'
  },
  {
    id: 'pea_protein',
    name: 'Pea Protein Concentrate',
    category: 'Plant Protein',
    dry_matter_pct: 90,
    energy_kcal_kg: 3200,
    nutrients: {
      me: 3200, lysine: 1.60, methionine: 0.25, threonine: 0.85, calcium: 0.10,
      phosphorus: 0.45
    },
    description: 'Alternative plant protein with good digestibility',
    common_use: 'Aquaculture, Pet food (10-20% of diet)'
  },
  {
    id: 'krill_meal',
    name: 'Krill Meal',
    category: 'Animal Protein',
    dry_matter_pct: 94,
    energy_kcal_kg: 3100,
    nutrients: {
      me: 3100, lysine: 4.50, methionine: 1.50, epa: 8.0, dha: 5.0, calcium: 3.50,
      phosphorus: 2.00
    },
    description: 'Premium protein with high omega-3 and astaxanthin',
    common_use: 'Aquaculture (5-10% of diet)'
  },
  {
    id: 'insect_meal',
    name: 'Black Soldier Fly Larvae Meal',
    category: 'Insect Protein',
    dry_matter_pct: 93,
    energy_kcal_kg: 2800,
    nutrients: {
      me: 2800, lysine: 3.20, methionine: 1.00, calcium: 5.00, phosphorus: 1.50,
      crude_fat: 15.0, linoleic_acid: 2.5
    },
    description: 'Sustainable protein source with good amino acid profile',
    common_use: 'Poultry, Aquaculture (5-15% of diet)'
  }
];
