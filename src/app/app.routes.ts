import { Routes } from '@angular/router';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AboutMeComponent } from './pages/about-me/about-me.component';
import { UxCrimesComponent } from './pages/ux-crimes/ux-crimes.component';
import { AngularCrimesComponent } from './pages/angular-crimes/angular-crimes.component';
import { JavascriptCrimesComponent } from './pages/javascript-crimes/javascript-crimes.component';
import { CssCrimesComponent } from './pages/css-crimes/css-crimes.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      { path: '', component: AboutMeComponent },
      { path: 'about-me', redirectTo: '', pathMatch: 'full' },
      { path: 'ux-crimes', component: UxCrimesComponent },
      { path: 'angular-crimes', component: AngularCrimesComponent },
      { path: 'javascript-crimes', component: JavascriptCrimesComponent },
      { path: 'css-crimes', component: CssCrimesComponent },
      {
        path: '**',
        component: NotFoundComponent,
        title: '404 — Crime Scene Wiped | Frontend Crimes',
      },
    ],
  },
];
