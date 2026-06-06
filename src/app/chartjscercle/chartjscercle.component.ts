import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service'; // Ajuster l'import selon votre structure
declare const ApexCharts: any;

@Component({
  selector: 'app-chartjscercle',
  templateUrl: './chartjscercle.component.html',
  styleUrls: ['./chartjscercle.component.css'] // Ajuster selon vos styles
})
export class ChartjscercleComponent implements OnInit {
  totalQuentiter: number | null = null;
  totalquentiterrester: number | null = null;
  pationsatisfee: number | null = null;

  constructor(private garageServicesService: GarageServicesService) {}

  ngOnInit(): void {
    this.fetchData(); // Appel pour récupérer les données
  }

  // Récupère toutes les données
  fetchData(): void {
    this.getTotalQuentiter();
    this.getTotalQuentiterUtuliser();
    this.getPationSatisfee();
  }

  // Récupérer la satisfaction des patients
  getPationSatisfee(): void {
    this.garageServicesService.getPationSatisfee().subscribe(
      (satisfee) => {
        this.pationsatisfee = satisfee;
        this.renderChart(); // Rendre le graphique après avoir récupéré la donnée
      },
      (error) => {
        console.error('Erreur lors de la récupération de la satisfaction des patients', error);
      }
    );
  }

  // Récupérer la quantité totale utilisée
  getTotalQuentiterUtuliser(): void {
    this.garageServicesService.getTotalQuentiterUtuliser().subscribe(
      (rest) => {
        this.totalquentiterrester = rest;
        this.renderChart(); // Rendre le graphique après avoir récupéré la donnée
      },
      (error) => {
        console.error('Erreur lors de la récupération de la quantité utilisée', error);
      }
    );
  }

  // Récupérer la quantité totale
  getTotalQuentiter(): void {
    this.garageServicesService.getTotalQuentiter().subscribe(
      (total) => {
        this.totalQuentiter = total;
        this.renderChart(); // Rendre le graphique après avoir récupéré la donnée
      },
      (error) => {
        console.error('Erreur lors de la récupération de la quantité totale', error);
      }
    );
  }

  // Rendre le graphique en utilisant les valeurs récupérées
  renderChart(): void {
    // Vérifie que toutes les données sont récupérées avant de rendre le graphique
    if (this.totalQuentiter === null || this.totalquentiterrester === null || this.pationsatisfee === null) {
      console.warn('Certaines données sont manquantes, le graphique ne peut pas être rendu');
      return;
    }

    const options = {
      series: [this.totalQuentiter, this.totalquentiterrester, this.pationsatisfee], // Utilise les trois valeurs pour le graphique
      chart: {
        type: 'radialBar',
        
      },
      plotOptions: {
        radialBar: {
          dataLabels: {
            name: {
              fontSize: '22px',
            },
            value: {
              fontSize: '16px',
            },
            total: {
              show: true,
              label: 'all',
              formatter: () => this.totalQuentiter!.toString(), // Affiche la quantité totale dynamiquement
            }
          }
        }
      },
      labels: ['Quantité Totale', 'Quantité Restante', 'Satisfaction du Patient'],      // Libellés
      legend: {
        show: true,
        position: 'bottom',
        horizontalAlign: 'center',
        fontSize: '14px',
        labels: {
          useSeriesColors: true,
        }
      }
    };

    // Créer et afficher le graphique
    const chart = new ApexCharts(document.querySelector("#myChart"), options);
    chart.render();

    // Optionnel : Ajouter une note en dessous du graphique
    const chartContainer = document.querySelector("#myChart");
    const note = document.createElement('p');
    chartContainer?.appendChild(note);
  }
}
