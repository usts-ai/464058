import React from 'react';
import { motion } from 'framer-motion';
import { KPI } from '../../types';

interface KPICardProps {
  kpi: KPI;
}

const KPICard: React.FC<KPICardProps> = ({ kpi }) => {
  const isPositive = kpi.trend === 'up';
  const isNegative = kpi.trend === 'down';
  const isValuePositive = isPositive && kpi.change > 0;
  const isValueNegative = isNegative && kpi.change > 0;

  const formatValue = (value: number | string) => {
    if (typeof value === 'string') return value;
    
    if (value >= 1000 && value < 1000000) {
      return `${(value / 1000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })}k`;
    } else if (value >= 1000000) {
      return `${(value / 1000000).toLocaleString('fr-FR', { maximumFractionDigits: 1 })}M`;
    }
    
    return value.toLocaleString('fr-FR');
  };

  return (
    <motion.div 
      className="bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700 overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
    >
      <div className="px-6 py-5">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">
              {kpi.label}
            </h3>
            <div className="mt-1 flex items-baseline">
              <p className="text-2xl font-semibold text-gray-900 dark:text-white">
                {typeof kpi.value === 'number' && kpi.unit === '€' 
                  ? `${formatValue(kpi.value)}${kpi.unit}`
                  : formatValue(kpi.value)}
                {typeof kpi.value === 'number' && kpi.unit && kpi.unit !== '€' 
                  ? kpi.unit 
                  : ''}
              </p>
            </div>
          </div>

          <motion.div 
            className={`rounded-full p-2 ${
              isValuePositive ? 'bg-green-100 dark:bg-green-900' : 
              isValueNegative ? 'bg-red-100 dark:bg-red-900' : 
              'bg-gray-100 dark:bg-gray-700'
            }`}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
          >
            {isPositive ? (
              <svg className={`w-4 h-4 ${isValuePositive ? 'text-green-500' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M3.293 9.707a1 1 0 010-1.414l6-6a1 1 0 011.414 0l6 6a1 1 0 01-1.414 1.414L11 5.414V17a1 1 0 11-2 0V5.414L4.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            ) : isNegative ? (
              <svg className={`w-4 h-4 ${isValueNegative ? 'text-red-500' : 'text-gray-400'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 10.293a1 1 0 010 1.414l-6 6a1 1 0 01-1.414 0l-6-6a1 1 0 111.414-1.414L9 14.586V3a1 1 0 012 0v11.586l4.293-4.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-4 h-4 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" clipRule="evenodd" />
              </svg>
            )}
          </motion.div>
        </div>
        
        <div className="mt-4 flex items-center">
          <div className={`
            flex items-center text-sm 
            ${isValuePositive ? 'text-green-600 dark:text-green-400' : 
              isValueNegative ? 'text-red-600 dark:text-red-400' : 
              'text-gray-600 dark:text-gray-400'}
          `}>
            {kpi.trend !== 'stable' && (
              <>
                {isValuePositive ? (
                  <svg className="self-center flex-shrink-0 h-4 w-4 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.293 9.707a1 1 0 010-1.414l4-4a1 1 0 011.414 0l4 4a1 1 0 01-1.414 1.414L11 7.414V15a1 1 0 11-2 0V7.414L6.707 9.707a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="self-center flex-shrink-0 h-4 w-4 text-red-500" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M14.707 10.293a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 12.586V5a1 1 0 012 0v7.586l2.293-2.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
                <span className="ml-1">
                  {kpi.change.toLocaleString('fr-FR', { maximumFractionDigits: 1 })}%
                </span>
              </>
            )}
            {kpi.trend === 'stable' && <span>Stable</span>}
          </div>
          <div className="ml-2 text-sm text-gray-500 dark:text-gray-400">
            depuis le mois dernier
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default KPICard;
