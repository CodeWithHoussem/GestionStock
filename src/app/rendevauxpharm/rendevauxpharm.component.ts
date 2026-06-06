import { Component, OnInit } from '@angular/core';
import { Rendevaux } from '../Models/Rendevaux';
import { GarageServicesService } from '../garage-services.service';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-rendevauxpharm',
  templateUrl: './rendevauxpharm.component.html',
  styleUrls: ['./rendevauxpharm.component.css']
})
export class RendevauxpharmComponent implements OnInit {
  rendevauxList: Rendevaux[] = [];
  rendevauxList2: Rendevaux[] = [];
  totalPagesArray: number[] = [];
  pageSize: number = 2; // Nombre d'éléments par page
  currentPage: number = 0; // Page actuelle
  totalPages: number = 0;
  searchTerm: string = '';
  userInfo: any;
  constructor( private garageService: GarageServicesService ,private route: ActivatedRoute)  { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const userId = Number(params.get('id')); // Move userId declaration inside the subscription
      if (userId) {
        this.getUserById(userId);
      }
    });
    this.loadRendevaux();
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
  loadRendevaux(): void {
    this.garageService.getRendevaux().subscribe(
      (data: Rendevaux[]) => {
        this.rendevauxList = data;
        this.calculateTotalPages();
        this.totalPagesArray = Array(this.totalPages).fill(0).map((x, i) => i + 1);
      },
      (error) => {
        console.error('Erreur lors de la récupération des rendez-vous', error);
      }
    );
  }
  search(): void {
    this.garageService.searchRendevauxByPationNom(this.searchTerm).subscribe(
      (data: Rendevaux[]) => {
        this.rendevauxList = data;
      },
      (error) => {
        console.error('Erreur lors de la recherche des rendez-vous', error);
      }
    );
  }
  calculateTotalPages(): void {
    this.totalPages = Math.ceil(this.rendevauxList.length / this.pageSize);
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
    const end = Math.min((this.currentPage + 1) * this.pageSize, this.rendevauxList.length);
    return `${start} – ${end} of ${this.rendevauxList.length}`;
  }
}

