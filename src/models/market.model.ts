import { User } from './user.model';

export interface PlanAnnuelPassation {
  id?: number;
  annee?: number;
  dateCreation?: string;
  referenceBudgetaire?: string;
  valide?: boolean;
  prm?: User;
  daf?: User;
}

export interface Market {
  id?: number;
  numeroMarket?: string;
  intitule?: string;
  objet?: string;
  montant?: number;
  delaiExecution?: number;
  financement?: string;
  dateLancement?: string;
  dateApprobation?: string;
  dateNotification?: string;
  numeroOs?: string;
  lieuLivraisonTravaux?: string;
  disponibiliteBudgetaireVerifiee?: boolean;
  creditsValides?: boolean;
  status?: string;
  typeMarket?: string;
  planAnnuelPassation?: PlanAnnuelPassation;
}
