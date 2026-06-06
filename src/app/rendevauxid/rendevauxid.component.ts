import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Rendevaux } from '../Models/Rendevaux';
import { medicament } from '../Models/medicament';
@Component({
  selector: 'app-rendevauxid',
  templateUrl: './rendevauxid.component.html',
  styleUrls: ['./rendevauxid.component.css']
})
export class RendevauxidComponent implements OnInit {
  rendevaux: any;
  idRendevaux: number | null = null;
  medicinList: medicament[] = [];
  totalPagesArray: number[] = [];
  pageSize: number = 5; // Nombre d'éléments par page
  currentPage: number = 0; // Page actuelle
  totalPages: number = 0;
  searchTerm: string = '';
  userInfo: any;
  constructor(private GarageServicesService: GarageServicesService ,private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const idrendevaux = Number(params.get('idrendevaux'));
      const userId = Number(params.get('id')); // Move userId declaration inside the subscription
  
      if (idrendevaux) {
        this.getRendevauxById(idrendevaux);
      }
  
      if (userId) {
        this.getUserById(userId);
      }
    });
  
    this.getMedicin(); // Call this method outside the subscription as needed
  }
  
  getUserById(userId: number) {
    this.GarageServicesService.getUserById(userId).subscribe(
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
  getMedicin(): void {
    this.GarageServicesService.getMedicin().subscribe(
      (data: medicament[]) => {
        this.medicinList = data;
        this.calculateTotalPages();
        this.totalPagesArray = Array(this.totalPages).fill(0).map((x, i) => i + 1);
      },
      (error) => {
        console.error('Erreur lors de la récupération des rendez-vous', error);
      }
    );
  }
  search(): void {
    this.GarageServicesService.searchMedicinByPationNom(this.searchTerm).subscribe(
      (data: medicament[]) => {
        this.medicinList = data;
      },
      (error) => {
        console.error('Erreur lors de la recherche des rendez-vous', error);
      }
    );
  }
  calculateTotalPages(): void {
    this.totalPages = Math.ceil(this.medicinList.length / this.pageSize);
    this.currentPage = 0; // Réinitialiser à la première page lorsque la taille change
  }
  previousPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
    }
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages - 1) {
      this.currentPage++;
    }
  }

  goToPage(page: number): void {
    this.currentPage = page;
  }

  getDisplayedRange(): string {
    const start = this.currentPage * this.pageSize + 1;
    const end = Math.min((this.currentPage + 1) * this.pageSize, this.medicinList.length);
    return `${start} – ${end} of ${this.medicinList.length}`;
  }
  updateRendevaux(idrendevaux: number) {

      this.GarageServicesService.modifierRendevaux(idrendevaux, this.rendevaux)
        .subscribe(
          (response) => {
            console.log('Rendez-vous mis à jour avec succès:', response);
            this.rendevaux = response; // Mettez à jour l'état local si nécessaire
          },
          (error) => {
            console.error('Erreur lors de la mise à jour du rendez-vous:', error);
          }
        );
 
  }

  getRendevauxById(idrendevaux: number): void {
    this.GarageServicesService.getRendevauxById(idrendevaux)
      .subscribe(
        (response: Rendevaux) => {
          this.rendevaux = response; // Stocke le rendez-vous récupéré
        },
        (error) => {
          console.error('Erreur lors de la récupération du rendez-vous:', error);
        }
      );
  }
  
  
  
  
}