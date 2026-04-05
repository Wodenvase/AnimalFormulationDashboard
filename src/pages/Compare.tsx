import { useState } from 'react';
import { Scale, X } from 'lucide-react';
import { useFormulationStore } from '../store/useFormulationStore';
import { nutrients } from '../data/nutrients';
import { nrcRequirements } from '../data/nrc-requirements';

const Compare = () => {
  const { formulations } = useFormulationStore();
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const selectedFormulations = selectedIds
    .map(id => formulations.find(f => f.id === id))
    .filter(Boolean);

  const handleSelectFormulation = (id: string) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(sid => sid !== id));
    } else if (selectedIds.length < 3) {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const nutrientComparison = selectedFormulations.length > 0
    ? nrcRequirements
      .filter(req => req.species === selectedFormulations[0].species && req.stage === selectedFormulations[0].stage)
      .slice(0, 10)
    : [];

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        ⚖️ Compare Formulations
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-8">
        Side-by-side comparison of up to 3 formulations
      </p>

      {/* Selection Panel */}
      {formulations.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-12 text-center">
          <Scale className="w-12 h-12 mx-auto text-gray-400 mb-4" />
          <p className="text-gray-600 dark:text-gray-400">No formulations saved yet</p>
          <p className="text-sm text-gray-500 mt-2">Create formulations using the Calculator or Composer to compare them</p>
        </div>
      ) : (
        <>
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 mb-8">
            <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
              Select Formulations to Compare
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {formulations.map(formulation => (
                <button
                  key={formulation.id}
                  onClick={() => handleSelectFormulation(formulation.id)}
                  className={`p-4 rounded-lg border-2 transition-all text-left ${
                    selectedIds.includes(formulation.id)
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/30'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  } ${selectedIds.length >= 3 && !selectedIds.includes(formulation.id) ? 'opacity-50 cursor-not-allowed' : ''}`}
                  disabled={selectedIds.length >= 3 && !selectedIds.includes(formulation.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 dark:text-white">{formulation.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        {formulation.species} - {formulation.stage}
                      </p>
                      <p className="text-sm font-semibold text-blue-600 dark:text-blue-400 mt-2">
                        Score: {formulation.nutritional_score}
                      </p>
                    </div>
                    {selectedIds.includes(formulation.id) && (
                      <div className="w-6 h-6 rounded-full bg-blue-500 flex items-center justify-center text-white text-sm flex-shrink-0">
                        ✓
                      </div>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Comparison Results */}
          {selectedFormulations.length > 0 && (
            <>
              <div className="grid grid-cols-3 gap-4 mb-8">
                {selectedFormulations.map((f, idx) => (
                  <div key={f.id} className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <p className="text-sm text-gray-600 dark:text-gray-400">Formulation {idx + 1}</p>
                        <p className="font-semibold text-gray-900 dark:text-white">{f.name}</p>
                      </div>
                      <button
                        onClick={() => setSelectedIds(selectedIds.filter(id => id !== f.id))}
                        className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                      >
                        <X size={18} />
                      </button>
                    </div>

                    <div className="space-y-3">
                      <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Species</p>
                        <p className="font-medium text-gray-900 dark:text-white">{f.species}</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Stage</p>
                        <p className="font-medium text-gray-900 dark:text-white">{f.stage}</p>
                      </div>
                      <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Nutritional Score</p>
                        <p className="font-bold text-blue-600 dark:text-blue-400 text-lg">{f.nutritional_score}/100</p>
                      </div>
                      <div className="p-3 bg-gray-50 dark:bg-gray-700/50 rounded">
                        <p className="text-xs text-gray-600 dark:text-gray-400">Ingredients</p>
                        <p className="font-medium text-gray-900 dark:text-white">{f.ingredients.length}</p>
                      </div>
                    </div>
                  </div>
                ))}
                {/* Placeholder for third column if less than 3 selected */}
                {selectedFormulations.length < 3 &&
                  Array(3 - selectedFormulations.length)
                    .fill(0)
                    .map((_, idx) => (
                      <div key={`placeholder-${idx}`} className="bg-gray-50 dark:bg-gray-700/30 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 p-6 flex items-center justify-center">
                        <p className="text-gray-500 text-sm">Select a formulation</p>
                      </div>
                    ))
                }
              </div>

              {/* Nutrient Comparison */}
              {selectedFormulations.length > 0 && (
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
                  <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                    Nutrient Comparison
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 dark:border-gray-700">
                          <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Nutrient</th>
                          <th className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">Requirement</th>
                          {selectedFormulations.map((f, idx) => (
                            <th key={f.id} className="text-left py-3 px-4 font-medium text-gray-700 dark:text-gray-300">
                              F{idx + 1}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {nutrientComparison.map(req => {
                          const nutrient = nutrients.find(n => n.id === req.nutrient_id);
                          return (
                            <tr key={req.nutrient_id} className="border-b border-gray-100 dark:border-gray-700">
                              <td className="py-3 px-4 text-gray-900 dark:text-white">{nutrient?.name}</td>
                              <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{req.optimal} {req.unit}</td>
                              {selectedFormulations.map(f => {
                                const value = f.nutrient_values[req.nutrient_id] || 0;
                                const diff = value - req.optimal;
                                const isOptimal = diff >= -1 && diff <= 1;

                                return (
                                  <td
                                    key={f.id}
                                    className={`py-3 px-4 font-medium ${
                                      isOptimal
                                        ? 'text-green-600 dark:text-green-400'
                                        : diff > 0
                                        ? 'text-orange-600 dark:text-orange-400'
                                        : 'text-red-600 dark:text-red-400'
                                    }`}
                                  >
                                    {value.toFixed(2)}
                                  </td>
                                );
                              })}
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
};

export default Compare;
