import { useState, useEffect } from 'react';
import { TrendingUp, TrendingDown, Plus, AlertCircle, Bell, RefreshCw } from 'lucide-react';
import { usePriceStore } from '../store/usePriceStore';
import { useAlertStore } from '../store/useAlertStore';
import { ingredients } from '../data/ingredients';
import { getPriceChangeOverPeriod } from '../lib/prices';
import { fetchCommodityPricesFromAPI } from '../lib/commodities-api';

const Prices = () => {
  const { prices, addPrice, bulkAddPrices } = usePriceStore();
  const { alerts, addAlert, removeAlert } = useAlertStore();
  const [showForm, setShowForm] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    ingredient_id: ingredients[0]?.id || '',
    price_per_mt: 0,
    market: 'Local',
    notes: ''
  });

  // Load commodity prices on first visit
  useEffect(() => {
    const loadCommodityPrices = async () => {
      // Only load if no prices exist yet
      if (prices.length === 0) {
        setIsLoading(true);
        try {
          const commodityPrices = await fetchCommodityPricesFromAPI();
          if (commodityPrices.length > 0) {
            // Convert API response to price entries
            const priceEntries = commodityPrices.map(cp => ({
              ingredient_id: cp.ingredient_id,
              price_per_mt: cp.price_per_mt,
              market: cp.market,
              notes: `${cp.source} - API Import`
            }));
            bulkAddPrices(priceEntries);
          }
        } catch (error) {
          console.error('Failed to load commodity prices:', error);
        } finally {
          setIsLoading(false);
        }
      }
    };

    loadCommodityPrices();
  }, []);

  const handleAddPrice = (e: React.FormEvent) => {
    e.preventDefault();
    addPrice({
      ingredient_id: formData.ingredient_id,
      price_per_mt: formData.price_per_mt,
      market: formData.market,
      notes: formData.notes
    });
    setFormData({ ingredient_id: ingredients[0]?.id || '', price_per_mt: 0, market: 'Local', notes: '' });
    setShowForm(false);
  };

  const ingredientPrices = ingredients.map(ingredient => {
    const ingredientPrices = prices.filter(p => p.ingredient_id === ingredient.id);
    const latestPrice = ingredientPrices.length > 0
      ? ingredientPrices.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())[0]
      : null;
    const change = ingredientPrices.length > 1 ? getPriceChangeOverPeriod(ingredientPrices, 7) : null;
    const alert = alerts.find(a => a.ingredient_id === ingredient.id && a.is_active);

    return { ingredient, latestPrice, change, alert, prices: ingredientPrices };
  }).filter(ip => ip.latestPrice || ip.prices.length > 0);

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            💰 Commodity Price Tracker
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Track ingredient prices from commodity APIs, set alerts, and analyze market trends
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              setIsLoading(true);
              try {
                const commodityPrices = await fetchCommodityPricesFromAPI();
                if (commodityPrices.length > 0) {
                  const priceEntries = commodityPrices.map(cp => ({
                    ingredient_id: cp.ingredient_id,
                    price_per_mt: cp.price_per_mt,
                    market: cp.market,
                    notes: `${cp.source} - API Import`
                  }));
                  bulkAddPrices(priceEntries);
                  alert(`✅ Loaded ${commodityPrices.length} commodity prices`);
                }
              } catch (error) {
                console.error('Failed to reload prices:', error);
                alert('❌ Failed to load commodity prices');
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading}
            className="px-4 py-2 bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <RefreshCw size={20} className={isLoading ? 'animate-spin' : ''} />
            Refresh Commodities
          </button>
          <button
            onClick={() => setShowForm(!showForm)}
            className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
          >
            <Plus size={20} />
            Add Price Entry
          </button>
        </div>
      </div>

      {isLoading && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-700 rounded-lg p-4 mb-6 flex items-center gap-2">
          <RefreshCw className="w-5 h-5 animate-spin text-blue-600" />
          <p className="text-blue-700 dark:text-blue-400">Loading commodity prices from API...</p>
        </div>
      )}

      {showForm && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 mb-8">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">Record New Price</h2>
          <form onSubmit={handleAddPrice} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Ingredient
                </label>
                <select
                  value={formData.ingredient_id}
                  onChange={(e) => setFormData({ ...formData, ingredient_id: e.target.value })}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {ingredients.map(ing => (
                    <option key={ing.id} value={ing.id}>{ing.name}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Price per MT
                </label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.price_per_mt}
                  onChange={(e) => setFormData({ ...formData, price_per_mt: parseFloat(e.target.value) || 0 })}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Market
                </label>
                <select
                  value={formData.market}
                  onChange={(e) => setFormData({ ...formData, market: e.target.value })}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  <option>Local</option>
                  <option>Regional</option>
                  <option>National</option>
                  <option>International</option>
                </select>
              </div>
              <div className="flex items-end gap-2">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors"
                >
                  Add
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {ingredientPrices.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-4">No price entries yet</p>
          <p className="text-sm text-gray-500">Click "Add Price Entry" to start tracking ingredient prices</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ingredientPrices.map(({ ingredient, latestPrice, change, alert }) => (
            <div
              key={ingredient.id}
              className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {ingredient.name}
                  </h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {ingredient.category}
                  </p>
                </div>
                {alert && (
                  <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded">
                    <Bell className="w-4 h-4 text-orange-600 dark:text-orange-400" />
                  </div>
                )}
              </div>

              {latestPrice && (
                <div className="mb-4">
                  <p className="text-2xl font-bold text-gray-900 dark:text-white">
                    ₹{latestPrice.price_per_mt.toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    {new Date(latestPrice.date).toLocaleDateString()}
                  </p>
                </div>
              )}

              {change && (
                <div className={`p-3 rounded-lg mb-4 flex items-center gap-2 ${
                  change.change.percentage >= 0
                    ? 'bg-red-50 dark:bg-red-900/20'
                    : 'bg-green-50 dark:bg-green-900/20'
                }`}>
                  {change.change.percentage >= 0 ? (
                    <TrendingUp className="w-4 h-4 text-red-600" />
                  ) : (
                    <TrendingDown className="w-4 h-4 text-green-600" />
                  )}
                  <div>
                    <p className={`font-semibold ${
                      change.change.percentage >= 0 ? 'text-red-700' : 'text-green-700'
                    }`}>
                      {change.change.percentage > 0 ? '+' : ''}{change.change.percentage}%
                    </p>
                    <p className="text-xs text-gray-600">Last 7 days</p>
                  </div>
                </div>
              )}

              {alert && (
                <div className="bg-orange-50 dark:bg-orange-900/20 p-3 rounded-lg mb-4 flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-orange-700 dark:text-orange-400">
                      Alert: {alert.threshold_type === 'above' ? 'Above' : 'Below'} ₹{alert.threshold_value}
                    </p>
                    <button
                      onClick={() => removeAlert(alert.id)}
                      className="text-xs text-orange-600 hover:text-orange-700 underline mt-1"
                    >
                      Remove alert
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-2">
                <p className="text-xs text-gray-600 dark:text-gray-400">
                  Entries recorded: {ingredientPrices.length}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Prices;
