import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { Utilisateur } from '../Models/Utilisateur';

@Component({
  selector: 'app-assistant',
  templateUrl: './assistant.component.html',
  styleUrls: ['./assistant.component.css']
})
export class AssistantComponent implements OnInit {
  utilisateurs: Utilisateur[] = [];
  gradients: { [key: number]: string } = {};
  constructor(private GarageServicesService: GarageServicesService) {}

  ngOnInit(): void {
    this.getAllUtilisateurs()
}
getAllUtilisateurs() {
  this.GarageServicesService.getAllUtilisateurs().subscribe(
    (data: Utilisateur[]) => {
      this.utilisateurs = data;

      // Vérifier et assigner une image par défaut pour chaque utilisateur
      this.utilisateurs.forEach(utilisateur => {
        if (!utilisateur.image || utilisateur.image.length === 0) {
          utilisateur.image = '../../assets/images/dfb8770ebc590a2eaeb851c87597dfc7.png';
        } else {
          utilisateur.image = 'data:image/jpeg;base64,' + utilisateur.image;
        }

        // Assigner un dégradé unique à chaque utilisateur
        this.gradients[utilisateur.id] = this.getRandomGradient();
      });
    },
    (error) => {
      console.error('Erreur lors de la récupération des utilisateurs:', error);
    }
  );
}

  getRandomGradient(): string {
    const gradients = [
      'linear-gradient(45deg, #a52dd8, #e29bf1)',
      'linear-gradient(135deg, #00bcd4, #4ca1af)',
      'linear-gradient(90deg, #4caf50, #81c784)',
      'linear-gradient(316deg, #fc5286, #fbaaa2)',
      'linear-gradient(120deg, #3f51b5, #7986cb)',
      'linear-gradient(180deg, #795548, #a1887f)'
    ];
    // Choisir un dégradé aléatoire parmi la liste
    return gradients[Math.floor(Math.random() * gradients.length)];
  }

  // Méthode pour obtenir le dégradé d'un utilisateur spécifique
  getUserGradient(userId: number): string {
    return this.gradients[userId];
  }
}
