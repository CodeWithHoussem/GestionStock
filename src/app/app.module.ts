import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http'; // Importez HttpClientModule ici
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HeaderhomeComponent } from './headerhome/headerhome.component';
import { EvenmentImageComponent } from './evenment-image/evenment-image.component';
import { PostPageComponent } from './post-page/post-page.component';
import { FaqtsComponent } from './faqts/faqts.component';
import { SigninComponent } from './signin/signin.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { Signin2Component } from './signin2/signin2.component';
import { SignupComponent } from './signup/signup.component';
import { ForgetpassComponent } from './forgetpass/forgetpass.component';
import { DoctorComponent } from './doctor/doctor.component';
import { DoctorbodyComponent } from './doctorbody/doctorbody.component';
import { Sidbar2Component } from './sidbar2/sidbar2.component';
import { DoctorhomeComponent } from './doctorhome/doctorhome.component';
import { ChartjscercleComponent } from './chartjscercle/chartjscercle.component';
import { ChartlineComponent } from './chartline/chartline.component';
import { AllpationComponent } from './allpation/allpation.component';
import { RendevauxidComponent } from './rendevauxid/rendevauxid.component';
import { MedicinuserComponent } from './medicinuser/medicinuser.component';
import { PationsComponent } from './pations/pations.component';
import { PationidComponent } from './pationid/pationid.component';
import { AllmedicinComponent } from './allmedicin/allmedicin.component';
import { MedicindetaillComponent } from './medicindetaill/medicindetaill.component';
import { AddmedicinComponent } from './addmedicin/addmedicin.component';
import { CalenderComponent } from './calender/calender.component';
import { FullCalendarModule } from '@fullcalendar/angular';
import { CalendrierComponent } from './calendrier/calendrier.component';
import { AssistantComponent } from './assistant/assistant.component';
import { AddpersonnelComponent } from './addpersonnel/addpersonnel.component';
import { AddassistanteComponent } from './addassistante/addassistante.component';
import { ParametreComponent } from './parametre/parametre.component';
import { PharmacyhomeComponent } from './pharmacyhome/pharmacyhome.component';
import { Barmenu2Component } from './barmenu2/barmenu2.component';
import { PharmacyComponent } from './pharmacy/pharmacy.component';
import { RendevauxpharmComponent } from './rendevauxpharm/rendevauxpharm.component';
import { OrdonanceComponent } from './ordonance/ordonance.component';
import { PationpharmaComponent } from './pationpharma/pationpharma.component';
import { MedicinpharmaComponent } from './medicinpharma/medicinpharma.component';
import { Barmenu3Component } from './barmenu3/barmenu3.component';
import { AssisstantComponent } from './assisstant/assisstant.component';
import { AssistanthomeComponent } from './assistanthome/assistanthome.component';
import { Rendevaux2Component } from './rendevaux2/rendevaux2.component';
import { PationassistantComponent } from './pationassistant/pationassistant.component';
import { AddrendidComponent } from './addrendid/addrendid.component';
import { AjouterpationComponent } from './ajouterpation/ajouterpation.component';




@NgModule({
  declarations: [ 
    AppComponent,

    HeaderhomeComponent,
     EvenmentImageComponent,
     PostPageComponent,
     FaqtsComponent,
     SigninComponent,
     Signin2Component,
     SignupComponent,
     ForgetpassComponent,
     DoctorComponent,
     DoctorbodyComponent,
     Sidbar2Component,
     DoctorhomeComponent,
     ChartjscercleComponent,
     ChartlineComponent,
     AllpationComponent,
     RendevauxidComponent,
     MedicinuserComponent,
     PationsComponent,
     PationidComponent,
     AllmedicinComponent,
     MedicindetaillComponent,
     AddmedicinComponent,
     CalenderComponent,
     CalendrierComponent,
     AssistantComponent,
     AddpersonnelComponent,
     AddassistanteComponent,
     ParametreComponent,
     PharmacyhomeComponent,
     Barmenu2Component,
     PharmacyComponent,
     RendevauxpharmComponent,
     OrdonanceComponent,
     PationpharmaComponent,
     MedicinpharmaComponent,
     Barmenu3Component,
     AssisstantComponent,
     AssistanthomeComponent,
     Rendevaux2Component,
     PationassistantComponent,
     AddrendidComponent,
     AjouterpationComponent,
   
  
  
   
  ], 
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
    HttpClientModule,
    ReactiveFormsModule,
    FullCalendarModule
  
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
