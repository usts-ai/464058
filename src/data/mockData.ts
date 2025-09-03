import { User, Prospect, CEEFile, FinancialData, KPI, Notification, Task } from '../types';

export const currentUser: User = {
  id: '1',
  name: 'Thomas Dubois',
  email: 'thomas.dubois@exemple.fr',
  role: 'admin',
  avatar: 'https://images.unsplash.com/photo-1633332755192-727a05c4013d?ixlib=rb-1.2.1&auto=format&fit=crop&w=256&h=256&q=80'
};

export const kpis: KPI[] = [
  {
    label: 'Dossiers CEE traités',
    value: 126,
    change: 12.5,
    trend: 'up',
  },
  {
    label: 'Taux de conversion',
    value: '68%',
    change: 4.2,
    trend: 'up',
  },
  {
    label: 'Primes générées',
    value: 243650,
    change: -2.3,
    trend: 'down',
    unit: '€'
  },
  {
    label: 'Dossiers en attente',
    value: 32,
    change: -8.1,
    trend: 'down',
  }
];

export const prospects: Prospect[] = [
  {
    id: '1',
    name: 'Entreprise Martin SAS',
    address: '15 rue des Lilas, 75001 Paris',
    contact: 'Jean Martin - 06 12 34 56 78',
    status: 'rdv_planifié',
    createdAt: '2025-08-20T10:30:00',
    potentialValue: 15000,
  },
  {
    id: '2',
    name: 'Eco Constructions',
    address: '42 avenue Foch, 69006 Lyon',
    contact: 'Marie Lambert - 07 23 45 67 89',
    status: 'devis_envoyé',
    createdAt: '2025-08-25T14:15:00',
    potentialValue: 28500,
  },
  {
    id: '3',
    name: 'Isolation Pro',
    address: '8 rue de la Paix, 31000 Toulouse',
    contact: 'Pierre Dupont - 06 34 56 78 90',
    status: 'visite_effectuée',
    createdAt: '2025-08-28T09:45:00',
    potentialValue: 12300,
  },
  {
    id: '4',
    name: 'Habitat Durable',
    address: '24 boulevard Victor Hugo, 44000 Nantes',
    contact: 'Sophie Moreau - 07 45 67 89 01',
    status: 'converti',
    createdAt: '2025-08-15T11:20:00',
    potentialValue: 32000,
  },
  {
    id: '5',
    name: 'Bâtiment Écologique SARL',
    address: '3 place de la République, 13001 Marseille',
    contact: 'Lucas Petit - 06 56 78 90 12',
    status: 'nouveau',
    createdAt: '2025-09-01T16:00:00',
    potentialValue: 18700,
  }
];

export const ceeFiles: CEEFile[] = [
  {
    id: '1',
    clientId: '101',
    clientName: 'SCI Les Cèdres',
    status: 'validé',
    createdAt: '2025-07-10T08:30:00',
    updatedAt: '2025-08-25T15:45:00',
    installationDate: '2025-08-10T00:00:00',
    validationDate: '2025-08-25T00:00:00',
    value: 12500,
    documents: [
      { id: 'd1', name: 'Devis signé', type: 'devis', uploaded: true, signed: true },
      { id: 'd2', name: 'Facture finale', type: 'facture', uploaded: true, signed: true },
      { id: 'd3', name: 'Attestation sur l\'honneur', type: 'attestation', uploaded: true, signed: true }
    ]
  },
  {
    id: '2',
    clientId: '102',
    clientName: 'Résidence Les Oliviers',
    status: 'en_cours',
    createdAt: '2025-07-28T10:15:00',
    updatedAt: '2025-08-30T11:20:00',
    installationDate: '2025-08-28T00:00:00',
    value: 18900,
    documents: [
      { id: 'd4', name: 'Devis validé', type: 'devis', uploaded: true, signed: true },
      { id: 'd5', name: 'Facture d\'acompte', type: 'facture', uploaded: true, signed: true },
      { id: 'd6', name: 'Attestation sur l\'honneur', type: 'attestation', uploaded: false, signed: false }
    ]
  },
  {
    id: '3',
    clientId: '103',
    clientName: 'Copropriété Le Grand Chêne',
    status: 'en_attente_validation',
    createdAt: '2025-08-05T14:45:00',
    updatedAt: '2025-09-01T09:30:00',
    installationDate: '2025-08-25T00:00:00',
    value: 27500,
    documents: [
      { id: 'd7', name: 'Devis accepté', type: 'devis', uploaded: true, signed: true },
      { id: 'd8', name: 'Facture finale', type: 'facture', uploaded: true, signed: true },
      { id: 'd9', name: 'Attestation sur l\'honneur', type: 'attestation', uploaded: true, signed: false }
    ]
  },
  {
    id: '4',
    clientId: '104',
    clientName: 'Entreprise Dubois Construction',
    status: 'en_préparation',
    createdAt: '2025-08-20T11:00:00',
    updatedAt: '2025-08-20T11:00:00',
    value: 15800,
    documents: [
      { id: 'd10', name: 'Devis préliminaire', type: 'devis', uploaded: true, signed: false },
      { id: 'd11', name: 'Photos du site', type: 'autre', uploaded: true, signed: false }
    ]
  },
  {
    id: '5',
    clientId: '105',
    clientName: 'SCI Les Magnolias',
    status: 'refusé',
    createdAt: '2025-07-05T09:20:00',
    updatedAt: '2025-08-15T16:30:00',
    installationDate: '2025-07-30T00:00:00',
    value: 9800,
    documents: [
      { id: 'd12', name: 'Devis signé', type: 'devis', uploaded: true, signed: true },
      { id: 'd13', name: 'Facture finale', type: 'facture', uploaded: true, signed: true },
      { id: 'd14', name: 'Attestation incomplète', type: 'attestation', uploaded: true, signed: true }
    ]
  }
];

export const financialData: FinancialData[] = [
  { id: '1', month: 'Jan', revenue: 45000, expenses: 32000, bonuses: 8500, profit: 13000 },
  { id: '2', month: 'Fév', revenue: 52000, expenses: 36000, bonuses: 9800, profit: 16000 },
  { id: '3', month: 'Mar', revenue: 48000, expenses: 33000, bonuses: 9200, profit: 15000 },
  { id: '4', month: 'Avr', revenue: 61000, expenses: 42000, bonuses: 11500, profit: 19000 },
  { id: '5', month: 'Mai', revenue: 64000, expenses: 44000, bonuses: 12200, profit: 20000 },
  { id: '6', month: 'Juin', revenue: 58000, expenses: 40000, bonuses: 11000, profit: 18000 },
  { id: '7', month: 'Juil', revenue: 59000, expenses: 41000, bonuses: 11200, profit: 18000 },
  { id: '8', month: 'Août', revenue: 68000, expenses: 46000, bonuses: 13000, profit: 22000 },
  { id: '9', month: 'Sep', revenue: 65000, expenses: 44000, bonuses: 12500, profit: 21000 }
];

export const statusDistribution = [
  { name: 'En préparation', value: 15 },
  { name: 'En cours', value: 38 },
  { name: 'En attente', value: 22 },
  { name: 'Validé', value: 20 },
  { name: 'Refusé', value: 5 }
];

export const notifications: Notification[] = [
  {
    id: '1',
    title: 'Nouveau dossier validé',
    message: 'Le dossier CEE #CE-2589 a été validé par le PNCEE.',
    type: 'success',
    date: '2025-09-03T09:15:00',
    read: false
  },
  {
    id: '2',
    title: 'RDV client à confirmer',
    message: 'Confirmation requise pour le RDV avec Entreprise Martin SAS le 05/09.',
    type: 'info',
    date: '2025-09-02T16:30:00',
    read: true
  },
  {
    id: '3',
    title: 'Document manquant',
    message: 'Attestation sur l\'honneur manquante pour le dossier #CE-2495.',
    type: 'warning',
    date: '2025-09-02T11:45:00',
    read: false
  },
  {
    id: '4',
    title: 'Dossier refusé',
    message: 'Le dossier #CE-2412 a été refusé. Motif: documents incomplets.',
    type: 'error',
    date: '2025-09-01T14:20:00',
    read: true
  }
];

export const tasks: Task[] = [
  {
    id: '1',
    title: 'Visite technique - Eco Constructions',
    description: 'Réaliser l\'audit énergétique et préparer le devis',
    status: 'à_faire',
    dueDate: '2025-09-05T10:00:00',
    assignedTo: 'Pierre Martin',
    priority: 'haute'
  },
  {
    id: '2',
    title: 'Soumettre le dossier #CE-2556 au PNCEE',
    description: 'Finaliser et envoyer le dossier pour validation',
    status: 'en_cours',
    dueDate: '2025-09-04T17:00:00',
    assignedTo: 'Sophie Legrand',
    priority: 'urgente'
  },
  {
    id: '3',
    title: 'Relance signature - SCI Les Magnolias',
    description: 'Relancer pour signature électronique des documents',
    status: 'à_faire',
    dueDate: '2025-09-04T12:00:00',
    assignedTo: 'Thomas Dubois',
    priority: 'moyenne'
  },
  {
    id: '4',
    title: 'Préparation reporting mensuel',
    description: 'Consolider les données pour le rapport du mois d\'août',
    status: 'terminée',
    dueDate: '2025-09-01T17:00:00',
    assignedTo: 'Marie Lambert',
    priority: 'haute'
  },
  {
    id: '5',
    title: 'Formation nouvel outil PNCEE',
    description: 'Suivre le webinaire sur les nouvelles procédures CEE',
    status: 'à_faire',
    dueDate: '2025-09-08T14:00:00',
    assignedTo: 'Thomas Dubois',
    priority: 'basse'
  }
];
