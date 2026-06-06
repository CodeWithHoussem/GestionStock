import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { GarageServicesService } from '../garage-services.service';
import { ChangePasswordRequest } from '../Models/ChangePasswordRequest ';

@Component({
  selector: 'app-parametre',
  templateUrl: './parametre.component.html',
  styleUrls: ['./parametre.component.css']
})
export class ParametreComponent implements OnInit{
  userInfo: any;
  HomeInfo: any;
  selectedFile: File | null = null;
  homeId:number=1;
  constructor( private garageService: GarageServicesService,private route: ActivatedRoute,) { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      let userId = Number(params.get('id'));
      if (userId) {
        this.getUserById(userId);
      }
    });
    this.getHomebyid(this.homeId);
  }
  getHomebyid(homeId: any) {
    this.garageService.getHomebyid(homeId).subscribe(
      (data) => {
        this.HomeInfo = data
      },
      (error) => {
        console.error("Erreur lors de la récupération des informations de l'utilisateur:", error);
      }
    );
  }
  getUserById(userId: number) {
    this.garageService.getUserById(userId).subscribe(
      (data) => {
        this.userInfo = data
      },
      (error) => {
        console.error("Erreur lors de la récupération des informations de l'utilisateur:", error);
      }
    );
  }
  changeUserPassword(userId: number, oldPassword: string, newPassword: string) {
    const changePasswordRequest: ChangePasswordRequest = {
      oldPassword: oldPassword,
      newPassword: newPassword
    };

    this.garageService.changePassword(userId, changePasswordRequest).subscribe(
      response => {
        console.log('Password changed successfully:', response);
      },
      error => {
        console.error('Error changing password:', error);
      }
    );
  }
  modofierHome(homeId: number) {

    this.garageService.modofierHome(homeId, this.HomeInfo)
      .subscribe(
        (response) => {
          console.log('Home mis à jour avec succès:', response);
          this.HomeInfo = response; // Mettez à jour l'état local si nécessaire
        },
        (error) => {
          console.error('Erreur lors de la mise à jour du home:', error);
        }
      );
}
  modifierUser(userId: number) {

    this.garageService.modifierUser(userId, this.userInfo)
      .subscribe(
        (response) => {
          console.log('Rendez-vous mis à jour avec succès:', response);
          this.userInfo = response; // Mettez à jour l'état local si nécessaire
        },
        (error) => {
          console.error('Erreur lors de la mise à jour du rendez-vous:', error);
        }
      );
}
onFileSelected(event: any): void {
  this.selectedFile = event.target.files[0];
}
onUpdateImage(userId: number): void {
  if (this.selectedFile) {
    this.garageService.updateUserImage(userId, this.selectedFile).subscribe(
      (response) => {
        console.log('Image mise à jour avec succès:', response);
      },
      (error) => {
        console.error('Erreur lors de la mise à jour de l\'image:', error);
      }
    );
  }
}
onUpdateImageHome(homeId: number): void {
  if (this.selectedFile) {
    this.garageService.updateHomeImage(homeId, this.selectedFile).subscribe(
      (response) => {
        console.log('Image mise à jour avec succès:', response);
      },
      (error) => {
        console.error('Erreur lors de la mise à jour de l\'image:', error);
      }
    );
  }
}
}
