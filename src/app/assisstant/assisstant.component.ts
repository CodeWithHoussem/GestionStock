import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GarageServicesService } from '../garage-services.service';
@Component({
  selector: 'app-assisstant',
  templateUrl: './assisstant.component.html',
  styleUrls: ['./assisstant.component.css']
})
export class AssisstantComponent implements OnInit {
  userInfo: any;
  intervalId:any;
  showDropdown: boolean = false;
  showNewItem: boolean = false;
  constructor(
    private route: ActivatedRoute,
    private garageService: GarageServicesService,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      let userId = Number(params.get('id'));

      // Vérifie si l'ID est présent dans le localStorage si userId n'existe pas
      if (!userId) {
        userId = Number(localStorage.getItem('userId'));
      }

      if (userId) {
        // Stocker l'ID de l'utilisateur dans localStorage pour persistance
        localStorage.setItem('userId', userId.toString());
        this.getUserById(userId);

        // Configurer l'intervalle pour rafraîchir les détails de l'utilisateur toutes les secondes
        this.intervalId = setInterval(() => {
          this.getUserById(userId); // Appel à la méthode de récupération des détails de l'utilisateur
        }, 3000);
      }
    });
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

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }
  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
}
toggleNewItem() {
  this.showNewItem = !this.showNewItem;
}
}