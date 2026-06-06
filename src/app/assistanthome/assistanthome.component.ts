import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { pation } from '../Models/pation';
import { Rendevaux } from '../Models/Rendevaux';
import { MedecamentNexistePasDTO } from '../Models/MedecamentNexistePasDTO ';
import { UtilisationMedicament } from '../Models/UtilisationMedicament';
import { ActivatedRoute } from '@angular/router';
declare const ApexCharts: any; 
@Component({
  selector: 'app-assistanthome',
  templateUrl: './assistanthome.component.html',
  styleUrls: ['./assistanthome.component.css']
})
export class AssistanthomeComponent implements OnInit {
  numberOfDoctors: number | undefined;
  numberOfDoctorsAssistance: number | undefined;
  numberOfPharmacy: number | undefined;
  numberCountMedicaments: number | undefined;
  medicamentCounts: { [key: string]: number } = {};
  medicamentCountutuliser: { [key: string]: number } = {};
  unacceptedRendezvous: Rendevaux[] = [];
  intervalId: any;
  medecaments: MedecamentNexistePasDTO[] = [];
  quantites: any[] = [];
  quantitesnon: any[] = [];
  userInfo: any;
  constructor(private GarageServicesService: GarageServicesService,  private route: ActivatedRoute,) { }
  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      let userId = Number(params.get('id'));
      if (userId) {
        // Stocker l'ID de l'utilisateur dans localStorage pour persistance
        this.getUserById(userId);
      }
    });
    this.getNumberDoctors();
    this.getNumberDoctorsAssitance();
    this.getNumberPharmacy();
    this.countMedicaments();
    this.loadMedicamentsCountByMonth();
    this.getMedicamentsUtuliser();
    this.fetchUnacceptedRendezvous();
    this.getMedecamentnexistepas();
    this.loadUtilisationMedicaments();
    this.getQuantitenonexiste();
  this.intervalId = setInterval(() => {
        this.fetchUnacceptedRendezvous();
        this. loadUtilisationMedicaments();
        this.getMedecamentnexistepas();
        this.getQuantitenonexiste();
    }, 3000);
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
  getQuantitenonexiste() {
    this.GarageServicesService.getQuantitenonexiste().subscribe(
      data => {
        this.quantitesnon = data;
      },
      error => {
        console.error('Erreur lors de la récupération des médicaments', error);
      }
    );
  }
  loadUtilisationMedicaments(): void {
    this.GarageServicesService.getQuantiteUtilisee().subscribe(
      data => {
        this.quantites = data;
      },
      error => {
        console.error('Erreur lors de la récupération des quantités', error);
      }
    );
  }
  
  getMedecamentnexistepas() {
    this.GarageServicesService.getMedecamentnexistepas().subscribe(
      data => {
        this.medecaments = data.slice(-6);
      },
      error => {
        console.error('Erreur lors de la récupération des médicaments', error);
      }
    );
  }




  
  fetchUnacceptedRendezvous(): void {
    this.GarageServicesService.getUnacceptedRendezvous().subscribe(
      (data: Rendevaux[]) => {
        this.unacceptedRendezvous = data.slice(-5);
      },
      (error) => {
        console.error('Error fetching unaccepted rendezvous:', error);
      }
    );
  }

  getMedicamentsUtuliser() {
    this.GarageServicesService.getMedicamentsUtuliser().subscribe(
      (data) => {
        this.medicamentCountutuliser = data;
        this.renderChart(); // Appel de la méthode pour dessiner le graphique
      },
      (error) => {
        console.error('Erreur lors de la récupération des comptes de médicaments', error);
      }
    );
  }


  loadMedicamentsCountByMonth(): void {
    this.GarageServicesService.getMedicamentsCountByMonth().subscribe(
      (data) => {
        this.medicamentCounts = data;
        this.renderChart(); // Appel de la méthode pour dessiner le graphique
      },
      (error) => {
        console.error('Erreur lors de la récupération des comptes de médicaments', error);
      }
    );
  }

  renderChart(): void {
    
    if (Object.keys(this.medicamentCounts).length > 0 && Object.keys(this.medicamentCountutuliser).length > 0) {
      const months = Object.keys(this.medicamentCounts);
      const counts = Object.values(this.medicamentCounts);
      const countsUtiliser = Object.values(this.medicamentCountutuliser);
  
      const options = {
        chart: {
          height: 350,
        
          type: 'area', // Use 'line' for multiple curves
          zoom: {
            enabled: true
          }
        },
        series: [
          {
            name: 'Médicaments par mois',
            data: counts // Data for the first curve
          },
          {
            name: 'Médicament à utiliser',
            data: countsUtiliser // Data for the second curve
          }
        ],
        colors: ['#7D4988', '#66BB6A'], // Custom colors for the series
        stroke: {
          curve: 'smooth' // Smooth curve for the lines
        },
        xaxis: {
          categories: months // Use months as categories
        },
        fill: {
          opacity: 0.5 // Area opacity (if needed)
        },
      };
  
      const chart = new ApexCharts(document.querySelector("#chart"), options); // Select the DOM element for the chart
      chart.render(); // Render the chart
    }
  }





  countMedicaments() {
    this.GarageServicesService.countMedicaments().subscribe({
      next: (count) => {
        this.numberCountMedicaments = count;
      },
      error: (error) => {
        console.error('Error fetching the number of doctors:', error);
        this.numberOfDoctors = 0; // Handle error scenario
      }
    });
  }
  getNumberPharmacy() {
    this.GarageServicesService.getNumberPharmacy().subscribe({
      next: (count) => {
        this.numberOfPharmacy = count;
      },
      error: (error) => {
        console.error('Error fetching the number of doctors:', error);
        this.numberOfDoctors = 0; // Handle error scenario
      }
    });
  }
  getNumberDoctorsAssitance() {
    this.GarageServicesService.getNumberDoctorsAssitance().subscribe({
      next: (count) => {
        this.numberOfDoctorsAssistance = count;
      },
      error: (error) => {
        console.error('Error fetching the number of doctors:', error);
        this.numberOfDoctors = 0; // Handle error scenario
      }
    });
  }
  
  getNumberDoctors(): void {
    this.GarageServicesService.getNumberDoctors().subscribe({
      next: (count) => {
        this.numberOfDoctors = count;
      },
      error: (error) => {
        console.error('Error fetching the number of doctors:', error);
        this.numberOfDoctors = 0; // Handle error scenario
      }
    });
  }
  
}

