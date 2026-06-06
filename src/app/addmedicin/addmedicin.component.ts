import { Component } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { medicament } from '../Models/medicament';
@Component({
  selector: 'app-addmedicin',
  templateUrl: './addmedicin.component.html',
  styleUrls: ['./addmedicin.component.css']
})
export class AddmedicinComponent {
  medicament: medicament = {
    id: 0,
    nom: '',
    addedDate: '',
    quentiter: 0,
    type: '',
    prix: 0
  };

  constructor(private GarageServicesService: GarageServicesService) {}
  saveMedicament() {
    this.GarageServicesService.addMedicament(this.medicament).subscribe({
      next: (response) => {
        console.log('Médicament ajouté avec succès :', response);
      },
      error: (err) => {
        console.error('Erreur lors de l\'ajout du médicament :', err);
      }
    });
  }
}
