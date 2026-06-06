import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
declare const ApexCharts: any;

@Component({
  selector: 'app-chartline',
  templateUrl: './chartline.component.html',
  styleUrls: ['./chartline.component.css']
})
export class ChartlineComponent implements OnInit {
  malePatientsCount: { [key: string]: number } = {};
  femalPatientsCount: { [key: string]: number } = {};
  chartOptions: any;
  maleDataLoaded: boolean = false;  // Pour suivre si les données masculines sont chargées
  femaleDataLoaded: boolean = false;  // Pour suivre si les données féminines sont chargées

  constructor(private GarageServicesService: GarageServicesService) { }

  ngOnInit() {
    this.loadMalePatientsCount();
    this.loadFemalePatientsCountByWeekday();
  }

  loadFemalePatientsCountByWeekday() {
    this.GarageServicesService.getFemalePatientsCountByWeekday().subscribe(
      (data) => {
        this.femalPatientsCount = data;
        this.femaleDataLoaded = true;  // Les données féminines sont maintenant chargées
        this.checkIfDataIsReady();  // Vérifier si les deux séries de données sont prêtes
      },
      (error) => {
        console.error('Erreur lors de la récupération des données féminines :', error);
      }
    );
  }

  loadMalePatientsCount() {
    this.GarageServicesService.getMalePatientsCountByWeekday().subscribe(
      (data) => {
        this.malePatientsCount = data;
        this.maleDataLoaded = true;  // Les données masculines sont maintenant chargées
        this.checkIfDataIsReady();  // Vérifier si les deux séries de données sont prêtes
      },
      (error) => {
        console.error('Erreur lors de la récupération des données masculines :', error);
      }
    );
  }

  checkIfDataIsReady() {
    // Si les deux séries de données sont chargées, on rend le graphique
    if (this.maleDataLoaded && this.femaleDataLoaded) {
      this.renderChart();
    }
  }

  renderChart() {
    const screenWidth = window.innerWidth; // Largeur de l'écran

    // Définir la largeur en fonction de la taille de l'écran
    let chartWidth;
  
        chartWidth = '100%'; // Pour grands écrans
    
    const maleDays = Object.keys(this.malePatientsCount); // Jours pour les hommes
    const femalDays = Object.keys(this.femalPatientsCount); // Jours pour les femmes
  
    // Fusionner les deux ensembles de jours et supprimer les doublons
    const allDays = [...new Set([...maleDays, ...femalDays])];
  
    // Adapter les données pour correspondre aux jours fusionnés
    const counts = allDays.map(day => this.malePatientsCount[day] || 0); // 0 si pas de données pour un jour
    const femal = allDays.map(day => this.femalPatientsCount[day] || 0);
    this.chartOptions = {
      chart: {
        type: 'bar',
        height: 350,
        width: chartWidth,
        offsetX: 0,
        offsetY: 0,
      },
      plotOptions: {
        bar: {
          horizontal: false,
          columnWidth: "50%",
      
        },
      },
      dataLabels: {
        enabled: false,
      },
      stroke: {
        show: true,
        width: 2,
        colors: ["transparent"],
      },
      xaxis: {
        categories: allDays,
        labels: {
          style: {
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: '12px',
            fontWeight: '400',
            colors: '#9aa0ac',
          },
        },
      },
      yaxis: {
        labels: {
          style: {
            fontFamily: 'Helvetica, Arial, sans-serif',
            fontSize: '11px',
            fontWeight: '400',
            colors: '#9aa0ac',
          },
          formatter: (value: { toString: () => any }) => {
            return value.toString();
          },
        },
      },
      fill: {
        colors: ['rgb(174, 174, 174)', 'rgb(255, 99, 132)'], // Deux couleurs pour les séries
        opacity: 1,
      },
      series: [
        {
          name: 'Male Patients',
          data: counts,
          color: 'rgb(174, 174, 174)',
        },
        {
          name: 'Female Patients',
          data: femal,
          color: 'rgb(255, 99, 132)',
        },
      ],
    };

    // Initialiser le graphique
    const chart2 = new ApexCharts(document.querySelector("#chart2"), this.chartOptions);
    chart2.render();
  }
}
