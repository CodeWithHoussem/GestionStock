import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GarageServicesService } from '../garage-services.service';

@Component({
  selector: 'app-doctor',
  templateUrl: './doctor.component.html',
  styleUrls: ['./doctor.component.css']
})
export class DoctorComponent implements OnInit {
  userInfo: any;
  intervalId:any;
  showDropdown: boolean = false;
  showNewItem: boolean = false;
  HomeInfo: any;
  homeId:number=1;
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
        }, 4000);
      }
    });
    
    this.getHomebyid(this.homeId);
  }
  getHomebyid(homeId: any) {
    this.garageService.getHomebyid(homeId).subscribe(
      (data) => {
        // Assigne les données récupérées à HomeInfo
        this.HomeInfo = data;
  
        // Vérifie si HomeInfo est un tableau et applique la conversion pour chaque image
        if (Array.isArray(this.HomeInfo)) {
          this.HomeInfo.forEach(home => {
            home.image = 'data:image/jpeg;base64,' + home.image;
          });
        } else if (this.HomeInfo && this.HomeInfo.image) {
          // Si HomeInfo n'est pas un tableau mais un objet unique
          this.HomeInfo.image = 'data:image/jpeg;base64,' + this.HomeInfo.image;
        }
      },
      (error) => {
        console.error("Erreur lors de la récupération des informations de l'utilisateur:", error);
      }
    );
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
