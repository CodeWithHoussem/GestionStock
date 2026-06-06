import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
@Component({
  selector: 'app-evenment-image',
  templateUrl: './evenment-image.component.html',
  styleUrls: ['./evenment-image.component.css']
})
export class EvenmentImageComponent implements OnInit{
  evenmentDto : any [] = [];
  displayedEvenment: any[] = [];
  currentIndex: number = 0;
  isAnimating: boolean = false;
  constructor(private GarageServicesService: GarageServicesService) { }
  ngOnInit() {
    this.getevenmentimage();
  }
  getevenmentimage(): void {
    this.GarageServicesService.getevenmentimage().subscribe(
      (data: any[]) => {
        this.evenmentDto = data;

        // Modifier chaque image pour le format base64
        this.evenmentDto.forEach(evenmentDto => {
          evenmentDto.image = 'data:image/jpeg;base64,' + evenmentDto.image;
        });

        // Utiliser toutes les images dans le carrousel
        this.displayedEvenment = this.evenmentDto;
      }
    );
  }

  // Fonction pour passer à l'image suivante
  nextImage(): void {
    if (!this.isAnimating) {
      this.isAnimating = true;
      setTimeout(() => {
        this.currentIndex = (this.currentIndex + 1) % this.displayedEvenment.length;
        this.isAnimating = false;
      }, 500); // Durée de l'animation en millisecondes
    }
  }

  // Fonction pour revenir à l'image précédente
  prevImage(): void {
    if (!this.isAnimating) {
      this.isAnimating = true;
      setTimeout(() => {
        this.currentIndex = (this.currentIndex - 1 + this.displayedEvenment.length) % this.displayedEvenment.length;
        this.isAnimating = false;
      }, 500); // Durée de l'animation en millisecondes
    }
  }
}
