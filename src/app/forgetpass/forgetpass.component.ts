import { Component, OnInit } from '@angular/core';
import { GarageServicesService } from '../garage-services.service';
import { Router } from '@angular/router';
import * as Aos from 'aos';

@Component({
  selector: 'app-forgetpass',
  templateUrl: './forgetpass.component.html',
  styleUrls: ['./forgetpass.component.css']
})
export class ForgetpassComponent  implements OnInit{
  homeDto: any[] = [];
  displayedHome: any[] = [];
  email: string = '';
  resetSuccess: boolean = false;
  message: string = ''; 
  constructor(  private GarageServicesService: GarageServicesService,  private router: Router) { }
  ngOnInit(): void {
    this.getHome();
    this.  resetPassword();
    this.initializeAOS();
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
    private initializeAOS(): void {
      Aos.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true
      });
    }
  resetPassword(): void {
    if (!this.email) {
      this.message = 'Please enter an email address.';
      return;
    }

    this.GarageServicesService.resetPassword(this.email).subscribe(
      response => {
        console.log('Réinitialisation de mot de passe réussie:', response);
        this.resetSuccess = true;
        this.message = 'Réinitialisation de mot de passe réussie.';
        this.router.navigate(['/signin']);
      },
      error => {
        console.error('Erreur lors de la réinitialisation de mot de passe:', error);
        this.message = 'Erreur lors de la réinitialisation de mot de passe. Veuillez réessayer.';
        
      }
    );
  }
}

