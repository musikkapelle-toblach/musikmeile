import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { ImprintComponent } from './imprint/imprint.component';
import { Station1Component } from './stations/station1/station1.component';
import { Station2Component } from './stations/station2/station2.component';
import { Station3Component } from './stations/station3/station3.component';
import { Station4Component } from './stations/station4/station4.component';
import { Station5Component } from './stations/station5/station5.component';
import { Station6Component } from './stations/station6/station6.component';

// The paths of the Stations are printed on the Stelen as QR codes: never change them.
export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: '1', component: Station1Component },
  { path: '2', component: Station2Component },
  { path: '3', component: Station3Component },
  { path: '4', component: Station4Component },
  { path: '5', component: Station5Component },
  { path: '6', component: Station6Component },
  { path: 'imprint', component: ImprintComponent },
];
