import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import KPICard from '../components/dashboard/KPICard';
import FinancialChart from '../components/dashboard/FinancialChart';
import StatusDistributionChart from '../components/dashboard/StatusDistributionChart';
import TaskList from '../components/dashboard/TaskList';
import ProspectsTable from '../components/dashboard/ProspectsTable';
import { kpis, financialData, statusDistribution, tasks, prospects } from '../data/mockData';

const Dashboard: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5
      }
    }
  };

  useEffect(() => {
    // Simulation d'un chargement de données
    const timer = setTimeout(() => {
      document.title = 'EcoEnergy - Tableau de bord';
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="pb-10"
    >
      {/* Page header */}
      <motion.div variants={fadeInUp} className="mb-6">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          Tableau de bord
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Bienvenue sur votre tableau de bord EcoEnergy, Thomas. Voici une vue d'ensemble de votre activité.
        </p>
      </motion.div>

      {/* KPI Cards */}
      <motion.div 
        variants={fadeInUp}
        className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mb-6"
      >
        {kpis.map((kpi, index) => (
          <KPICard key={index} kpi={kpi} />
        ))}
      </motion.div>

      {/* Charts Section */}
      <motion.div 
        variants={fadeInUp}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
      >
        {/* Financial Chart - Takes up 2 columns */}
        <div className="lg:col-span-2">
          <FinancialChart data={financialData} />
        </div>
        
        {/* Status Distribution Chart */}
        <div className="lg:col-span-1">
          <StatusDistributionChart data={statusDistribution} />
        </div>
      </motion.div>

      {/* Recent Tasks and Prospects */}
      <motion.div 
        variants={fadeInUp}
        className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6"
      >
        {/* Tasks list */}
        <div className="lg:col-span-1">
          <TaskList tasks={tasks} />
        </div>
        
        {/* Prospects table */}
        <div className="lg:col-span-2">
          <ProspectsTable prospects={prospects} />
        </div>
      </motion.div>
      
      {/* Quick Links Section */}
      <motion.div 
        variants={fadeInUp}
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
      >
        {[
          {
            title: 'Nouveau dossier CEE',
            description: 'Créer un nouveau dossier de demande CEE',
            icon: (
              <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 13h6m-3-3v6m5 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            ),
            color: 'bg-blue-50 dark:bg-blue-900 dark:bg-opacity-20'
          },
          {
            title: 'Planifier une visite',
            description: 'Programmer une visite technique chez un client',
            icon: (
              <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            ),
            color: 'bg-green-50 dark:bg-green-900 dark:bg-opacity-20'
          },
          {
            title: 'Générer un rapport',
            description: 'Créer un rapport d\'activité personnalisé',
            icon: (
              <svg className="w-6 h-6 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
            ),
            color: 'bg-purple-50 dark:bg-purple-900 dark:bg-opacity-20'
          }
        ].map((item, index) => (
          <motion.div 
            key={index}
            className={`rounded-xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-700 ${item.color}`}
            whileHover={{ y: -5, boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)' }}
            transition={{ duration: 0.2 }}
          >
            <div className="p-6">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  {item.icon}
                </div>
                <div className="ml-4">
                  <h3 className="text-lg font-medium text-gray-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                    {item.description}
                  </p>
                </div>
              </div>
              <div className="mt-6">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full inline-flex justify-center items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  Commencer
                </motion.button>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
};

export default Dashboard;
