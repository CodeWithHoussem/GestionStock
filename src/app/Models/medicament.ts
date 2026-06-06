export interface medicament {
    id: number;                       
    nom: string;         // Indicates whether the rendezvous has been accepted
    addedDate: string; 
    quentiter : number; // Reference to the related patient object (you will need to define this interface as well)
    type : string;
    prix: number;
  }