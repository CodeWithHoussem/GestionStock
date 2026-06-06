import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GarageServicesService } from '../garage-services.service';
import { Rendevaux } from '../Models/Rendevaux';

@Component({
  selector: 'app-medicinuser',
  templateUrl: './medicinuser.component.html',
  styleUrls: ['./medicinuser.component.css']
})
export class MedicinuserComponent implements OnInit {
  idRendevaux: number | null = null;
  quantite: number = 0;
  rendevaux: any;
  constructor(
    private route: ActivatedRoute,
    private garageService: GarageServicesService,
    private router: Router
  ) { }
  
  userInfo: any;
  medicament: any;
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      let userId = Number(params.get('id'));
      let idrendevaux = Number(params.get('idrendevaux'));
      let medicamentId = Number(params.get('medicamentId'));
      
      if (idrendevaux) {
        this.getRendevauxById(idrendevaux);
      }
      if (userId) {
        this.getUserById(userId);
      }
      if (medicamentId) {
        this.getMedicamentById(medicamentId);
      }
    });
  }
  getMedicamentById(medicamentId: number): void {
    this.garageService.getMedicamentById(medicamentId).subscribe({
      next: (data) => {
        this.medicament = data; // Assign the fetched Medicament to the component property
      },
      error: (error) => {
        console.error('Error fetching medicament:', error); // Handle error
      }
    });
  }
  getRendevauxById(idrendevaux: number): void {
    this.garageService.getRendevauxById(idrendevaux)
      .subscribe(
        (response: Rendevaux) => {
          this.rendevaux = response; // Stocke le rendez-vous récupéré
        },
        (error) => {
          console.error('Erreur lors de la récupération du rendez-vous:', error);
        }
      );
  }
  getUserById(userId: number) {
    this.garageService.getUserById(userId).subscribe(
      (data) => {
        this.userInfo = data;

        if (!this.userInfo.image) {
          this.userInfo.image = '../../assets/images/dfb8770ebc590a2eaeb851c87597dfc7.png';
        } else {
          this.userInfo.image = 'data:image/jpeg;base64,' + this.userInfo.image;
        }
      },
      (error) => {
        console.error("Erreur lors de la récupération des informations de l'utilisateur:", error);
      }
    );
  }
  utiliserMedicament(pationId: number, medicamentId: number, quantite: number): void {
    this.garageService.utiliserMedicament(pationId, medicamentId, quantite).subscribe({
      next: (response) => {
        console.log(response); // Handle the success response
      },
      error: (error) => {
        console.error('Error occurred:', error); // Handle the error response
      }
    });
  }
}
