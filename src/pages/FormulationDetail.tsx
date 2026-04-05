import { useParams, Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useFormulationStore } from '../store/useFormulationStore';

const FormulationDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { getFormulation } = useFormulationStore();
  const formulation = id ? getFormulation(id) : null;

  if (!formulation) {
    return (
      <div className="p-8">
        <Link to="/formulations" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-6">
          <ArrowLeft size={20} />
          Back to Formulations
        </Link>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-12 text-center">
          <p className="text-gray-600 dark:text-gray-400">Formulation not found</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <Link to="/formulations" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-6">
        <ArrowLeft size={20} />
        Back to Formulations
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
        {formulation.name}
      </h1>
      <p className="text-gray-600 dark:text-gray-400 mb-6">
        {formulation.species} - {formulation.stage}
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Cost</div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            ${formulation.total_cost_per_mt}/MT
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Nutritional Score</div>
          <div className="text-3xl font-bold text-green-600 dark:text-green-400">
            {formulation.nutritional_score}
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
          <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Ingredients</div>
          <div className="text-3xl font-bold text-gray-900 dark:text-white">
            {formulation.ingredients.length}
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg shadow border border-gray-200 dark:border-gray-700 p-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
          Ingredient Composition
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Full formulation details will be displayed here
        </p>
      </div>
    </div>
  );
};

export default FormulationDetail;
