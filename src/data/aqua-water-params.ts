import { WaterQualityRange } from '../types';

export const aquaWaterParams: WaterQualityRange[] = [
  {
    species: 'Tilapia',
    parameters: {
      pH: {
        parameter: 'pH',
        unit: '',
        critical_low: 4.0,
        min: 6.0,
        optimal_min: 7.0,
        optimal_max: 8.5,
        max: 10.0,
        critical_high: 11.0
      },
      dissolved_oxygen: {
        parameter: 'Dissolved Oxygen',
        unit: 'mg/L',
        critical_low: 2.0,
        min: 3.0,
        optimal_min: 5.0,
        optimal_max: 9.0,
        max: 12.0,
        critical_high: 15.0
      },
      temperature: {
        parameter: 'Temperature',
        unit: '°C',
        critical_low: 12.0,
        min: 20.0,
        optimal_min: 27.0,
        optimal_max: 30.0,
        max: 35.0,
        critical_high: 38.0
      },
      salinity: {
        parameter: 'Salinity',
        unit: 'ppt',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 15.0,
        max: 20.0,
        critical_high: 25.0
      },
      ammonia: {
        parameter: 'Total Ammonia Nitrogen',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 0.5,
        max: 1.0,
        critical_high: 2.0
      },
      nitrite: {
        parameter: 'Nitrite',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 0.5,
        max: 1.0,
        critical_high: 2.0
      },
      nitrate: {
        parameter: 'Nitrate',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 100.0,
        max: 200.0,
        critical_high: 300.0
      },
      turbidity: {
        parameter: 'Turbidity',
        unit: 'NTU',
        critical_low: 0,
        min: 10.0,
        optimal_min: 20.0,
        optimal_max: 40.0,
        max: 60.0,
        critical_high: 100.0
      }
    }
  },
  {
    species: 'Salmon',
    parameters: {
      pH: {
        parameter: 'pH',
        unit: '',
        critical_low: 5.0,
        min: 6.5,
        optimal_min: 7.0,
        optimal_max: 8.0,
        max: 9.0,
        critical_high: 10.0
      },
      dissolved_oxygen: {
        parameter: 'Dissolved Oxygen',
        unit: 'mg/L',
        critical_low: 5.0,
        min: 6.0,
        optimal_min: 7.0,
        optimal_max: 11.0,
        max: 13.0,
        critical_high: 15.0
      },
      temperature: {
        parameter: 'Temperature',
        unit: '°C',
        critical_low: 0.0,
        min: 4.0,
        optimal_min: 8.0,
        optimal_max: 14.0,
        max: 18.0,
        critical_high: 22.0
      },
      salinity: {
        parameter: 'Salinity',
        unit: 'ppt',
        critical_low: 0,
        min: 0,
        optimal_min: 25.0,
        optimal_max: 35.0,
        max: 40.0,
        critical_high: 45.0
      },
      ammonia: {
        parameter: 'Total Ammonia Nitrogen',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 0.02,
        max: 0.05,
        critical_high: 0.1
      },
      nitrite: {
        parameter: 'Nitrite',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 0.1,
        max: 0.2,
        critical_high: 0.5
      },
      nitrate: {
        parameter: 'Nitrate',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 20.0,
        max: 50.0,
        critical_high: 100.0
      },
      turbidity: {
        parameter: 'Turbidity',
        unit: 'NTU',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 5.0,
        max: 10.0,
        critical_high: 20.0
      }
    }
  },
  {
    species: 'Shrimp',
    parameters: {
      pH: {
        parameter: 'pH',
        unit: '',
        critical_low: 6.0,
        min: 7.0,
        optimal_min: 7.5,
        optimal_max: 8.5,
        max: 9.0,
        critical_high: 9.5
      },
      dissolved_oxygen: {
        parameter: 'Dissolved Oxygen',
        unit: 'mg/L',
        critical_low: 3.0,
        min: 4.0,
        optimal_min: 5.0,
        optimal_max: 8.0,
        max: 10.0,
        critical_high: 12.0
      },
      temperature: {
        parameter: 'Temperature',
        unit: '°C',
        critical_low: 15.0,
        min: 22.0,
        optimal_min: 27.0,
        optimal_max: 31.0,
        max: 34.0,
        critical_high: 37.0
      },
      salinity: {
        parameter: 'Salinity',
        unit: 'ppt',
        critical_low: 5.0,
        min: 10.0,
        optimal_min: 15.0,
        optimal_max: 25.0,
        max: 35.0,
        critical_high: 40.0
      },
      ammonia: {
        parameter: 'Total Ammonia Nitrogen',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 0.1,
        max: 0.3,
        critical_high: 0.5
      },
      nitrite: {
        parameter: 'Nitrite',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 0.5,
        max: 1.0,
        critical_high: 2.0
      },
      nitrate: {
        parameter: 'Nitrate',
        unit: 'mg/L',
        critical_low: 0,
        min: 0,
        optimal_min: 0,
        optimal_max: 60.0,
        max: 100.0,
        critical_high: 200.0
      },
      turbidity: {
        parameter: 'Turbidity',
        unit: 'NTU',
        critical_low: 0,
        min: 15.0,
        optimal_min: 25.0,
        optimal_max: 45.0,
        max: 60.0,
        critical_high: 100.0
      }
    }
  }
];
