import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';
import { homeDto } from './Models/EntrepriseDto';
import { evenmentDto } from './Models/evenmentDto';
import { LoginRequest } from './Models/LoginRequest';
import { Utilisateur } from './Models/Utilisateur';
import { JwtResponse } from './Models/JwtResponse';
import { SignupRequest } from './Models/SignupRequest';
import { MessageResponse } from './Models/MessageResponse';
 import { pation }from './Models/pation';
 import { Rendevaux}from './Models/Rendevaux';
import { MedecamentNexistePasDTO } from './Models/MedecamentNexistePasDTO ';
import { UtilisationMedicament } from './Models/UtilisationMedicament';
import { medicament } from './Models/medicament';
import { ChangePasswordRequest } from './Models/ChangePasswordRequest ';
@Injectable({
  providedIn: 'root'
})
export class GarageServicesService {
  private baseUrl = 'http://localhost:8081';
  private apiUrl = this.baseUrl;
  private jwtTokenKey = 'bezKoderSecretKey'
  private appToken = '485acc37-649e-43b4-9663-3e2ea7dce6e9'; // Remplacez par votre jeton d'application
  private appSecret = '29e96e53-c807-462e-b48e-3f58ca6ace46'; // Remplacez par votre secret d'application
  constructor(private http: HttpClient) { }
  getHome(): Observable<homeDto[]> {
    return this.http.get<homeDto[]>(`${this.baseUrl}/gethome`);
  }
  getevenmentimage():Observable<evenmentDto[]> {
    return this.http.get<evenmentDto[]>(`${this.baseUrl}/getevent`);
  }
  connect(loginRequest: LoginRequest): Observable<JwtResponse> {
    return this.http.post<JwtResponse>(`${this.baseUrl}/signin`, loginRequest); // Correction ici
  }
  saveToken(token: string): void {
    localStorage.setItem(this.jwtTokenKey, token);
  }
  getToken(): string | null {
    return localStorage.getItem(this.jwtTokenKey);
  }
  saveuser(utilisateur: Utilisateur, accessToken: string) {
    localStorage.setItem("user", JSON.stringify(Utilisateur));
    localStorage.setItem("jwt", accessToken)
  }
  removeToken(): void {
    localStorage.removeItem(this.jwtTokenKey);
  }
  getProfile() {
    const token = localStorage.getItem('access_token');  // Récupérer le token depuis le stockage local
    const headers = new HttpHeaders().set('Authorization', `Bearer ${token}`);

    return this.http.get('/profile', { headers });
  }
  registerUser(signupRequest: SignupRequest): Observable<MessageResponse> {
    return this.http.post<MessageResponse>(`${this.baseUrl}/signup`, signupRequest);
  }
  resetPassword(email: string): Observable<string> {
    const params = new HttpParams().set('email', email);
    return this.http.post(`${this.baseUrl}/reset-password`, {}, { params, responseType: 'text' });
  }
  getUserById(id: number): Observable<Utilisateur> {
    return this.http.get<Utilisateur>(`${this.baseUrl}/${id}`);
  }
  getNumberDoctors(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/countdoctors`);
  }
  getNumberDoctorsAssitance(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/countassistance`);
  }
  getNumberPharmacy(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/countpharmacy`);
  }
  countMedicaments(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/countMedicaments`);
  }
  getMedicamentsCountByMonth(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/medicamentsbymonth`);
  }
  getMedicamentsUtuliser(): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/medicamentsbyUtuliserparmonth`);
  }
  getTotalQuentiter(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/utilizationpercentage`);
  }
  getTotalQuentiterUtuliser(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/restutilizationpercentage`);
  }
  getPationSatisfee(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/satisfactionper`);
  }
  getPationsWithUnacceptedRendezVous(): Observable<pation[]> {
    return this.http.get<pation[]>(`${this.baseUrl}/unacceptedrendezvous`);
  }
  getUnacceptedRendezvous(): Observable<Rendevaux[]> {
    return this.http.get<Rendevaux[]>(`${this.apiUrl}/unaccepted`);
  }
  getMedecamentnexistepas(): Observable<MedecamentNexistePasDTO[]> {
    return this.http.get<MedecamentNexistePasDTO[]>(`${this.apiUrl}/getMedecamentnexistepas`);
  }
  getQuantiteUtilisee(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/usesbyquantitedesc`);
  }
  getQuantitenonexiste(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/usedbyquantitedescnon`);
  }
  getMalePatientsCountByWeekday():  Observable<{ [key: string]: number }>{
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/countmalebyweekday`);
  }
  getFemalePatientsCountByWeekday():  Observable<{ [key: string]: number }>{
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/countfemalebyweekday`);
  }
  getRendevaux(): Observable<Rendevaux[]> {
    return this.http.get<Rendevaux[]>(`${this.baseUrl}/rendevaux`);
  }
  searchRendevauxByPationNom(nom: string): Observable<Rendevaux[]> {
    return this.http.get<Rendevaux[]>(`${this.apiUrl}/rendevaux/search?nom=${nom}`);
  }
  getRendevauxById(idrendevaux: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/rendevaux/${idrendevaux}`).pipe(
      catchError(error => {
        console.error('Erreur lors de la récupération du rendez-vous:', error);
        return throwError(error); // Relance l'erreur pour le traitement dans le composant
      })
    );
  }
  modifierRendevaux(idrendevaux: number, rendevaux: Rendevaux): Observable<Rendevaux> {
    const url = `${this.baseUrl}/modifier/${idrendevaux}`;
    return this.http.put<Rendevaux>(url, rendevaux, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }
  getMedicin(): Observable<medicament[]> {
    return this.http.get<medicament[]>(`${this.baseUrl}/allMedicin`);
  }
  searchMedicinByPationNom(nom: string): Observable<medicament[]> {
    return this.http.get<medicament[]>(`${this.apiUrl}/medicin/search?nom=${nom}`);
  }
  utiliserMedicament(pationId: number, medicamentId: number, quantite: number): Observable<string> {
    const url = `${this.apiUrl}/utiliser/${pationId}/${medicamentId}`;
    const headers = new HttpHeaders({ 'Content-Type': 'application/json' });

    return this.http.post<string>(url, null, {
      headers,
      params: { quantite: quantite.toString() }
    });
  }
  getMedicamentById(medicamentId: number): Observable<Utilisateur> {
    return this.http.get<Utilisateur>(`${this.baseUrl}/medicamentId/${medicamentId}`);
  }
  getAllPations(): Observable<pation[]> {
    return this.http.get<pation[]>(`${this.baseUrl}/getallpation`);
  }
  searchPation(nom: string): Observable<pation[]> {
    return this.http.get<pation[]>(`${this.apiUrl}/pation/search?nom=${nom}`);
  }
  getPationById(pationId: number): Observable<pation> {
    return this.http.get<pation>(`${this.baseUrl}/pation/${pationId}`);
  }
  getTotalQuantiteUtiliseeByPationId(pationId: number): Observable<number> {
    const url = `${this.baseUrl}/pationutulisation/${pationId}`;
    return this.http.get<number>(url);
  }
  getTotalQuantiteNONUseByPationId(pationId: number): Observable<number> {
    const url = `${this.baseUrl}/pationNonUtulisation/${pationId}`;
    return this.http.get<number>(url);
  }
  getTotalQuantiteUtiliseeByMois(pationId: number , homeId : number): Observable<number> {
    const url = `${this.baseUrl}/totalparper/${pationId}/${homeId}`;
    return this.http.get<number>(url);
  }
  getTotalQuantitenonUtiliseeByMois(pationId: number , homeId : number): Observable<number> {
    const url = `${this.baseUrl}/totalnonparper/${pationId}/${homeId}`;
    return this.http.get<number>(url);
  }
  getMedicinByPationId(pationId: number): Observable<UtilisationMedicament[]> {
    return this.http.get<UtilisationMedicament[]>(`${this.baseUrl}/medicinpationuse/${pationId}`);
  }
  modifierMedicin(idmedicin: number, medicament: medicament): Observable<medicament> {
    const url = `${this.baseUrl}/modifierMedicin/${idmedicin}`;
    return this.http.put<medicament>(url, medicament, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }
  getPourcentageUtilisationParMois(medicamentId: number): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/pourcentageUtilisation/${medicamentId}`);
  }
  calculerPourcentageNonUtilisationParMois(medicamentId: number): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/pourcentageNonUtilisation/${medicamentId}`);
  }
  getQuantiteUtiliseeParMois(medicamentId: number): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/quantiteParMois/${medicamentId}`);
  }
  getQuantiteNonUtiliseeParMois(medicamentId: number): Observable<{ [key: string]: number }> {
    return this.http.get<{ [key: string]: number }>(`${this.baseUrl}/quantiteNonParMois/${medicamentId}`);
  }
  getQuantiteUtiliseeParjour(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/quantiteSutilisee/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteUtiliseeParsoumen(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/quantiteSutiliseeparcemain/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteUtiliseeParmois(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/quantiteSutiliseeparmois/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getTotalQuantitenonUtiliseeByceMois(medicamentId: number , homeId : number): Observable<number> {
    const url = `${this.baseUrl}/totalusedcemois/${medicamentId}/${homeId}`;
    return this.http.get<number>(url);
  }
  getQuantiteNotUtiliseeParjour(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/quantiteNotSutilisee/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteNotUtiliseeParsemain(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/quantiteNonSutiliseeparcemain/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteNotUtiliseeParMois(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/quantiteNonSutiliseeparmois/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getTotalNotQuantitenonUtiliseeByceMois(medicamentId: number , homeId : number): Observable<number> {
    const url = `${this.baseUrl}/totalNotusedcemois/${medicamentId}/${homeId}`;
    return this.http.get<number>(url);
  }
  getQuantiteRestUtiliseeParjour(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/restant/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteRestUtiliseeParweek(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/restantweek/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteRestUtiliseeParmois(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/restantmois/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getQuantiteRestUtiliseeParmoisparper(medicamentId: number): Observable<number> {
    const url = `${this.baseUrl}/restantmoisper/${medicamentId}`;
    return this.http.get<number>(url);
  }
  getMedicinByMedicamentPationId(medicamentId: number): Observable<UtilisationMedicament[]> {
    return this.http.get<UtilisationMedicament[]>(`${this.baseUrl}/medicamentuses/${medicamentId}`);
  }
  addMedicament(medicament: medicament): Observable<medicament> {
    const url = `${this.baseUrl}/addmedicament`;
    return this.http.post<medicament>(url, medicament, {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  getTotalQuantiteUtilisee(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/totalquantiteutilisee`);
  }
  getTotalQuantiteMedicin(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/totalquantitemedicinutilisee`);
  }
  getTotalQuantitNonExistn(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/totalquantiteNonexist`);
  }
  getNumberPation(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/countPation`);
  }
  getNumberRendevaux(): Observable<number> {
    return this.http.get<number>(`${this.baseUrl}/countRendevaux`);
  }
  getAllUtilisateurs(): Observable<Utilisateur[]> {
    return this.http.get<Utilisateur[]>(`${this.baseUrl}/getalluser`);
  }
  changePassword(userId: number, changePasswordRequest: ChangePasswordRequest): Observable<any> {
    const url = `${this.apiUrl}/change-password/${userId}`;
    const headers = new HttpHeaders({
      'Content-Type': 'application/json'
    });

    return this.http.put(url, changePasswordRequest, { headers });
  }
  modifierUser(userId: number, Utilisateur: Utilisateur): Observable<Utilisateur> {
    const url = `${this.baseUrl}/modifierUtilisateur/${userId}`;
    return this.http.put<Utilisateur>(url, Utilisateur, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }
  updateUserImage(userId: number, imageFile: File): Observable<any> {
    const url = `${this.baseUrl}/update-image/${userId}`;

    // Créer un objet FormData pour envoyer le fichier image
    const formData: FormData = new FormData();
    formData.append('image', imageFile);

    return this.http.put(url, formData, {
      headers: new HttpHeaders({
        // 'Content-Type': 'multipart/form-data' // Pas besoin de définir le content type avec FormData
      }),
      responseType: 'text' // Si vous attendez un message de succès en tant que texte
    });
  }
  modifierRendevaux2(idrendevaux: number): Observable<Rendevaux> {
    const url = `${this.apiUrl}/modifier2/${idrendevaux}`;
    return this.http.put<Rendevaux>(url, {});
  }
  modofierHome(homeId: number, homeDto: homeDto): Observable<homeDto> {
    const url = `${this.baseUrl}/modifierhome/${homeId}`;
    return this.http.put<homeDto>(url, homeDto, {
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    });
  }
  getHomebyid(homeId: number): Observable<homeDto> {
    return this.http.get<homeDto>(`${this.baseUrl}/home/${homeId}`);
  }
  updateHomeImage(homeId: number, imageFile: File): Observable<any> {
    const url = `${this.baseUrl}/update-image-home/${homeId}`;

    // Créer un objet FormData pour envoyer le fichier image
    const formData: FormData = new FormData();
    formData.append('image', imageFile);

    return this.http.put(url, formData, {
      headers: new HttpHeaders({
        // 'Content-Type': 'multipart/form-data' // Pas besoin de définir le content type avec FormData
      }),
      responseType: 'text' // Si vous attendez un message de succès en tant que texte
    });
  }
  addRendivaux(Rendevaux: Rendevaux,pationId: number): Observable<Rendevaux> {
    const url = `${this.baseUrl}/ajouterrendevaux/${pationId}`
    return this.http.post<Rendevaux>(url, Rendevaux, {
      headers: { 'Content-Type': 'application/json' }
    });
  }
  ajouterPation(pation: pation): Observable<pation> {
    const url = `${this.baseUrl}/addpation`;
    return this.http.post<pation>(url, pation, {
      headers: { 'Content-Type': 'application/json' }
    });
  }
}
