import { useState } from 'react';
import { Plus, Save, AlertCircle, CheckCircle } from 'lucide-react';
import { Species } from '../types';
import { nutrients } from '../data/nutrients';
import { nrcRequirements } from '../data/nrc-requirements';
import { getNutrientStatus, calculateNutritionalScore } from '../lib/calculator';
import { useFormulationStore } from '../store/useFormulationStore';

const Calculator = () => {
  const [step, setStep] = useState(1);
  const [species, setSpecies] = useState<Species>('Broiler');
  const [stage, setStage] = useState('Starter (0-10d)');
  const [bodyWeight, setBodyWeight] = useState<number>(1.5);
  const [feedIntake, setFeedIntake] = useState<number>(50);
  const [batchSize, setBatchSize] = useState<number>(1000);
  const [formulationName, setFormulationName] = useState('');
  const [nutrientValues, setNutrientValues] = useState<Record<string, number>>({});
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

  const relevantReqs = nrcRequirements.filter(
    (req) => req.species === species && req.stage === stage
  );

  const handleNutrientChange = (nutrientId: string, value: number) => {
    setNutrientValues(prev => ({
      ...prev,
      [nutrientId]: value
    }));
  };

  const score = calculateNutritionalScore(nutrientValues, species, stage);

  const handleSaveFormulation = () => {
    if (!formulationName.trim()) {
      alert('Please enter a formulation name');
      return;
    }

    addFormulation({
      name: formulationName,
      species,
      stage,
      description: `Calculated for ${bodyWeight}kg body weight`,
      ingredients: [],
      nutrient_values: nutrientValues,
      nutritional_score: score,
      total_cost_per_mt: 0
    });

    alert('Formulation saved successfully!');
    setFormulationName('');
    setNutrientValues({});
    setStep(1);
  };

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
        🧪 Nutrition Calculator
      </h1>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-8">
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold ${
                  step >= s
                    ? 'bg-blue-500 text-white'
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`h-1 flex-1 mx-2 ${
                    step > s ? 'bg-blue-500' : 'bg-gray-200 dark:bg-gray-700'
                  }`}
                />
              )}
            </div>
          ))}
        </div>

        {step === 1 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Step 1: Animal Setup
            </h2>

            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Select Species
                </label>
                <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                  {speciesOptions.map((sp) => (
                    <button
                      key={sp}
                      onClick={() => {
                        setSpecies(sp);
                        setStage(stagesBySpecies[sp][0]);
                      }}
                      className={`p-4 rounded-lg border-2 transition-all ${
                        species === sp
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                          : 'border-gray-200 dark:border-gray-700 hover:border-blue-300'
                      }`}
                    >
                      <div className="text-center font-medium text-gray-900 dark:text-white">
                        {sp}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Select Stage
                </label>
                <select
                  value={stage}
                  onChange={(e) => setStage(e.target.value)}
                  className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                >
                  {stagesBySpecies[species].map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Body Weight (kg)
                  </label>
                  <input
                    type="number"
                    value={bodyWeight}
                    onChange={(e) => setBodyWeight(parseFloat(e.target.value) || 0)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Daily Feed Intake (g/day)
                  </label>
                  <input
                    type="number"
                    value={feedIntake}
                    onChange={(e) => setFeedIntake(parseFloat(e.target.value) || 0)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Batch Size
                  </label>
                  <input
                    type="number"
                    value={batchSize}
                    onChange={(e) => setBatchSize(parseFloat(e.target.value) || 0)}
                    className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>
              </div>
            </div>

            <div className="mt-8 flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                Next Step
              </button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Step 2: Nutrient Input
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              <strong className="text-lg">{species}</strong> - <strong className="text-lg">{stage}</strong>
              <span className="text-sm ml-4">({relevantReqs.length} nutrients to define)</span>
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {relevantReqs.slice(0, 10).map((req) => {
                const nutrient = nutrients.find(n => n.id === req.nutrient_id);
                const value = nutrientValues[req.nutrient_id] || req.optimal;

                return (
                  <div key={req.nutrient_id} className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      {nutrient?.name}
                    </label>
                    <div className="flex gap-2 items-end">
                      <input
                        type="number"
                        value={value}
                        onChange={(e) => handleNutrientChange(req.nutrient_id, parseFloat(e.target.value) || 0)}
                        className="flex-1 p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-600 text-gray-900 dark:text-white"
                      />
                      <span className="text-xs text-gray-600 dark:text-gray-400 whitespace-nowrap">{req.unit}</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      Optimal: {req.optimal} | Min: {req.min}
                    </p>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Previous
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
              >
                View Results
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-6">
              Step 3: Results & Analysis
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10 p-6 rounded-lg border border-blue-200 dark:border-blue-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">Nutritional Score</p>
                <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">{score}</p>
                <p className="text-xs text-gray-500 mt-1">out of 100</p>
              </div>
              <div className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10 p-6 rounded-lg border border-green-200 dark:border-green-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">Total Nutrients</p>
                <p className="text-3xl font-bold text-green-600 dark:text-green-400">{Object.keys(nutrientValues).length}</p>
                <p className="text-xs text-gray-500 mt-1">defined</p>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-900/10 p-6 rounded-lg border border-purple-200 dark:border-purple-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">Species</p>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{species}</p>
                <p className="text-xs text-gray-500 mt-1">{stage}</p>
              </div>
              <div className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-900/30 dark:to-orange-900/10 p-6 rounded-lg border border-orange-200 dark:border-orange-700">
                <p className="text-sm text-gray-600 dark:text-gray-400">Batch Size</p>
                <p className="text-3xl font-bold text-orange-600 dark:text-orange-400">{batchSize}</p>
                <p className="text-xs text-gray-500 mt-1">animals</p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-700 rounded-lg p-6 mb-8 border border-gray-200 dark:border-gray-600">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-500" />
                Nutrient Status Summary
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {relevantReqs.slice(0, 10).map((req) => {
                  const value = nutrientValues[req.nutrient_id] || req.optimal;
                  const status = getNutrientStatus(value, req);
                  const nutrient = nutrients.find(n => n.id === req.nutrient_id);

                  const statusColors: Record<string, string> = {
                    'OPTIMAL': 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
                    'LOW': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
                    'DEFICIENT': 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
                    'EXCESS': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
                    'TOXIC': 'bg-red-200 text-red-800 dark:bg-red-900/50 dark:text-red-300',
                    'SEVERELY_DEFICIENT': 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
                    'SLIGHTLY_EXCESS': 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                  };

                  return (
                    <div key={req.nutrient_id} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{nutrient?.name}</p>
                        <p className="text-xs text-gray-500">{value} {req.unit}</p>
                      </div>
                      <span className={`px-3 py-1 rounded text-sm font-medium ${statusColors[status]}`}>
                        {status}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-6 mb-8">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                <Save className="w-5 h-5" />
                Save This Formulation
              </h3>
              <input
                type="text"
                placeholder="Enter formulation name (e.g., Broiler Starter Mix 1)"
                value={formulationName}
                onChange={(e) => setFormulationName(e.target.value)}
                className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white mb-4"
              />
            </div>

            <div className="mt-8 flex justify-between gap-4">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Previous
              </button>
              <button
                onClick={handleSaveFormulation}
                className="px-6 py-3 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium transition-colors flex items-center gap-2"
              >
                <Save className="w-5 h-5" />
                Save Formulation
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Calculator;
