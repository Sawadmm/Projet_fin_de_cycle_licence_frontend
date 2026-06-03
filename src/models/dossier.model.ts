import { Market } from './market.model';
import { Entreprise } from './entreprise.model';

export interface Dossier {
  id?: number;
  url?: string;
  intitule?: string;
  nomFichier?: string;
  typeFichier?: string;
  dateUpload?: string;
  entreprise?: Entreprise;
  market?: Market;
}
