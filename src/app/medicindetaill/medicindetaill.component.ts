import { Component, Input, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { ActivatedRoute, Router } from '@angular/router';
import { UtilisationMedicament } from '../Models/UtilisationMedicament';
declare const ApexCharts: any; 
@Component({
  selector: 'app-medicindetaill',
  templateUrl: './medicindetaill.component.html',
  styleUrls: ['./medicindetaill.component.css']
})
export class MedicindetaillComponent implements OnInit {
  medicamentCountutuliser: { [key: string]: number } = {};
  medicamentCounts: { [key: string]: number } = {};
  medicamentData: { [key: string]: number } = {}; 
  medicamentNonData: { [key: string]: number } = {}; 
  medicament: any;
  quantiteUtilisee: number | 0 = 0;
  quantiteUtilisee2: number | 0 = 0;
  quantiteUtilisee3: number | 0 = 0;
  notquantite: number | 0 = 0;
  notquantite2: number | 0 = 0;
  notquantite3: number | 0 = 0;
  notquantite4: number | 0 = 0;
  notquantite5: number | 0 = 0;
  notquantite6: number | 0 = 0;
  homeId: number = 1;
  @Input() progress: number = 0;
  @Input() progress2: number = 0;
  @Input() progress3: number = 0;
  utilisations: UtilisationMedicament[] = [];
  userInfo: any;
  constructor(
    private route: ActivatedRoute,
    private garageService: GarageServicesService,
    private router: Router
  ) { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      let medicamentId = Number(params.get('medicamentId'));
      
      if (medicamentId) {
        this.getMedicamentById(medicamentId);
        this.getPourcentageUtilisationParMois(medicamentId);
        this.calculerPourcentageNonUtilisationParMois(medicamentId);
        this.getQuantiteUtiliseeParMois(medicamentId);
        this.getQuantiteNonUtiliseeParMois(medicamentId);
        this.getQuantiteUtiliseeParjour(medicamentId);
        this.getQuantiteUtiliseeParsoumen(medicamentId);
        this.getQuantiteUtiliseeParmois(medicamentId);
        this.getTotalQuantitenonUtiliseeByceMois(medicamentId ,this.homeId );
        this.getQuantiteNotUtiliseeParjour(medicamentId);
        this.getQuantiteNotUtiliseeParsemain(medicamentId);
        this.getQuantiteNotUtiliseeParMois(medicamentId);
        this.getTotalNotQuantitenonUtiliseeByceMois(medicamentId ,this.homeId );
        this.getQuantiteRestUtiliseeParjour(medicamentId);
        this.getQuantiteRestUtiliseeParweek(medicamentId);
        this.getQuantiteRestUtiliseeParmois(medicamentId);
        this.getQuantiteRestUtiliseeParmoisparper(medicamentId);
        this.getMedicinByMedicamentPationId(medicamentId);
      }
  
    });
  }

  getMedicinByMedicamentPationId(medicamentId: number) {
    this.garageService.getMedicinByMedicamentPationId(medicamentId)
    .subscribe(
      (data: UtilisationMedicament[]) => {
        this.utilisations = data;
      },
      (error) => {
        console.error('Erreur lors de la récupération des utilisations de médicaments', error);
      }
    );
}
  getQuantiteRestUtiliseeParmoisparper(medicamentId: number) {
    this.garageService.getQuantiteRestUtiliseeParmoisparper(medicamentId)
    .subscribe((quantite) => {
      this.progress3 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteRestUtiliseeParmois(medicamentId: number) {
    this.garageService.getQuantiteRestUtiliseeParmois(medicamentId)
    .subscribe((quantite) => {
      this.notquantite6 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteRestUtiliseeParweek(medicamentId: number) {
    this.garageService.getQuantiteRestUtiliseeParweek(medicamentId)
    .subscribe((quantite) => {
      this.notquantite5 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteRestUtiliseeParjour(medicamentId: number) {
    this.garageService.getQuantiteRestUtiliseeParjour(medicamentId)
    .subscribe((quantite) => {
      this.notquantite4 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getTotalNotQuantitenonUtiliseeByceMois(medicamentId: number, homeId: number) {
    this.garageService.getTotalNotQuantitenonUtiliseeByceMois(medicamentId,homeId)
    .subscribe((quantite) => {
      this.progress2 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteNotUtiliseeParMois(medicamentId: number) {
    this.garageService.getQuantiteNotUtiliseeParMois(medicamentId)
    .subscribe((quantite) => {
      this.notquantite3 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteNotUtiliseeParsemain(medicamentId: number) {
    this.garageService.getQuantiteNotUtiliseeParsemain(medicamentId)
    .subscribe((quantite) => {
      this.notquantite2 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteNotUtiliseeParjour(medicamentId: number) {
    this.garageService.getQuantiteNotUtiliseeParjour(medicamentId)
    .subscribe((quantite) => {
      this.notquantite = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getTotalQuantitenonUtiliseeByceMois(medicamentId: number, homeId: number) {
    this.garageService.getTotalQuantitenonUtiliseeByceMois(medicamentId,homeId)
    .subscribe((quantite) => {
      this.progress = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getQuantiteUtiliseeParmois(medicamentId: number) {
    this.garageService.getQuantiteUtiliseeParmois(medicamentId)
    .subscribe({
      next: (quantite: number) => {
        this.quantiteUtilisee3 = quantite;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des données :', err);
      }
    });
}
  getQuantiteUtiliseeParsoumen(medicamentId: number) {
    this.garageService.getQuantiteUtiliseeParsoumen(medicamentId)
    .subscribe({
      next: (quantite: number) => {
        this.quantiteUtilisee2 = quantite;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des données :', err);
      }
    });
}
  getQuantiteUtiliseeParjour(medicamentId: number) {
    this.garageService.getQuantiteUtiliseeParjour(medicamentId)
    .subscribe({
      next: (quantite: number) => {
        this.quantiteUtilisee = quantite;
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des données :', err);
      }
    });
}
  getQuantiteNonUtiliseeParMois(medicamentId: number) {
    this.garageService.getQuantiteNonUtiliseeParMois(medicamentId).subscribe(
      (data) => {
        this.medicamentNonData = data;
        this.renderChart3();  // Une fois les données reçues, on dessine le graphique
      },
      (error) => {
        console.error('Erreur lors de la récupération des données de médicament', error);
      }
    );
  }
  getQuantiteUtiliseeParMois(medicamentId: number) {
    this.garageService.getQuantiteUtiliseeParMois(medicamentId).subscribe(
      (data) => {
        this.medicamentData = data;
        this.renderChart2();  // Une fois les données reçues, on dessine le graphique
      },
      (error) => {
        console.error('Erreur lors de la récupération des données de médicament', error);
      }
    );
  }
  calculerPourcentageNonUtilisationParMois(medicamentId: number) {
    this.garageService.calculerPourcentageNonUtilisationParMois(medicamentId).subscribe(
      (data) => {
        this.medicamentCounts = data;
        this.renderChart(); // Appel de la méthode pour dessiner le graphique
      },
      (error) => {
        console.error('Erreur lors de la récupération des pourcentages de médicaments non utilisés', error);
      }
    );
  }
  
  getPourcentageUtilisationParMois(medicamentId: number) {
    this.garageService.getPourcentageUtilisationParMois(medicamentId).subscribe(
      (data) => {
        this.medicamentCountutuliser = data;
        this.renderChart(); // Appel de la méthode pour dessiner le graphique
      },
      (error) => {
        console.error('Erreur lors de la récupération des pourcentages de médicaments utilisés', error);
      }
    );
  }
  renderChart3(): void {
    if (Object.keys(this.medicamentNonData).length > 0) {
      const months = Object.keys(this.medicamentNonData);  // Récupère les mois (clés)
      const quantities = Object.values(this.medicamentNonData);  // Récupère les quantités (valeurs)

      const options = {
        chart: {
          type: 'line',
          height: 350,
          zoom: {
            enabled: true
          }
        },
        series: [{
          name: 'Quantité non disponible',
          data: quantities
        }],
        xaxis: {
          categories: months  // Affiche les mois sur l'axe des X
        },
        dataLabels: {
          enabled: true  // Affiche les étiquettes de données sur chaque point
        },
        stroke: {
          curve: 'smooth'  // Courbe lissée pour la ligne
        },
        colors: ['#545454'],  // Couleur de la ligne
        legend: {
          position: 'bottom',
          horizontalAlign: 'center'
        },
        tooltip: {
          y: {
            formatter: function (val: string) {
              return val + " unités";  // Formatage personnalisé de la tooltip
            }
          }
        }
      };
      const chart = new ApexCharts(document.querySelector("#chart3"), options);
      chart.render();
    }
  }



  renderChart2(): void {
    if (Object.keys(this.medicamentData).length > 0) {
      const months = Object.keys(this.medicamentData);  // Récupère les mois (clés)
      const quantities = Object.values(this.medicamentData);  // Récupère les quantités (valeurs)

      const options = {
        chart: {
          type: 'line',
          height: 350,
          zoom: {
            enabled: true
          }
        },
        series: [{
          name: 'Quantité Utilisée',
          data: quantities
        }],
        xaxis: {
          categories: months  // Affiche les mois sur l'axe des X
        },
        dataLabels: {
          enabled: true  // Affiche les étiquettes de données sur chaque point
        },
        stroke: {
          curve: 'smooth'  // Courbe lissée pour la ligne
        },
        colors: ['#FFA500'],  // Couleur de la ligne
        legend: {
          position: 'bottom',
          horizontalAlign: 'center'
        },
        tooltip: {
          y: {
            formatter: function (val: string) {
              return val + " unités";  // Formatage personnalisé de la tooltip
            }
          }
        }
      };

      const chart = new ApexCharts(document.querySelector("#chart2"), options);
      chart.render();
    }
  }
  renderChart(): void {
    // Vérification si les données existent avant de dessiner le graphique
    if (Object.keys(this.medicamentCounts).length > 0 && Object.keys(this.medicamentCountutuliser).length > 0) {
      const months = Object.keys(this.medicamentCountutuliser); // Mois comme catégories pour l'axe X
      const countsNonUtilise = Object.values(this.medicamentCounts); // Valeurs pour les médicaments non utilisés
      const countsUtiliser = Object.values(this.medicamentCountutuliser); // Valeurs pour les médicaments utilisés
  
      // Options du graphique ApexCharts
      const options = {
        chart: {
          height: 350,
          type: 'area', // Utilisez 'line' pour dessiner des courbes multiples
          zoom: {
            enabled: true
          },
          toolbar: {
            show: false // Masquer la barre d'outils de zoom
          }
        },
        series: [
          {
            name: 'Médicaments non utilisés',
            data: countsNonUtilise // Données pour la première courbe
          },
          {
            name: 'Médicaments utilisés',
            data: countsUtiliser // Données pour la deuxième courbe
          }
        ],
        colors: ['#7D4988', '#66BB6A'], // Couleurs des séries
        stroke: {
       curve: 'smooth'
        },
        xaxis: {
          categories: months, // Mois en tant que catégories pour l'axe X
        
        },
        yaxis: {
       
        },
        fill: {
          opacity: 0.5// Opacité pour le remplissage (si vous utilisez un graphique de type 'area')
        },
      
        legend: {
          position: 'bottom', // Position de la légende en bas
          horizontalAlign: 'center' // Alignement horizontal centré
        }
      };
  
      // Vérification si le graphique existe déjà
      const chartElement = document.querySelector("#chart");
      if (chartElement) {
        // Si un graphique est déjà rendu, il doit être détruit pour éviter des erreurs
        const existingChart = ApexCharts.getChartByID(chartElement.getAttribute('id'));
        if (existingChart) {
          existingChart.destroy();
        }
      }
  
      // Créer et rendre le graphique
      const chart = new ApexCharts(chartElement, options);
      chart.render(); // Afficher le graphique
    }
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
}
