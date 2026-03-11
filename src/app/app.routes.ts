import { Routes } from '@angular/router';

export const routes: Routes = [
    {path: '', loadComponent: () => import('./views/patient-form/patient-form').then(m => m.PatientForm)},
    {path: 'patient-form', loadComponent: () => import('./views/patient-form/patient-form').then(m => m.PatientForm)},
    {path: '**', loadComponent: () => import('./views/patient-form/patient-form').then(m => m.PatientForm)}
];
