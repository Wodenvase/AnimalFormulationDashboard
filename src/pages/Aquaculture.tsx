import { useState } from 'react';
import { BarChart3, TrendingUp, DollarSign, Droplets } from 'lucide-react';
import { Species } from '../types';
import { aquaWaterParams } from '../data/aqua-water-params';
import { calculateFCRAndProduction } from '../lib/aqua';

const Aquaculture = () => {
  const [species, setSpecies] = useState<Species>('Tilapia');
  const [stockingDensity, setStockingDensity] = useState(100);
  const [initialWeight, setInitialWeight] = useState(10);
  const [targetWeight, setTargetWeight] = useState(500);
  const [feedCost, setFeedCost] = useState(15000);
  const [daysOfGrowth, setDaysOfGrowth] = useState(120);
  const [feedIntakePerDay, setFeedIntakePerDay] = useState(3);
  const [fishPrice, setFishPrice] = useState(200);

  const aquaSpecies: Species[] = ['Tilapia', 'Salmon', 'Shrimp'];
  const waterParams = aquaWaterParams.find(p => p.species === species);

  const calculation = calculateFCRAndProduction({
    stocking_density: stockingDensity,
    initial_weight_g: initialWeight,
    target_weight_g: targetWeight,
    feed_cost_per_mt: feedCost,
    days_of_growout: daysOfGrowth,
    feed_intake_g_per_fish_per_day: feedIntakePerDay,
    fish_price_per_kg: fishPrice
  });

  const profitMargin = calculation.profit_loss && calculation.total_feed_cost > 0
    ? (calculation.profit_loss / calculation.total_feed_cost) * 100
    : 0;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        🐠 Aquaculture Production Economics
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Calculate FCR, production costs, and profitability for aquaculture operations
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
              Production Parameters
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Species
                </label>
                <select
                  value={species}
                  onChange={(e) => setSpecies(e.target.value as Species)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {aquaSpecies.map(sp => (
                    <option key={sp} value={sp}>{sp}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Stocking Density (fish/m³)
                </label>
                <input
                  type="number"
                  value={stockingDensity}
                  onChange={(e) => setStockingDensity(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Initial Weight (g)
                </label>
                <input
                  type="number"
                  value={initialWeight}
                  onChange={(e) => setInitialWeight(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Target Weight (g)
                </label>
                <input
                  type="number"
                  value={targetWeight}
                  onChange={(e) => setTargetWeight(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Growth Period (days)
                </label>
                <input
                  type="number"
                  value={daysOfGrowth}
                  onChange={(e) => setDaysOfGrowth(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Daily Feed Intake (g/fish/day)
                </label>
                <input
                  type="number"
                  value={feedIntakePerDay}
                  onChange={(e) => setFeedIntakePerDay(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Feed Cost (₹/MT)
                </label>
                <input
                  type="number"
                  value={feedCost}
                  onChange={(e) => setFeedCost(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Fish Market Price (₹/kg)
                </label>
                <input
                  type="number"
                  value={fishPrice}
                  onChange={(e) => setFishPrice(parseFloat(e.target.value) || 0)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Feed Conversion Ratio (FCR)</p>
              <p className="text-4xl font-bold text-blue-600 dark:text-blue-400">{calculation.fcr}</p>
              <p className="text-xs text-gray-500 mt-2">Lower is better (ideal: 1.5-2.0)</p>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10 p-6 rounded-lg border border-green-200 dark:border-green-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Cost per kg Fish</p>
              <p className="text-4xl font-bold text-green-600 dark:text-green-400">₹{calculation.cost_per_kg_fish}</p>
              <p className="text-xs text-gray-500 mt-2">Production cost</p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/10 p-6 rounded-lg border border-purple-200 dark:border-purple-700">
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Total Feed Required</p>
              <p className="text-4xl font-bold text-purple-600 dark:text-purple-400">{calculation.total_feed_required_mt}</p>
              <p className="text-xs text-gray-500 mt-2">Metric Tons</p>
            </div>

            <div className={`bg-gradient-to-br ${
              profitMargin >= 0
                ? 'from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10'
                : 'from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-900/10'
            } p-6 rounded-lg border ${
              profitMargin >= 0 ? 'border-green-200 dark:border-green-700' : 'border-red-200 dark:border-red-700'
            }`}>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Profit Margin</p>
              <p className={`text-4xl font-bold ${
                profitMargin >= 0 ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
              }`}>{profitMargin.toFixed(1)}%</p>
              <p className="text-xs text-gray-500 mt-2">Return on feed cost</p>
            </div>
          </div>

          {/* Financial Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <DollarSign className="w-5 h-5" />
              Financial Summary
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Feed Cost</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  ₹{calculation.total_feed_cost.toLocaleString()}
                </p>
              </div>
              {calculation.estimated_revenue !== undefined && (
                <div className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded">
                  <p className="text-sm text-gray-600 dark:text-gray-400">Estimated Revenue</p>
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ₹{calculation.estimated_revenue.toLocaleString()}
                  </p>
                </div>
              )}
              {calculation.profit_loss !== undefined && (
                <div className={`p-4 rounded ${
                  calculation.profit_loss >= 0
                    ? 'bg-green-50 dark:bg-green-900/20'
                    : 'bg-red-50 dark:bg-red-900/20'
                }`}>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Profit/Loss</p>
                  <p className={`text-2xl font-bold ${
                    calculation.profit_loss >= 0
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}>
                    ₹{calculation.profit_loss.toLocaleString()}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Production Details */}
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Production Details
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Stocking Density</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{calculation.stocking_density}</p>
                <p className="text-xs text-gray-500">fish/m³</p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Weight Gain</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">
                  {(calculation.target_weight_g - calculation.initial_weight_g).toLocaleString()}g
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-600 dark:text-gray-400">Growth Days</p>
                <p className="text-lg font-semibold text-gray-900 dark:text-white">{calculation.days_of_growout}</p>
              </div>
            </div>
          </div>

          {/* Water Parameters */}
          {waterParams && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Droplets className="w-5 h-5" />
                Optimal Water Parameters for {species}
              </h3>
              <div className="space-y-3">
                {Object.entries(waterParams.parameters).slice(0, 5).map(([param, config]) => (
                  <div key={param} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white capitalize">{param}</p>
                      <p className="text-xs text-gray-500">Optimal: {config.optimal_min} - {config.optimal_max} {config.unit}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Min: {config.min} | Max: {config.max}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Aquaculture;
