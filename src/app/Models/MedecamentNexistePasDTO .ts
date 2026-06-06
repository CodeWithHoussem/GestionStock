import { pation } from './pation';
export interface MedecamentNexistePasDTO {
    id: number;
    utilisationDate: Date;
    quantiteUtilisee: number;
    pation: pation;  
  }
  