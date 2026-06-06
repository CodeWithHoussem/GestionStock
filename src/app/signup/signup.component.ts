import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { GarageServicesService } from '../garage-services.service';
import { AuthService } from '../Models/AuthService';
import * as Aos from 'aos';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit{
  signupForm: FormGroup;
  loading = false;
  message: string | undefined;
  homeDto: any[] = [];
  displayedHome: any[] = [];
  constructor(
    private formBuilder: FormBuilder,
    private authService: AuthService,
    private GarageServicesService: GarageServicesService,
    private router: Router
  ){    this.signupForm = this.formBuilder.group({
    username: ['', [Validators.required, this.usernameValidator]], // Ajouter le validateur personnalisé
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), this.passwordValidator]], // Validateur personnalisé pour le mot de passe
    roles: [['user']] // Par défaut, assignez le rôle "user"
  });}
  usernameValidator(control: AbstractControl): ValidationErrors | null {
    const forbiddenChars = /[/*#"\'({]/; // Expression régulière pour les caractères interdits
    if (forbiddenChars.test(control.value)) {
      return { forbiddenCharacters: true }; // Retourne une erreur si des caractères interdits sont trouvés
    }
    return null; // Retourne null si aucune erreur
  }
  passwordValidator(control: AbstractControl): ValidationErrors | null {
    const forbiddenChars = /[/*#"\'({]/; // Même expression régulière pour interdire certains caractères
    if (forbiddenChars.test(control.value)) {
      return { forbiddenCharacters: true }; // Retourne une erreur si des caractères interdits sont trouvés
    }
    return null; // Retourne null si aucune erreur
  }
  ngOnInit(): void {
  this.getHome();
  this.  onSubmit();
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
  onSubmit(): void {
    if (this.signupForm.valid) {
      this.loading = true;
      const signupRequest = this.signupForm.value;
      
      this.GarageServicesService.registerUser(signupRequest).subscribe(
        (response) => {
          this.message = 'Inscription réussie!';
          this.loading = false;
          this.router.navigate(['/signin']);
        },
        (error) => {
          this.message = error.error.message || 'Erreur lors de l\'inscription.';
          this.loading = false;
        }
      );
    }
  }

  // Getter pour accéder facilement aux contrôles dans le template HTML
  get f() {
    return this.signupForm.controls;
  }
}
