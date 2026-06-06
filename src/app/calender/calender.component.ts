import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';


@Component({
  selector: 'app-calender',
  templateUrl: './calender.component.html',
  styleUrls: ['./calender.component.css']
})
export class CalenderComponent implements OnInit {
  homeDto: any[] = [];
  displayedHome: any[] = [];
  totalQuantite: number = 0;
  totalQuantite2: number = 0;
  totalQuantite3: number = 0;
  numberCountMedicaments?: number;
  numberOfDoctors?: number;
  numberOfDoctorsAssistance?: number;
  numberOfPation?: number;
  numberOfRendevaux?: number;


  constructor(
    private garageServicesService: GarageServicesService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.loadData();
  }

  // Method to load initial data
  loadData() {
    this.getHome();
    this.getTotalQuantiteUtilisee();
    this.getTotalQuantiteMedicin();
    this.getTotalQuantitNonExistn();
    this.countMedicaments();
    this.getNumberDoctors();
    this.getNumberDoctorsAssitance();
    this.getNumberPation();
    this.getNumberRendevaux();
  }

  getNumberRendevaux() {
    this.garageServicesService.getNumberRendevaux().subscribe({
      next: (count) => (this.numberOfRendevaux = count),
      error: (error) => {
        console.error('Error fetching the number of rendevaux:', error);
        this.numberOfRendevaux = 0;
      }
    });
  }

  getNumberPation() {
    this.garageServicesService.getNumberPation().subscribe({
      next: (count) => (this.numberOfPation = count),
      error: (error) => {
        console.error('Error fetching the number of pation:', error);
        this.numberOfPation = 0;
      }
    });
  }

  getNumberDoctors() {
    this.garageServicesService.getNumberDoctors().subscribe({
      next: (count) => (this.numberOfDoctors = count),
      error: (error) => {
        console.error('Error fetching the number of doctors:', error);
        this.numberOfDoctors = 0;
      }
    });
  }

  getNumberDoctorsAssitance() {
    this.garageServicesService.getNumberDoctorsAssitance().subscribe({
      next: (count) => (this.numberOfDoctorsAssistance = count),
      error: (error) => {
        console.error('Error fetching the number of doctors assistance:', error);
        this.numberOfDoctorsAssistance = 0;
      }
    });
  }

  countMedicaments() {
    this.garageServicesService.countMedicaments().subscribe({
      next: (count) => (this.numberCountMedicaments = count),
      error: (error) => {
        console.error('Error fetching the number of medicaments:', error);
        this.numberCountMedicaments = 0;
      }
    });
  }

  getTotalQuantitNonExistn() {
    this.garageServicesService.getTotalQuantitNonExistn().subscribe({
      next: (data) => (this.totalQuantite3 = data),
      error: (error) => console.error('Erreur lors de la récupération des données', error)
    });
  }

  getTotalQuantiteMedicin() {
    this.garageServicesService.getTotalQuantiteMedicin().subscribe({
      next: (data) => (this.totalQuantite2 = data),
      error: (error) => console.error('Erreur lors de la récupération des données', error)
    });
  }

  getTotalQuantiteUtilisee() {
    this.garageServicesService.getTotalQuantiteUtilisee().subscribe({
      next: (data) => (this.totalQuantite = data),
      error: (error) => console.error('Erreur lors de la récupération des données', error)
    });
  }

  getHome() {
    this.garageServicesService.getHome().subscribe({
      next: (data: any[]) => {
        this.homeDto = data;
        this.displayedHome = this.homeDto.slice(0, 1);

        this.homeDto.forEach(homeDto => {
          homeDto.image = 'data:image/jpeg;base64,' + homeDto.image;
        });
      },
      error: (error) => console.error('Erreur lors de la récupération des données', error)
    });
  }

  
}
