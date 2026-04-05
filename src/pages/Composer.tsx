import { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';
import { Species } from '../types';
import { ingredients } from '../data/ingredients';
import { nrcRequirements } from '../data/nrc-requirements';
import { useFormulationStore } from '../store/useFormulationStore';

interface SelectedIngredient {
  ingredient_id: string;
  inclusion_pct: number;
}

const Composer = () => {
  const [species, setSpecies] = useState<Species>('Broiler');
  const [stage, setStage] = useState('Starter (0-10d)');
  const [selectedIngredients, setSelectedIngredients] = useState<SelectedIngredient[]>([]);
  const [formulationName, setFormulationName] = useState('');
  const { addFormulation } = useFormulationStore();

  const speciesOptions: Species[] = [
    'Broiler', 'Layer', 'Turkey', 'Swine', 'Dairy Cattle',
    'Beef Cattle', 'Sheep', 'Tilapia', 'Salmon', 'Shrimp'
  ];

  const stagesBySpecies: Record<Species, string[]> = {
    'Broiler': ['Starter (0-10d)', 'Grower (11-24d)', 'Finisher (25-42d)'],
    'Layer': ['Pullet', 'Peak Lay', 'Late Lay'],
    'Turkey': ['Starter', 'Grower', 'Finisher'],
    'Swine': ['Piglet (<10kg)', 'Grower (10-50kg)', 'Finisher (50-110kg)', 'Gestating Sow', 'Lactating Sow'],
    'Dairy Cattle': ['Calf', 'Heifer', 'Lactating', 'Dry Cow'],
    'Beef Cattle': ['Calf', 'Stocker', 'Finishing'],
    'Sheep': ['Lamb', 'Ewe (maintenance)', 'Ewe (lactating)'],
    'Tilapia': ['Fry', 'Fingerling', 'Grow-out'],
    'Salmon': ['Smolt', 'Grow-out', 'Broodstock'],
    'Shrimp': ['Post-larvae', 'Juvenile', 'Grow-out']
  };

  const totalInclusion = selectedIngredients.reduce((sum, ing) => sum + ing.inclusion_pct, 0);

  const calculateNutrientProfile = () => {
    const profile: Record<string, number> = {};
    selectedIngredients.forEach(si => {
      const ingredient = ingredients.find(i => i.id === si.ingredient_id);
      if (ingredient) {
        Object.entries(ingredient.nutrients).forEach(([nutrientId, value]) => {
          profile[nutrientId] = (profile[nutrientId] || 0) + (value * si.inclusion_pct / 100);
        });
      }
    });
    return profile;
  };

  const calculateTotalCost = () => {
    return selectedIngredients.reduce((sum, si) => {
      const ingredient = ingredients.find(i => i.id === si.ingredient_id);
      return sum + (ingredient ? ingredient.energy_kcal_kg * si.inclusion_pct / 100 : 0);
    }, 0);
  };

  const nutrientProfile = calculateNutrientProfile();
  const relevantReqs = nrcRequirements.filter(
    (req) => req.species === species && req.stage === stage
  );

  const handleAddIngredient = () => {
    if (selectedIngredients.length < ingredients.length) {
      const availableIngredientIds = ingredients.filter(
        i => !selectedIngredients.find(si => si.ingredient_id === i.id)
      ).map(i => i.id);

      if (availableIngredientIds.length > 0) {
        setSelectedIngredients([
          ...selectedIngredients,
          { ingredient_id: availableIngredientIds[0], inclusion_pct: 10 }
        ]);
      }
    }
  };

  const handleRemoveIngredient = (index: number) => {
    setSelectedIngredients(selectedIngredients.filter((_, i) => i !== index));
  };

  const handleUpdateIngredient = (index: number, inclusion_pct: number) => {
    const newIngredients = [...selectedIngredients];
    newIngredients[index].inclusion_pct = Math.min(100, Math.max(0, inclusion_pct));
    setSelectedIngredients(newIngredients);
  };

  const handleUpdateIngredientId = (index: number, ingredient_id: string) => {
    const newIngredients = [...selectedIngredients];
    newIngredients[index].ingredient_id = ingredient_id;
    setSelectedIngredients(newIngredients);
  };

  const handleSaveFormulation = () => {
    if (!formulationName.trim()) {
      alert('Please enter a formulation name');
      return;
    }
    if (selectedIngredients.length === 0) {
      alert('Please add at least one ingredient');
      return;
    }

    const totalCost = calculateTotalCost();
    addFormulation({
      name: formulationName,
      species,
      stage,
      ingredients: selectedIngredients,
      nutrient_values: nutrientProfile,
      nutritional_score: 75,
      total_cost_per_mt: totalCost
    });

    alert('Formulation saved successfully!');
    setFormulationName('');
    setSelectedIngredients([]);
  };

  const usedIngredientIds = selectedIngredients.map(si => si.ingredient_id);
  const availableIngredients = ingredients.filter(i => !usedIngredientIds.includes(i.id));

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        🌾 Ingredient Composer
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Build custom feed formulations by selecting and blending ingredients
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Setup</h2>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Species
                </label>
                <select
                  value={species}
                  onChange={(e) => {
                    setSpecies(e.target.value as Species);
                    setStage(stagesBySpecies[e.target.value as Species][0]);
                  }}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {speciesOptions.map(sp => (
                    <option key={sp} value={sp}>{sp}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Stage
                </label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {stagesBySpecies[species].map(st => (
                    <option key={st} value={st}>{st}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Formulation Name
                </label>
                <input
                  type="text"
                  value={formulationName}
                  onChange={(e) => setFormulationName(e.target.value)}
                  placeholder="e.g., Premium Broiler Mix"
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
              Blend Summary
            </h3>
            <div className="space-y-3">
              <div className={`p-3 rounded-lg ${
                totalInclusion === 100 ? 'bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-700' :
                totalInclusion > 100 ? 'bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-700' :
                'bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700'
              }`}>
                <p className="text-xs text-gray-600 dark:text-gray-400">Total Inclusion</p>
                <p className={`text-2xl font-bold ${
                  totalInclusion === 100 ? 'text-green-600 dark:text-green-400' :
                  totalInclusion > 100 ? 'text-red-600 dark:text-red-400' :
                  'text-yellow-600 dark:text-yellow-400'
                }`}>{totalInclusion.toFixed(1)}%</p>
              </div>
              <p className="text-xs text-gray-500">
                {selectedIngredients.length} ingredient{selectedIngredients.length !== 1 ? 's' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Ingredients Section */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Selected Ingredients</h2>
              <button
                onClick={handleAddIngredient}
                disabled={availableIngredients.length === 0}
                className="px-3 py-2 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400 text-white rounded-lg font-medium text-sm flex items-center gap-2 transition-colors"
              >
                <Plus size={16} />
                Add
              </button>
            </div>

            {selectedIngredients.length === 0 ? (
              <p className="text-gray-500 dark:text-gray-400 text-center py-8">
                Click "Add" to start adding ingredients to your formulation
              </p>
            ) : (
              <div className="space-y-3">
                {selectedIngredients.map((si, idx) => {
                  const ingredient = ingredients.find(i => i.id === si.ingredient_id);
                  const notSelected = usedIngredientIds.filter((id, i) => i !== idx);

                  return (
                    <div key={idx} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg flex gap-3 items-end">
                      <div className="flex-1">
                        <select
                          value={si.ingredient_id}
                          onChange={(e) => handleUpdateIngredientId(idx, e.target.value)}
                          className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-sm mb-2"
                        >
                          {ingredient && (
                            <option value={si.ingredient_id}>{ingredient.name}</option>
                          )}
                          {availableIngredients.map(ing => (
                            <option key={ing.id} value={ing.id}>{ing.name}</option>
                          ))}
                        </select>
                        <div className="flex gap-2 items-center text-xs text-gray-600 dark:text-gray-400">
                          <span>DM: {ingredient?.dry_matter_pct}%</span>
                          <span>•</span>
                          <span>ME: {ingredient?.energy_kcal_kg} kcal/kg</span>
                        </div>
                      </div>
                      <div>
                        <input
                          type="number"
                          value={si.inclusion_pct}
                          onChange={(e) => handleUpdateIngredient(idx, parseFloat(e.target.value) || 0)}
                          min="0"
                          max="100"
                          className="w-20 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-white text-right"
                        />
                        <p className="text-xs text-gray-500 text-right mt-1">%</p>
                      </div>
                      <button
                        onClick={() => handleRemoveIngredient(idx)}
                        className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Nutrient Matrix */}
          {selectedIngredients.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Nutrient Profile</h2>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {relevantReqs.slice(0, 8).map(req => {
                  const value = nutrientProfile[req.nutrient_id] || 0;
                  const compliance = (value / req.optimal) * 100;

                  return (
                    <div key={req.nutrient_id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                      <div className="text-sm font-medium text-gray-900 dark:text-white flex-1">
                        {req.nutrient_id}
                      </div>
                      <div className="text-right">
                        <p className="text-sm text-gray-900 dark:text-white">
                          {value.toFixed(2)} / {req.optimal} {req.unit}
                        </p>
                        <div className="w-24 h-2 bg-gray-300 dark:bg-gray-600 rounded mt-1 overflow-hidden">
                          <div
                            className={`h-full ${
                              compliance >= 95 && compliance <= 105 ? 'bg-green-500' :
                              compliance > 105 ? 'bg-red-500' : 'bg-orange-500'
                            }`}
                            style={{ width: `${Math.min(100, compliance)}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {selectedIngredients.length > 0 && (
            <button
              onClick={handleSaveFormulation}
              className="mt-6 w-full px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium flex items-center justify-center gap-2 transition-colors"
            >
              <Save size={20} />
              Save Formulation
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Composer;
