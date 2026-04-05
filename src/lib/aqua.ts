import { AquaCalculation, AquaWaterReading, Species, WaterQualityParam } from '../types';
import { aquaWaterParams } from '../data/aqua-water-params';

export function calculateFCRAndProduction(params: {
  stocking_density: number;
  initial_weight_g: number;
  target_weight_g: number;
  feed_cost_per_mt: number;
  days_of_growout: number;
  feed_intake_g_per_fish_per_day: number;
  fish_price_per_kg?: number;
}): AquaCalculation {
  const {
    stocking_density,
    initial_weight_g,
    target_weight_g,
    feed_cost_per_mt,
    days_of_growout,
    feed_intake_g_per_fish_per_day,
    fish_price_per_kg
  } = params;

  const weight_gain_g = target_weight_g - initial_weight_g;
  const total_feed_per_fish_g = feed_intake_g_per_fish_per_day * days_of_growout;
  const fcr = total_feed_per_fish_g / weight_gain_g;

  const total_feed_per_fish_kg = total_feed_per_fish_g / 1000;
  const total_feed_required_mt = (total_feed_per_fish_kg * stocking_density) / 1000;

  const total_feed_cost = total_feed_required_mt * feed_cost_per_mt;

  const fish_produced_kg = (weight_gain_g * stocking_density) / 1000;
  const cost_per_kg_fish = total_feed_cost / fish_produced_kg;

  let estimated_revenue: number | undefined;
  let profit_loss: number | undefined;

  if (fish_price_per_kg) {
    estimated_revenue = fish_produced_kg * fish_price_per_kg;
    profit_loss = estimated_revenue - total_feed_cost;
  }

  return {
    stocking_density,
    initial_weight_g,
    target_weight_g,
    feed_cost_per_mt,
    days_of_growout,
    feed_intake_g_per_fish_per_day,
    fcr: Math.round(fcr * 100) / 100,
    cost_per_kg_fish: Math.round(cost_per_kg_fish * 100) / 100,
    total_feed_required_mt: Math.round(total_feed_required_mt * 100) / 100,
    total_feed_cost: Math.round(total_feed_cost * 100) / 100,
    estimated_revenue,
    profit_loss
  };
}

export function assessWaterQualityParameter(
  value: number,
  param: WaterQualityParam
): {
  status: 'critical' | 'suboptimal' | 'optimal';
  message: string;
  color: string;
} {
  if (value < param.critical_low || value > param.critical_high) {
    return {
      status: 'critical',
      message: `Critical: ${param.parameter} is outside safe range`,
      color: 'bg-red-500'
    };
  }

  if (value < param.min || value > param.max) {
    return {
      status: 'suboptimal',
      message: `Warning: ${param.parameter} is suboptimal`,
      color: 'bg-yellow-500'
    };
  }

  if (value >= param.optimal_min && value <= param.optimal_max) {
    return {
      status: 'optimal',
      message: `${param.parameter} is optimal`,
      color: 'bg-green-500'
    };
  }

  return {
    status: 'suboptimal',
    message: `${param.parameter} is acceptable but not optimal`,
    color: 'bg-blue-500'
  };
}

export function getWaterQualityParameters(species: Species): Record<string, WaterQualityParam> | null {
  const speciesParams = aquaWaterParams.find((sp) => sp.species === species);
  return speciesParams ? speciesParams.parameters : null;
}

export function assessAllWaterQuality(
  readings: AquaWaterReading[],
  species: Species
): {
  overall_status: 'critical' | 'suboptimal' | 'optimal';
  parameter_assessments: Array<{
    parameter: string;
    value: number;
    status: 'critical' | 'suboptimal' | 'optimal';
    message: string;
    color: string;
  }>;
  critical_count: number;
  suboptimal_count: number;
  optimal_count: number;
} {
  const params = getWaterQualityParameters(species);
  if (!params) {
    return {
      overall_status: 'optimal',
      parameter_assessments: [],
      critical_count: 0,
      suboptimal_count: 0,
      optimal_count: 0
    };
  }

  const assessments = readings.map((reading) => {
    const param = Object.values(params).find(
      (p) => p.parameter.toLowerCase() === reading.parameter.toLowerCase()
    );

    if (!param) {
      return {
        parameter: reading.parameter,
        value: reading.value,
        status: 'optimal' as const,
        message: 'No reference data available',
        color: 'bg-gray-500'
      };
    }

    const assessment = assessWaterQualityParameter(reading.value, param);
    return {
      parameter: reading.parameter,
      value: reading.value,
      ...assessment
    };
  });

  const critical_count = assessments.filter((a) => a.status === 'critical').length;
  const suboptimal_count = assessments.filter((a) => a.status === 'suboptimal').length;
  const optimal_count = assessments.filter((a) => a.status === 'optimal').length;

  let overall_status: 'critical' | 'suboptimal' | 'optimal' = 'optimal';
  if (critical_count > 0) {
    overall_status = 'critical';
  } else if (suboptimal_count > 0) {
    overall_status = 'suboptimal';
  }

  return {
    overall_status,
    parameter_assessments: assessments,
    critical_count,
    suboptimal_count,
    optimal_count
  };
}

export function getFCRBenchmark(species: Species): { typical: number; excellent: number } {
  const benchmarks: Record<Species, { typical: number; excellent: number }> = {
    Tilapia: { typical: 1.6, excellent: 1.3 },
    Salmon: { typical: 1.2, excellent: 1.0 },
    Shrimp: { typical: 1.5, excellent: 1.2 },
    Broiler: { typical: 1.8, excellent: 1.5 },
    Layer: { typical: 2.1, excellent: 1.9 },
    Turkey: { typical: 2.5, excellent: 2.2 },
    Swine: { typical: 2.8, excellent: 2.5 },
    'Dairy Cattle': { typical: 1.5, excellent: 1.3 },
    'Beef Cattle': { typical: 6.5, excellent: 5.5 },
    Sheep: { typical: 5.0, excellent: 4.0 }
  };

  return benchmarks[species] || { typical: 2.0, excellent: 1.5 };
}

export function calculateProteinEnergyRatio(
  protein_pct: number,
  energy_kcal_kg: number
): number {
  return (protein_pct * 1000) / energy_kcal_kg;
}
