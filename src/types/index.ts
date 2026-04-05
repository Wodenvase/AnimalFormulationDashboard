export type NutrientCategory = 'vitamin' | 'mineral' | 'amino_acid' | 'fatty_acid' | 'energy';
export type Solubility = 'water' | 'fat' | 'both';
export type InteractionType = 'synergistic' | 'antagonistic';
export type InteractionSeverity = 'low' | 'medium' | 'high';
export type Currency = 'USD' | 'EUR' | 'INR' | 'GBP' | 'BRL' | 'AUD';
export type UnitsSystem = 'metric' | 'imperial';

export type Species =
  | 'Broiler'
  | 'Layer'
  | 'Turkey'
  | 'Swine'
  | 'Dairy Cattle'
  | 'Beef Cattle'
  | 'Sheep'
  | 'Tilapia'
  | 'Salmon'
  | 'Shrimp';

export type AnimalStage = string;

export type NutrientStatus =
  | 'SEVERELY_DEFICIENT'
  | 'DEFICIENT'
  | 'LOW'
  | 'OPTIMAL'
  | 'SLIGHTLY_EXCESS'
  | 'EXCESS'
  | 'TOXIC';

export interface Nutrient {
  id: string;
  name: string;
  category: NutrientCategory;
  unit: string;
  chemical_symbol?: string;
  cas_number?: string;
  solubility: Solubility;
  toxicity_threshold?: number;
  function_description: string;
  deficiency_symptoms: string;
  toxicity_symptoms: string;
}

export interface NRCRequirement {
  nutrient_id: string;
  species: Species;
  stage: string;
  min: number;
  max?: number;
  optimal: number;
  upper_limit?: number;
  unit: string;
  source: string;
  nrc_edition: string;
}

export interface Ingredient {
  id: string;
  name: string;
  category: string;
  dry_matter_pct: number;
  energy_kcal_kg: number;
  nutrients: Record<string, number>;
  description: string;
  common_use: string;
}

export interface NutrientInteraction {
  nutrient_a: string;
  nutrient_b: string;
  type: InteractionType;
  description: string;
  severity: InteractionSeverity;
  species_specific?: Species[];
}

export interface WaterQualityParam {
  parameter: string;
  unit: string;
  min: number;
  optimal_min: number;
  optimal_max: number;
  max: number;
  critical_low: number;
  critical_high: number;
}

export interface WaterQualityRange {
  species: Species;
  parameters: Record<string, WaterQualityParam>;
}

export interface FormulationIngredient {
  ingredient_id: string;
  inclusion_pct: number;
}

export interface Formulation {
  id: string;
  name: string;
  species: Species;
  stage: string;
  description?: string;
  ingredients: FormulationIngredient[];
  total_cost_per_mt: number;
  nutritional_score: number;
  nutrient_values: Record<string, number>;
  created_at: string;
  updated_at: string;
  versions?: FormulationVersion[];
}

export interface FormulationVersion {
  version: number;
  timestamp: string;
  ingredients: FormulationIngredient[];
  total_cost_per_mt: number;
  nutritional_score: number;
  notes?: string;
}

export interface PriceEntry {
  id: string;
  ingredient_id: string;
  date: string;
  price_per_mt: number;
  currency: Currency;
  market?: string;
  notes?: string;
}

export interface PriceAlert {
  id: string;
  ingredient_id: string;
  threshold_type: 'above' | 'below';
  threshold_value: number;
  is_active: boolean;
  created_at: string;
}

export interface SupplementProduct {
  id: string;
  name: string;
  active_nutrient: string;
  concentration_pct: number;
  form: string;
  price_per_kg: number;
  bioavailability_factor: number;
  supplier_notes?: string;
}

export interface Settings {
  default_species?: Species;
  default_stage?: string;
  currency: Currency;
  units_system: UnitsSystem;
  theme: 'light' | 'dark' | 'system';
  decimal_places: number;
  tracked_ingredients: string[];
}

export interface CalculatorInput {
  species: Species;
  stage: string;
  body_weight_kg: number;
  daily_feed_intake_g: number;
  batch_size: number;
  nutrient_values: Record<string, number>;
}

export interface CalculatorResult {
  nutrient_statuses: Record<string, NutrientStatus>;
  nutritional_score: number;
  interactions: NutrientInteraction[];
  recommendations: NutrientRecommendation[];
}

export interface NutrientRecommendation {
  nutrient_id: string;
  current_value: number;
  target_value: number;
  status: NutrientStatus;
  suggested_ingredients: {
    ingredient_id: string;
    amount_needed_kg: number;
    cost_per_tonne: number;
  }[];
}

export interface ComposerState {
  selected_ingredients: FormulationIngredient[];
  species: Species;
  stage: string;
  total_nutrient_profile: Record<string, number>;
  gaps: Record<string, number>;
  total_cost_per_mt: number;
}

export interface AquaWaterReading {
  parameter: string;
  value: number;
  timestamp: string;
}

export interface AquaCalculation {
  stocking_density: number;
  initial_weight_g: number;
  target_weight_g: number;
  feed_cost_per_mt: number;
  days_of_growout: number;
  feed_intake_g_per_fish_per_day: number;
  fcr: number;
  cost_per_kg_fish: number;
  total_feed_required_mt: number;
  total_feed_cost: number;
  estimated_revenue?: number;
  profit_loss?: number;
}

export interface ChartDataPoint {
  label: string;
  value: number;
  [key: string]: string | number;
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
}

export interface OHLCData {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
}
