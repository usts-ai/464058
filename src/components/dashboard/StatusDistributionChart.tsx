import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { motion } from 'framer-motion';
import { ChartData } from '../../types';

interface StatusDistributionChartProps {
  data: ChartData[];
}

const COLORS = ['#3B82F6', '#EF4444', '#F59E0B', '#10B981', '#6366F1'];

const StatusDistributionChart: React.FC<StatusDistributionChartProps> = ({ data }) => {
  return (
    <motion.div 
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex flex-col mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">Distribution des Statuts</h3>
        <p className="text-sm text-gray-500 dark:text-gray-400">Répartition des dossiers CEE par statut</p>
      </div>

      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius="70%"
              innerRadius="45%"
              dataKey="value"
              animationDuration={1500}
              animationBegin={300}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              formatter={(value: number, name: string) => [`${value} dossiers`, name]}
              contentStyle={{
                backgroundColor: 'white',
                borderColor: '#E5E7EB',
                borderRadius: '0.5rem',
                boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
              }}
            />
            <Legend
              align="center"
              verticalAlign="bottom"
              layout="horizontal"
              iconType="circle"
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4">
        {data.map((item, index) => (
          <motion.div 
            key={index}
            className="flex items-center p-2 rounded-md bg-gray-50 dark:bg-gray-700"
            whileHover={{ scale: 1.05, backgroundColor: COLORS[index % COLORS.length] + '20' }}
            transition={{ duration: 0.2 }}
          >
            <div 
              className="h-3 w-3 rounded-full mr-2" 
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {item.name}: {item.value}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default StatusDistributionChart;
