import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { ActivatedRoute } from '@angular/router';
import { medicament } from '../Models/medicament';

@Component({
  selector: 'app-allmedicin',
  templateUrl: './allmedicin.component.html',
  styleUrls: ['./allmedicin.component.css']
})
export class AllmedicinComponent implements OnInit {
  medicinList: medicament[] = [];
  totalPagesArray: number[] = [];
  pageSize: number = 5; // Nombre d'éléments par page
  currentPage: number = 0; // Page actuelle
  totalPages: number = 0;
  searchTerm: string = '';
  medicament: any;
  userInfo: any;
  constructor(private GarageServicesService: GarageServicesService ,private route: ActivatedRoute) { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const userId = Number(params.get('id'));

      if (userId) {
        this.getUserById(userId);
      }
    });
    this.getMedicin();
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
  selectedMedicament: any ;
  isModalOpen = false;

  openModal(medicament: any) {
    this.selectedMedicament = medicament;
    this.isModalOpen = true;
  }

  closeModal() {
    this.isModalOpen = false;
    this.selectedMedicament = null;
  }
  closeModalOnOutsideClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (target.classList.contains('modal')) {
        this.closeModal();
    }

  }
  modifierMedicin(idmedicin: number) {

    this.GarageServicesService.modifierMedicin(idmedicin, this.selectedMedicament)
      .subscribe(
        (response) => {
          console.log('Rendez-vous mis à jour avec succès:', response);
          this.medicament = response; // Mettez à jour l'état local si nécessaire
        },
        (error) => {
          console.error('Erreur lors de la mise à jour du rendez-vous:', error);
        }
      );

}
}
