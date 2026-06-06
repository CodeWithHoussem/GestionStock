import { Component, Input, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { GarageServicesService } from '../garage-services.service';
import { pation } from '../Models/pation';
import { data } from 'jquery';
import { UtilisationMedicament } from '../Models/UtilisationMedicament';

@Component({
  selector: 'app-pationid',
  templateUrl: './pationid.component.html',
  styleUrls: ['./pationid.component.css']
})
export class PationidComponent implements OnInit {
  @Input() skillName: string = 'Médicament à utiliser';
  @Input() progress: number = 0;
  @Input() skillName2: string = 'Médicament Inexistant';
  @Input() progress2: number = 0;
  @Input() skillName3: string = 'Satification';
  @Input() progress3: number = 0;
  @Input() skillName4: string = 'Non Satisfait';
  @Input() progress4: number = 0;

  homeId: number = 1;
  pation: any;
  pationId: number | null = null;
  utilisations: UtilisationMedicament[] = [];
  constructor(private GarageServicesService: GarageServicesService ,private route: ActivatedRoute) { }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      const pationId = Number(params.get('pationId'));
  
      if (pationId) {
        this.getPationById(pationId);
        this.getTotalQuantiteUtiliseeByPationId(pationId);
        this.getTotalQuantiteNONUseByPationId(pationId);
        this.getTotalQuantiteUtiliseeByMois(pationId ,this.homeId );
        this.getTotalQuantitenonUtiliseeByMois(pationId ,this.homeId );
        this.getMedicinByPationId(pationId);
      }
  
    });
  }
  getMedicinByPationId(pationId: number) {
    this.GarageServicesService.getMedicinByPationId(pationId)
    .subscribe(
      (data: UtilisationMedicament[]) => {
        this.utilisations = data;
      },
      (error) => {
        console.error('Erreur lors de la récupération des utilisations de médicaments', error);
      }
    );
}
  getTotalQuantitenonUtiliseeByMois(pationId: number, homeId: number) {
    this.GarageServicesService.getTotalQuantitenonUtiliseeByMois(pationId,homeId)
    .subscribe((quantite) => {
      this.progress4 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}
  getTotalQuantiteUtiliseeByMois(pationId: number, homeId: number) {
    this.GarageServicesService.getTotalQuantiteUtiliseeByMois(pationId,homeId)
    .subscribe((quantite) => {
      this.progress3 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}

  getTotalQuantiteNONUseByPationId(pationId: number) {
    this.GarageServicesService.getTotalQuantiteNONUseByPationId(pationId)
    .subscribe((quantite) => {
      this.progress2 = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}





  getTotalQuantiteUtiliseeByPationId(pationId: number) {
    this.GarageServicesService.getTotalQuantiteUtiliseeByPationId(pationId)
    .subscribe((quantite) => {
      this.progress = quantite; // Supposons que la quantité totale soit entre 0 et 100
    }, (error) => {
      console.error('Erreur lors de la récupération de la quantité utilisée', error);
    });
}

  getPationById(pationId: number) {
      this.GarageServicesService.getPationById(pationId)
        .subscribe(
          (data: pation) => {
            this.pation = data; // Stocke le rendez-vous récupéré
          },
          (error) => {
            console.error('Erreur lors de la récupération du rendez-vous:', error);
          }
        );
    }
}
