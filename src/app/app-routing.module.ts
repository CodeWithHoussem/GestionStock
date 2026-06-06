import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HeaderhomeComponent } from './headerhome/headerhome.component';
import { EvenmentImageComponent } from './evenment-image/evenment-image.component';
import { PostPageComponent } from './post-page/post-page.component';
import { FaqtsComponent } from './faqts/faqts.component';
import { SigninComponent } from './signin/signin.component';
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
const routes: Routes = [
  { path: 'header', component: HeaderhomeComponent },
  { path: 'Evenment', component: EvenmentImageComponent },
  { path: 'postimage', component: PostPageComponent },
  { path: 'faqt', component: FaqtsComponent },
  { path: '', component: SigninComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'signin2', component: Signin2Component },
  { path: 'forgetpassword', component: ForgetpassComponent },
  { path: 'Doctor/:id', component: DoctorComponent },
  { path: 'Doctorboddy/:id', component: DoctorbodyComponent },
  { path: 'sidbar2', component: Sidbar2Component },
  { path: 'DoctorHome/:id', component: DoctorhomeComponent },
  { path: 'chartjs', component: ChartjscercleComponent }, 
  { path: 'chartline', component: ChartlineComponent }, 
  { path: 'allpation/:id', component: AllpationComponent }, 
  { path: 'doctor/:id/rendevaux/:idrendevaux', component: RendevauxidComponent }, 
  { path: 'doctor/:id/rendevaux/:idrendevaux/pation/:pationId/medicin/:medicamentId', component: MedicinuserComponent }, 
  { path: 'pations/:id', component: PationsComponent }, 
  { path:'doctor/:id/pation/:pationId', component: PationidComponent }, 
  { path: 'allMedicin/:id', component: AllmedicinComponent }, 
  { path:'doctor/:id/medicin/:medicamentId', component: MedicindetaillComponent }, 
  { path:'addMedicin/:id', component: AddmedicinComponent }, 
  { path: 'calender/:id', component: CalenderComponent }, 
  { path: 'calendrier/:id', component: CalendrierComponent }, 
  { path: 'hommeassistant/:id', component: AssistantComponent }, 
  { path: 'addpersonnel/:id', component: AddpersonnelComponent }, 
  { path: 'addAssistant/:id', component: AddassistanteComponent }, 
  { path: 'parametre/:id', component: ParametreComponent }, 
  { path: 'pharmacyHome/:id', component: PharmacyhomeComponent },
  { path: 'Doctorboddy2/:id', component: Barmenu2Component },
  { path: 'pharmacy/:id', component: PharmacyComponent },
  { path: 'rendevauxphrama/:id', component: RendevauxpharmComponent },
  { path: 'rendevauxphrama/:id/ordonance/:idrendevaux', component: OrdonanceComponent },
  { path: 'pationpharma/:id', component: PationpharmaComponent },
  { path: 'medicinpharma/:id', component: MedicinpharmaComponent },
  { path: 'assistantpharma/:id', component: Barmenu3Component },
  { path: 'assistant/:id', component: AssisstantComponent },
  { path: 'assistantHome/:id', component: AssistanthomeComponent },
  { path: 'rendevaux/:id', component: Rendevaux2Component },
  { path: 'pationAssistant/:id', component: PationassistantComponent },
  { path: 'doctor/:id/addrend/:pationId', component: AddrendidComponent },
  { path: 'ajouterpation/:id', component: AjouterpationComponent },
];
@NgModule({
  imports: [RouterModule.forRoot(routes)],

  exports: [RouterModule]

})
export class AppRoutingModule { }