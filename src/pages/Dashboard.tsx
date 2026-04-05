import { Link } from 'react-router-dom';
import { Plus, TrendingUp, Package, AlertCircle, DollarSign } from 'lucide-react';
import { useFormulationStore } from '../store/useFormulationStore';
import { usePriceStore } from '../store/usePriceStore';
import { useAlertStore } from '../store/useAlertStore';

const Dashboard = () => {
  const { formulations } = useFormulationStore();
  const { prices } = usePriceStore();
  const { getActiveAlerts } = useAlertStore();

  const activeAlerts = getActiveAlerts();

  const trackedIngredients = new Set(prices.map(p => p.ingredient_id));
  const avgScore = formulations.length > 0
    ? Math.round(formulations.reduce((sum, f) => sum + f.nutritional_score, 0) / formulations.length)
    : 0;

  const recentFormulations = formulations
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 5);

  const kpis = [
    {
      label: 'Saved Formulations',
      value: formulations.length,
      icon: Package,
      trend: '+2',
      color: 'bg-blue-500'
    },
    {
      label: 'Tracked Ingredients',
      value: trackedIngredients.size,
      icon: DollarSign,
      trend: '+3',
      color: 'bg-green-500'
    },
    {
      label: 'Active Price Alerts',
      value: activeAlerts.length,
      icon: AlertCircle,
      trend: '0',
      color: 'bg-orange-500'
    },
    {
      label: 'Avg Nutritional Score',
      value: avgScore,
      icon: TrendingUp,
      trend: '+5',
      color: 'bg-purple-500'
    }
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Animal Feed Nutrition Dashboard
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Monitor formulations, track ingredient prices, and optimize nutrition
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`${kpi.color} p-3 rounded-lg`}>
                  <Icon className="text-white" size={24} />
                </div>
                <span className={`text-sm font-medium ${
                  kpi.trend.startsWith('+') ? 'text-green-600' : 'text-gray-600'
                }`}>
                  {kpi.trend}
                </span>
              </div>
              <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                {kpi.value}
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">{kpi.label}</div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Recent Formulations
          </h2>
          {recentFormulations.length > 0 ? (
            <div className="space-y-3">
              {recentFormulations.map((formulation) => (
                <Link
                  key={formulation.id}
                  to={`/formulations/${formulation.id}`}
                  className="block p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {formulation.name}
                    </h3>
                    <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
                      ${formulation.total_cost_per_mt}/MT
                    </span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span>{formulation.species} - {formulation.stage}</span>
                    <span className="flex items-center gap-1">
                      Score: <strong className="text-green-600">{formulation.nutritional_score}</strong>
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500 dark:text-gray-400">
              <Package size={48} className="mx-auto mb-4 opacity-50" />
              <p>No formulations yet</p>
              <Link
                to="/calculator"
                className="inline-block mt-4 text-blue-600 dark:text-blue-400 hover:underline"
              >
                Create your first formulation
              </Link>
            </div>
          )}
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 gap-3">
            <Link
              to="/calculator"
              className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-colors group"
            >
              <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-900/30 group-hover:bg-blue-500 transition-colors">
                <Plus className="text-blue-600 dark:text-blue-400 group-hover:text-white" size={20} />
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">New Formulation</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Start dose calculator
                </div>
              </div>
            </Link>

            <Link
              to="/prices"
              className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-green-500 dark:hover:border-green-400 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors group"
            >
              <div className="p-2 rounded-lg bg-green-100 dark:bg-green-900/30 group-hover:bg-green-500 transition-colors">
                <DollarSign className="text-green-600 dark:text-green-400 group-hover:text-white" size={20} />
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Log Price</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Track ingredient costs
                </div>
              </div>
            </Link>

            <Link
              to="/composer"
              className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 hover:border-purple-500 dark:hover:border-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 transition-colors group"
            >
              <div className="p-2 rounded-lg bg-purple-100 dark:bg-purple-900/30 group-hover:bg-purple-500 transition-colors">
                <Package className="text-purple-600 dark:text-purple-400 group-hover:text-white" size={20} />
              </div>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">Compose Feed</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Build custom formulas
                </div>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {activeAlerts.length > 0 && (
        <div className="bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800 rounded-lg p-4">
          <div className="flex items-center gap-2 text-orange-800 dark:text-orange-300 mb-2">
            <AlertCircle size={20} />
            <h3 className="font-semibold">Active Price Alerts ({activeAlerts.length})</h3>
          </div>
          <p className="text-sm text-orange-700 dark:text-orange-400">
            Some ingredient prices have crossed your alert thresholds.
            <Link to="/prices" className="underline ml-1">View details</Link>
          </p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
