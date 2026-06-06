import  { medicament } from './medicament'
import { pation } from './pation';
export interface UtilisationMedicament {
    id: number;
    quantiteUtilisee: number;
    utilisationDate: Date; 
    pation: pation; 
    medicament: medicament;   
  }