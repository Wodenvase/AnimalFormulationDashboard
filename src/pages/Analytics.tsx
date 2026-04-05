import { useState } from 'react';
import { BarChart3, TrendingUp, PieChart, Calendar } from 'lucide-react';
import { useFormulationStore } from '../store/useFormulationStore';
import { usePriceStore } from '../store/usePriceStore';
import { useAlertStore } from '../store/useAlertStore';
import { nutrients } from '../data/nutrients';

const Analytics = () => {
  const { formulations } = useFormulationStore();
  const { prices } = usePriceStore();
  const { alerts } = useAlertStore();
  const [timeRange, setTimeRange] = useState('30'); // days

  // Calculate statistics
  const avgScore = formulations.length > 0
    ? Math.round(formulations.reduce((sum, f) => sum + f.nutritional_score, 0) / formulations.length)
    : 0;

  const scoreDistribution = {
    excellent: formulations.filter(f => f.nutritional_score >= 90).length,
    good: formulations.filter(f => f.nutritional_score >= 75 && f.nutritional_score < 90).length,
    fair: formulations.filter(f => f.nutritional_score >= 60 && f.nutritional_score < 75).length,
    poor: formulations.filter(f => f.nutritional_score < 60).length
  };

  const speciesDistribution: Record<string, number> = {};
  formulations.forEach(f => {
    speciesDistribution[f.species] = (speciesDistribution[f.species] || 0) + 1;
  });

  const recentPrices = prices
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 5);

  const trackedIngredients = new Set(prices.map(p => p.ingredient_id)).size;
  const activeAlerts = alerts.filter(a => a.is_active).length;

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            📊 Analytics & Reports
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Comprehensive overview of your formulations and market tracking
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Total Formulations</p>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{formulations.length}</p>
            </div>
            <BarChart3 className="w-8 h-8 text-blue-300" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10 p-6 rounded-lg border border-green-200 dark:border-green-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Average Score</p>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">{avgScore}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-300" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/10 p-6 rounded-lg border border-purple-200 dark:border-purple-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Tracked Ingredients</p>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">{trackedIngredients}</p>
            </div>
            <PieChart className="w-8 h-8 text-purple-300" />
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-900/10 p-6 rounded-lg border border-orange-200 dark:border-orange-700">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 dark:text-gray-400">Active Alerts</p>
              <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{activeAlerts}</p>
            </div>
            <Calendar className="w-8 h-8 text-orange-300" />
          </div>
        </div>
      </div>

      {/* Charts and Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        {/* Score Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            📈 Formulation Score Distribution
          </h2>

          <div className="space-y-4">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Excellent (90-100)</span>
                <span className="text-sm font-bold text-green-600 dark:text-green-400">{scoreDistribution.excellent}</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-500"
                  style={{
                    width: `${formulations.length > 0 ? (scoreDistribution.excellent / formulations.length) * 100 : 0}%`
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Good (75-89)</span>
                <span className="text-sm font-bold text-blue-600 dark:text-blue-400">{scoreDistribution.good}</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-blue-500"
                  style={{
                    width: `${formulations.length > 0 ? (scoreDistribution.good / formulations.length) * 100 : 0}%`
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Fair (60-74)</span>
                <span className="text-sm font-bold text-yellow-600 dark:text-yellow-400">{scoreDistribution.fair}</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-yellow-500"
                  style={{
                    width: `${formulations.length > 0 ? (scoreDistribution.fair / formulations.length) * 100 : 0}%`
                  }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Poor (&lt;60)</span>
                <span className="text-sm font-bold text-red-600 dark:text-red-400">{scoreDistribution.poor}</span>
              </div>
              <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                <div
                  className="h-full bg-red-500"
                  style={{
                    width: `${formulations.length > 0 ? (scoreDistribution.poor / formulations.length) * 100 : 0}%`
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Species Distribution */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            🐔 Species Distribution
          </h2>

          <div className="space-y-3">
            {Object.entries(speciesDistribution).length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">No formulations created yet</p>
            ) : (
              Object.entries(speciesDistribution).map(([species, count]) => (
                <div key={species} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                  <span className="font-medium text-gray-900 dark:text-white">{species}</span>
                  <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-3 py-1 rounded-full text-sm font-medium">
                    {count}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Formulations */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            📋 Recent Formulations
          </h2>

          {formulations.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No formulations yet</p>
          ) : (
            <div className="space-y-3">
              {formulations.slice(0, 5).map(f => (
                <div
                  key={f.id}
                  className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded border-l-4 border-blue-500"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{f.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">{f.species} - {f.stage}</p>
                    </div>
                    <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 rounded text-xs font-medium">
                      {f.nutritional_score}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Price Entries */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
            💰 Recent Price Entries
          </h2>

          {recentPrices.length === 0 ? (
            <p className="text-gray-500 dark:text-gray-400 text-center py-8">No prices tracked yet</p>
          ) : (
            <div className="space-y-3">
              {recentPrices.map(p => (
                <div
                  key={p.id}
                  className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded border-l-4 border-green-500"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900 dark:text-white">{p.ingredient_id}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {new Date(p.date).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-2 py-1 rounded text-xs font-medium">
                      ₹{p.price_per_mt.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Analytics;
