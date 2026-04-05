import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Trash2 } from 'lucide-react';
import { useFormulationStore } from '../store/useFormulationStore';

const Formulations = () => {
  const { formulations, deleteFormulation } = useFormulationStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSpecies, setSelectedSpecies] = useState('');

  const filteredFormulations = formulations.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         f.stage.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSpecies = !selectedSpecies || f.species === selectedSpecies;
    return matchesSearch && matchesSpecies;
  });

  const uniqueSpecies = Array.from(new Set(formulations.map(f => f.species))).sort();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            📋 Formulation Manager
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Manage and organize your feed formulations
          </p>
        </div>
        <Link
          to="/calculator"
          className="px-4 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium flex items-center gap-2 transition-colors"
        >
          <Plus size={20} />
          New Formulation
        </Link>
      </div>

      {/* Search and Filters */}
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 mb-6">
        <div className="flex flex-col md:flex-row items-center gap-4">
          <div className="flex-1 w-full relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search by name or stage..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <select
            value={selectedSpecies}
            onChange={(e) => setSelectedSpecies(e.target.value)}
            className="px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">All Species</option>
            {uniqueSpecies.map(species => (
              <option key={species} value={species}>
                {species}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Results */}
      {formulations.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-12 text-center">
          <div className="text-gray-400 dark:text-gray-500 mb-4">
            <Plus size={64} className="mx-auto opacity-50" />
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No formulations yet
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Create your first formulation to get started
          </p>
          <Link
            to="/calculator"
            className="inline-flex items-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-medium transition-colors"
          >
            <Plus size={20} />
            Create Formulation
          </Link>
        </div>
      ) : filteredFormulations.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">No formulations match your search criteria</p>
        </div>
      ) : (
        <>
          <div className="mb-4 text-sm text-gray-600 dark:text-gray-400">
            Showing {filteredFormulations.length} of {formulations.length} formulations
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFormulations.map((formulation) => (
              <Link
                key={formulation.id}
                to={`/formulations/${formulation.id}`}
                className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow overflow-hidden group"
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                      {formulation.name}
                    </h3>
                    <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                      {formulation.species} • {formulation.stage}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      if (window.confirm('Delete this formulation?')) {
                        deleteFormulation(formulation.id);
                      }
                    }}
                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                <div className="space-y-3">
                  <div className="p-3 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10 rounded">
                    <p className="text-xs text-gray-600 dark:text-gray-400">Nutritional Score</p>
                    <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                      {formulation.nutritional_score}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Ingredients</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        {formulation.ingredients.length}
                      </p>
                    </div>
                    <div className="p-2 bg-gray-50 dark:bg-gray-700/50 rounded">
                      <p className="text-xs text-gray-600 dark:text-gray-400">Cost/MT</p>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        ₹{formulation.total_cost_per_mt.toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Last updated: {new Date(formulation.updated_at).toLocaleDateString()}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
                  <span className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline">
                    View Details →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Formulations;
