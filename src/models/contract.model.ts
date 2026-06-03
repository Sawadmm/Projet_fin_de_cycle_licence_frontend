import { Market } from './market.model';
import { Entreprise } from './entreprise.model';
import { User } from './user.model';

export interface Contract {
  id?: number;
  numeroContract?: string;
  dateSignedOn?: string;
  dateExpiresOn?: string;
  dateArchivage?: string;
  statusContrat?: string;
  statutExecution?: string;
  description?: string;
  budget?: number;
  retenueGarantie?: number;
  avanceAccordee?: boolean;
  dossierPhysiqueArchive?: boolean;
  clotureFinanciereValidee?: boolean;
  conformitePiecesFinalesVerifiee?: boolean;
  archivageFinancierEffectue?: boolean;
  markets?: Market;
  entreprise?: Entreprise;
  daf?: User;
}
