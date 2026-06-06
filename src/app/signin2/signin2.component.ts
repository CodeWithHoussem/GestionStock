import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-signin2',
  templateUrl: './signin2.component.html',
  styleUrls: ['./signin2.component.css']
})
export class Signin2Component implements OnInit {
  private clientId = '910425678039-upjmoo0uu4jj32fjb71m38eu78s9v8bn.apps.googleusercontent.com'; // Remplacez par votre client ID Google
  private redirectUri = 'http://localhost:4200/signin'; // URL de redirection

  constructor(private route: ActivatedRoute, private http: HttpClient) {}

  ngOnInit() {
    // Vérifiez si l'URL contient un code d'autorisation
    this.route.queryParams.subscribe(params => {
      const authCode = params['code'];
      if (authCode) {
        this.exchangeCodeForToken(authCode);
      }
    });
  }

  login() {
    const scope = 'profile email';
    const authUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${this.clientId}&redirect_uri=${this.redirectUri}&response_type=code&scope=${scope}`;
    window.location.href = authUrl; // Redirige vers l'authentification Google
  }

  exchangeCodeForToken(authCode: string) {
    this.http.post<{ access_token: string }>('http://localhost:8080/exchange-token', { code: authCode })
      .subscribe(response => {
        console.log('Token échangé:', response);
        // Stockez le jeton d'accès dans localStorage
        localStorage.setItem('access_token', response.access_token);
      }, error => {
        console.error('Erreur lors de l\'échange du code:', error);
      });
  }
  
}
