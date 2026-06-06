import { Component } from '@angular/core';
import { pation } from '../Models/pation';
import { GarageServicesService } from '../garage-services.service';

@Component({
  selector: 'app-ajouterpation',
  templateUrl: './ajouterpation.component.html',
  styleUrls: ['./ajouterpation.component.css']
})
export class AjouterpationComponent {
  pation: pation = {
    id: 0,
    nom: '',
    Prenom: '',
    sex: '',
    age: '',
    phone: 0,
    email:'',
    satisfee:'',
    image:'',
    aboutPatient:'',
  };
  isAdded = false;
  constructor(private GarageServicesService: GarageServicesService) {}
  ajouterPation() {
    this.GarageServicesService.ajouterPation(this.pation).subscribe({
      next: (response) => {
        console.log('Pation ajouté avec succès :', response);
        this.isAdded = true; // Set to true on success
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du pation :', err);
        this.isAdded = false; // Reset on error
      }
    });
  }
}
