import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Rendevaux } from '../Models/Rendevaux';
import { medicament } from '../Models/medicament';
import { pation } from '../Models/pation';
@Component({
  selector: 'app-addrendid',
  templateUrl: './addrendid.component.html',
  styleUrls: ['./addrendid.component.css']
})
export class AddrendidComponent implements OnInit {
  userInfo: any;
  pationId: number | null = null;
  pation: any;
  isRendivauxAdded = false;
  Rendevaux: Rendevaux = {
    id: 0,
    accepter: false,
    addedDate: '',
    commentaire: '',
    pation: {
      id: 0,
      nom: '',
      Prenom: '',
      sex: '',
      age: '',
      phone: 0,
      email: '',
      satisfee: '',
      image: '',
      aboutPatient: ''
    }
  };

  constructor(
    private GarageServicesService: GarageServicesService,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const pationId = Number(params.get('pationId'));
      if (pationId) {
        this.pationId = pationId; // Set pationId here
        this.getPationById(pationId);
      }
    });
  }

  getPationById(pationId: number) {
    this.GarageServicesService.getPationById(pationId).subscribe(
      (data: pation) => {
        this.pation = data; // Store the patient data retrieved
      },
      (error) => {
        console.error('Erreur lors de la récupération du rendez-vous:', error);
      }
    );
  }

  addRendivaux(): void {
    if (this.pationId !== null) {
      this.GarageServicesService.addRendivaux(this.Rendevaux, this.pationId).subscribe(
        response => {
          console.log('Rendez-vous ajouté avec succès:', response);
          this.Rendevaux = response; // Update local state if necessary
          this.isRendivauxAdded = true; // Set success flag
        },
        error => {
          console.error('Erreur lors de l\'ajout du rendez-vous:', error);
          this.isRendivauxAdded = false; // Reset success flag on error
        }
      );
    } else {
      console.error('ID du patient est manquant');
    }
  }
}

