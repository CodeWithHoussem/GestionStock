import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { GarageServicesService } from '../garage-services.service';
import { Router } from '@angular/router';
import { AuthService } from '../Models/AuthService';
import { JwtResponse } from '../Models/JwtResponse';
import * as Aos from 'aos';

@Component({
  selector: 'app-signin',
  templateUrl: './signin.component.html',
  styleUrls: ['./signin.component.css']
})
export class SigninComponent implements OnInit {
  loginForm: FormGroup;
  loading = false;
  loginFailed = false; // Pour gérer les erreurs de connexion
  userNotFound = false; // Pour gérer le cas où l'utilisateur n'existe pas
  homeDto: any[] = [];
  displayedHome: any[] = [];

  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private GarageServicesService: GarageServicesService,
    private router: Router
  ) {
    this.loginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.initializeAOS();
    this.getHome();
    const fragment = window.location.hash;
    const token = this.getAccessTokenFromFragment(fragment);

    if (token) {
      localStorage.setItem('access_token', token);
      this.router.navigate(['/signin']);
    }
  }
 private initializeAOS(): void {
    Aos.init({
      duration: 800,
      easing: 'ease-in-out',
      once: true
    });
  }
  private getAccessTokenFromFragment(fragment: string): string | null {
    const params = new URLSearchParams(fragment.substring(1));
    return params.get('access_token');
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

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.loading = true;
      const loginRequest = this.loginForm.value;

      this.GarageServicesService.connect(loginRequest).subscribe(
        (response: JwtResponse) => {
          this.loginFailed = false; // Réinitialiser l'état d'échec
          this.userNotFound = false; // Réinitialiser l'état utilisateur non trouvé
          const id = response.id;
          this.authService.setUserId(id);
          this.redirectUser(response.roles, id.toString());
        },
        (error) => {
          this.loading = false;
          if (error.status === 404) {
            this.userNotFound = true; // Indiquer que l'utilisateur n'existe pas
          } else {
            this.loginFailed = true; // Indiquer que la connexion a échoué
          }
        }
      );
    }
  }

  private redirectUser(roles: string[], id: string): void {
    const isAdmin = roles.includes('ROLE_DOCTOR');
    const isPharmacy = roles.includes('ROLE_pharmacy');
    const isassistant = roles.includes('ROLE_assistant');

    if (isAdmin) {
      this.router.navigate(['/DoctorHome', id]);
    } else if (isPharmacy) {
      this.router.navigate(['/pharmacyHome',id]);
    } else if (isassistant) {
      this.router.navigate(['/assistantHome', id]);
    }
  }
}
