export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'technician';
  avatar: string;
}

export interface Prospect {
  id: string;
  name: string;
  address: string;
  contact: string;
  status: 'nouveau' | 'contacté' | 'rdv_planifié' | 'visite_effectuée' | 'devis_envoyé' | 'converti' | 'perdu';
  createdAt: string;
  potentialValue: number;
}

export interface CEEFile {
  id: string;
  clientId: string;
  clientName: string;
  status: 'en_préparation' | 'en_cours' | 'en_attente_validation' | 'validé' | 'refusé';
  createdAt: string;
  updatedAt: string;
  installationDate?: string;
  validationDate?: string;
  value: number;
  documents: {
    id: string;
    name: string;
    type: 'devis' | 'facture' | 'attestation' | 'autre';
    uploaded: boolean;
    signed: boolean;
  }[];
}

export interface FinancialData {
  id: string;
  month: string;
  revenue: number;
  expenses: number;
  bonuses: number;
  profit: number;
}

export interface KPI {
  label: string;
  value: number | string;
  change: number;
  trend: 'up' | 'down' | 'stable';
  unit?: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  date: string;
  read: boolean;
}

export interface ChartData {
  name: string;
  value: number;
  [key: string]: string | number;
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  status: 'à_faire' | 'en_cours' | 'terminée';
  dueDate: string;
  assignedTo: string;
  priority: 'basse' | 'moyenne' | 'haute' | 'urgente';
}
