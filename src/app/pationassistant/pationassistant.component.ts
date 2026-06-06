import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { ActivatedRoute } from '@angular/router';
import { pation } from '../Models/pation';
@Component({
  selector: 'app-pationassistant',
  templateUrl: './pationassistant.component.html',
  styleUrls: ['./pationassistant.component.css']
})
export class PationassistantComponent implements OnInit {
  userInfo: any;
  pationList: pation[] = [];
  pageSize: number = 2; // Nombre d'éléments par page
  currentPage: number = 0; // Page actuelle
  totalPages: number = 0;
  searchTerm: string = '';
  totalPagesArray: number[] = [];
  constructor( private garageService: GarageServicesService ,private route: ActivatedRoute)  { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const userId = Number(params.get('id')); // Move userId declaration inside the subscription
      if (userId) {
        this.getUserById(userId);
      }
    });
    this.getAllPations();
  }
  
  search(): void {
    this.garageService.searchPation(this.searchTerm).subscribe(
      (data: pation[]) => {
        this.pationList = data;
      },
      (error) => {
        console.error('Erreur lors de la recherche des rendez-vous', error);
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
  getAllPations(): void {
    this.garageService.getAllPations().subscribe(
      (data: pation[]) => {
        this.pationList = data;
        this.calculateTotalPages();
        this.totalPagesArray = Array(this.totalPages).fill(0).map((x, i) => i + 1);
      },
      (error) => {
        console.error('Erreur lors de la récupération des rendez-vous', error);
      }
    );
  }
  calculateTotalPages(): void {
    this.totalPages = Math.ceil(this.pationList.length / this.pageSize);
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
    const end = Math.min((this.currentPage + 1) * this.pageSize, this.pationList.length);
    return `${start} – ${end} of ${this.pationList.length}`;
  }
}

