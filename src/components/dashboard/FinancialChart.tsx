import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend
} from 'recharts';
import { motion } from 'framer-motion';
import { FinancialData } from '../../types';

interface FinancialChartProps {
  data: FinancialData[];
}

const formatEuro = (value: number) => {
  return `${value.toLocaleString('fr-FR')} €`;
};

const FinancialChart: React.FC<FinancialChartProps> = ({ data }) => {
  const chartVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: "easeOut"
      } 
    }
  };

  return (
    <motion.div 
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
      initial="hidden"
      animate="visible"
      variants={chartVariants}
    >
      <div className="flex flex-col mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Performance Financière</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Évolution sur les derniers mois</p>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#3B82F6" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#EF4444" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorProfit" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10B981" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorBonuses" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F59E0B" stopOpacity={0.8} />
                <stop offset="95%" stopColor="#F59E0B" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#E5E7EB" />
            <XAxis 
              dataKey="month" 
              axisLine={false}
              tickLine={false}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <YAxis 
              axisLine={false}
              tickLine={false}
              tickFormatter={formatEuro}
              tick={{ fill: '#6B7280', fontSize: 12 }}
            />
            <Tooltip 
              formatter={(value: number) => [`${value.toLocaleString('fr-FR')} €`, undefined]}
              contentStyle={{
                backgroundColor: 'white',
                borderColor: '#E5E7EB',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            />
            <Legend iconType="circle" />
            <Area 
              type="monotone" 
              dataKey="revenue" 
              name="Revenus" 
              stroke="#3B82F6" 
              fillOpacity={1} 
              fill="url(#colorRevenue)" 
              animationDuration={1500}
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="expenses" 
              name="Dépenses" 
              stroke="#EF4444" 
              fillOpacity={1} 
              fill="url(#colorExpenses)" 
              animationDuration={1500}
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="profit" 
              name="Profit" 
              stroke="#10B981" 
              fillOpacity={1} 
              fill="url(#colorProfit)" 
              animationDuration={1500}
              strokeWidth={2}
            />
            <Area 
              type="monotone" 
              dataKey="bonuses" 
              name="Primes" 
              stroke="#F59E0B" 
              fillOpacity={1} 
              fill="url(#colorBonuses)" 
              animationDuration={1500}
              strokeWidth={2}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-4">
        {[
          { label: 'Revenus', value: data.reduce((sum, item) => sum + item.revenue, 0), color: 'bg-blue-100 text-blue-800' },
          { label: 'Dépenses', value: data.reduce((sum, item) => sum + item.expenses, 0), color: 'bg-red-100 text-red-800' },
          { label: 'Profit', value: data.reduce((sum, item) => sum + item.profit, 0), color: 'bg-green-100 text-green-800' },
          { label: 'Primes', value: data.reduce((sum, item) => sum + item.bonuses, 0), color: 'bg-yellow-100 text-yellow-800' },
        ].map((item, index) => (
          <motion.div 
            key={index}
            className="flex flex-col p-3 rounded-lg"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className={`text-xs font-medium ${item.color} rounded-full px-2 py-1 inline-flex self-start`}>{item.label}</span>
            <span className="mt-2 text-lg font-semibold text-gray-900 dark:text-white">
              {item.value.toLocaleString('fr-FR')} €
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default FinancialChart;
