import { pation } from './pation';
export interface Rendevaux {
    id: number;                       
    accepter: boolean;                // Indicates whether the rendezvous has been accepted
    addedDate: string; 
    commentaire : string;    
    pation: pation;                   // Reference to the related patient object (you will need to define this interface as well)
  }