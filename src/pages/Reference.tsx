import { useState } from 'react';
import { nutrients } from '../data/nutrients';
import { Search, ChevronDown, ChevronUp } from 'lucide-react';

interface ExpandedNutrients {
  [key: string]: boolean;
}

const Reference = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedNutrients, setExpandedNutrients] = useState<ExpandedNutrients>({});
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Get unique categories
  const categories = Array.from(new Set(nutrients.map(n => n.category))).sort();

  // Category to display name
  const categoryLabels: { [key: string]: string } = {
    vitamin: '💊 Vitamins',
    mineral: '⛏️ Minerals',
    amino_acid: '🧬 Amino Acids',
    fatty_acid: '🧴 Fatty Acids',
    energy: '⚡ Energy'
  };

  // Category descriptions
  const categoryDescriptions: { [key: string]: string } = {
    vitamin: 'Essential organic compounds required in small amounts for normal metabolic functions, vision, immune response, and bone health.',
    mineral: 'Inorganic elements essential for bone formation, enzyme function, nerve transmission, and metabolic regulation.',
    amino_acid: 'Organic compounds that form proteins and support muscle development, immune function, and tissue repair.',
    fatty_acid: 'Long-chain hydrocarbons important for energy, cell membrane structure, and hormone production.',
    energy: 'Macronutrient providing calories for growth and metabolic processes.'
  };

  // Filter nutrients
  const filteredNutrients = nutrients.filter(nutrient => {
    const matchesSearch = nutrient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         nutrient.chemical_symbol.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = !selectedCategory || nutrient.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  // Group filtered nutrients by category
  const groupedNutrients = categories.reduce((acc, cat) => {
    acc[cat] = filteredNutrients.filter(n => n.category === cat);
    return acc;
  }, {} as { [key: string]: typeof nutrients });

  const toggleExpanded = (id: string) => {
    setExpandedNutrients(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
          📚 Nutrient Reference Database
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Complete repository of 60+ nutrients with detailed information on functions, deficiency symptoms, and toxicity thresholds.
        </p>
      </div>

      {/* Search and Filters */}
      <div className="mb-8 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search nutrients by name or chemical symbol..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              selectedCategory === null
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
            }`}
          >
            All Categories
          </button>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg font-medium transition ${
                selectedCategory === cat
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 hover:bg-gray-300 dark:hover:bg-gray-600'
              }`}
            >
              {categoryLabels[cat] || cat}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="space-y-8">
        {categories.map(category => {
          const categoryNutrients = groupedNutrients[category];
          if (categoryNutrients.length === 0) return null;

          return (
            <div
              key={category}
              className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden border border-gray-200 dark:border-gray-700"
            >
              {/* Category Header */}
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
                <h2 className="text-2xl font-bold text-white mb-2">
                  {categoryLabels[category] || category}
                </h2>
                <p className="text-blue-100">
                  {categoryDescriptions[category]}
                </p>
                <p className="text-blue-100 text-sm mt-2">
                  {categoryNutrients.length} nutrient{categoryNutrients.length !== 1 ? 's' : ''} in this category
                </p>
              </div>

              {/* Nutrients List */}
              <div className="divide-y divide-gray-200 dark:divide-gray-700">
                {categoryNutrients.map((nutrient) => (
                  <div key={nutrient.id} className="p-6 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition">
                    <button
                      onClick={() => toggleExpanded(nutrient.id)}
                      className="w-full text-left flex items-center gap-4 focus:outline-none focus:ring-2 focus:ring-blue-500 rounded px-2 py-1"
                    >
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          {nutrient.name}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          {nutrient.chemical_symbol} • {nutrient.unit}
                        </p>
                      </div>
                      {expandedNutrients[nutrient.id] ? (
                        <ChevronUp className="w-5 h-5 text-blue-500" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </button>

                    {/* Expanded Details */}
                    {expandedNutrients[nutrient.id] && (
                      <div className="mt-4 pl-4 space-y-4 border-l-2 border-blue-300">
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Function & Role</h4>
                          <p className="text-gray-700 dark:text-gray-300">
                            {nutrient.function_description}
                          </p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <div>
                            <h4 className="font-semibold text-red-600 dark:text-red-400 mb-2">⚠️ Deficiency Symptoms</h4>
                            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                              {nutrient.deficiency_symptoms.split(',').map((symptom, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-red-500 mt-1">•</span>
                                  <span>{symptom.trim()}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div>
                            <h4 className="font-semibold text-orange-600 dark:text-orange-400 mb-2">☠️ Toxicity Symptoms</h4>
                            <ul className="text-sm text-gray-700 dark:text-gray-300 space-y-1">
                              {nutrient.toxicity_symptoms.split(',').map((symptom, idx) => (
                                <li key={idx} className="flex items-start gap-2">
                                  <span className="text-orange-500 mt-1">•</span>
                                  <span>{symptom.trim()}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-gray-100 dark:bg-gray-700/50 p-4 rounded">
                          <div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">CAS Number</p>
                            <p className="font-mono text-sm text-gray-900 dark:text-white">{nutrient.cas_number}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">Solubility</p>
                            <p className="font-medium text-sm text-gray-900 dark:text-white capitalize">{nutrient.solubility}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">Toxicity Threshold</p>
                            <p className="font-mono text-sm text-gray-900 dark:text-white">{nutrient.toxicity_threshold.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-xs text-gray-600 dark:text-gray-400">Unit</p>
                            <p className="font-mono text-sm text-gray-900 dark:text-white">{nutrient.unit}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Empty State */}
      {Object.values(groupedNutrients).every(arr => arr.length === 0) && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            No nutrients found matching your search criteria.
          </p>
        </div>
      )}
    </div>
  );
};

export default Reference;
