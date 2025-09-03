import React from 'react';
import { motion } from 'framer-motion';
import { Prospect } from '../../types';

interface ProspectsTableProps {
  prospects: Prospect[];
}

const getStatusColor = (status: string) => {
  switch (status) {
    case 'nouveau':
      return 'bg-purple-100 text-purple-800';
    case 'contacté':
      return 'bg-blue-100 text-blue-800';
    case 'rdv_planifié':
      return 'bg-yellow-100 text-yellow-800';
    case 'visite_effectuée':
      return 'bg-orange-100 text-orange-800';
    case 'devis_envoyé':
      return 'bg-indigo-100 text-indigo-800';
    case 'converti':
      return 'bg-green-100 text-green-800';
    case 'perdu':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

const formatStatus = (status: string) => {
  switch (status) {
    case 'nouveau':
      return 'Nouveau';
    case 'contacté':
      return 'Contacté';
    case 'rdv_planifié':
      return 'RDV planifié';
    case 'visite_effectuée':
      return 'Visite effectuée';
    case 'devis_envoyé':
      return 'Devis envoyé';
    case 'converti':
      return 'Converti';
    case 'perdu':
      return 'Perdu';
    default:
      return status;
  }
};

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleDateString('fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
};

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(value);
};

const ProspectsTable: React.FC<ProspectsTableProps> = ({ prospects }) => {
  return (
    <motion.div
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.4 }}
    >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Prospects récents</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Suivez vos opportunités commerciales</p>
        </div>
        <button className="bg-blue-50 hover:bg-blue-100 text-blue-600 text-sm font-medium py-2 px-3 rounded-lg transition-colors duration-200">
          Tous les prospects
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
          <thead>
            <tr>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Nom
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Adresse
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Contact
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Statut
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Date création
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Valeur potentielle
              </th>
              <th scope="col" className="px-4 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {prospects.map((prospect, index) => (
              <motion.tr 
                key={prospect.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * index }}
                whileHover={{ backgroundColor: 'rgba(243, 244, 246, 0.5)', dark: { backgroundColor: 'rgba(55, 65, 81, 0.5)' } }}
                className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-150"
              >
                <td className="px-4 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900 dark:text-white">{prospect.name}</div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-gray-500 dark:text-gray-400">{prospect.address}</div>
                </td>
                <td className="px-4 py-4">
                  <div className="text-sm text-gray-500 dark:text-gray-400">{prospect.contact}</div>
                </td>
                <td className="px-4 py-4 whitespace-nowrap">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(prospect.status)}`}>
                    {formatStatus(prospect.status)}
                  </span>
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">
                  {formatDate(prospect.createdAt)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-white font-medium">
                  {formatCurrency(prospect.potentialValue)}
                </td>
                <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex space-x-2">
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300"
                    >
                      Détails
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-green-600 hover:text-green-800 dark:text-green-400 dark:hover:text-green-300"
                    >
                      Éditer
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
};

export default ProspectsTable;
