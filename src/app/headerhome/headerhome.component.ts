import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
declare const ApexCharts: any; 
@Component({
  selector: 'app-headerhome',
  templateUrl: './headerhome.component.html',
  styleUrls: ['./headerhome.component.css']
})
export class HeaderhomeComponent implements OnInit{
  homeDto :any []= [];
  displayedHome: any[] = [];
  
  chart: any;
  constructor(private GarageServicesService: GarageServicesService) { }
  ngOnInit() {
    this.getHome();
    this.renderChart();
  }
  renderChart(): void {
    const options = {
      chart: {
        type: 'area', // Type du graphique
        height: 350,
        // autres options du graphique
      },
      stroke: {
        curve: 'smooth' // Courbe lissée pour le spline
      },
      series: [{
        name: 'Example Series',
        data: [30, 40, 35, 50, 49, 60, 70, 91, 125]
      }],
      xaxis: {
        categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep'] // Étiquettes sur l'axe X
      },
      fill: {
        opacity: 0.5 // Opacité de l'aire
      },
      // autres options
    };

    this.chart = new ApexCharts(document.querySelector("#chart"), options);
    this.chart.render();
  }
  
  getHome(): void {
    this.GarageServicesService.getHome().subscribe(
      (data: any[]) => {
        this.homeDto = data;
        this.displayedHome = this.homeDto.slice(0, 1);
        
        this.homeDto.forEach(homeDto => {
          homeDto.image = 'data:image/jpeg;base64,' + homeDto.image;
        });
      }
    );
  }
  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }
  series = [44, 55, 67, 83];
  labels = ['Apples', 'Oranges', 'Bananas', 'Berries'];
  total = this.series.reduce((acc, val) => acc + val, 0);

  // Paramètres du graphique
  width = 350;
  height = 350;
  radius = 100;

  // Calculer l'angle pour chaque section
  getArcPath(value: number, total: number, index: number) {
    const startAngle = (index === 0 ? 0 : this.series.slice(0, index).reduce((acc, val) => acc + (val / total) * 360, 0));
    const endAngle = startAngle + (value / total) * 360;

    const x1 = this.radius * Math.cos((Math.PI / 180) * startAngle);
    const y1 = this.radius * Math.sin((Math.PI / 180) * startAngle);
    const x2 = this.radius * Math.cos((Math.PI / 180) * endAngle);
    const y2 = this.radius * Math.sin((Math.PI / 180) * endAngle);

    const largeArcFlag = value / total > 0.5 ? 1 : 0;

    return `M ${this.width / 2} ${this.height / 2} 
            L ${this.width / 2 + x1} ${this.height / 2 - y1} 
            A ${this.radius} ${this.radius} 0 ${largeArcFlag} 1 
            ${this.width / 2 + x2} ${this.height / 2 - y2} 
            Z`;
  }
}