import { Routes } from '@angular/router';
import { PropertyComponent } from './property/property.component';


export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
    },
    {
        path: 'home',
        loadComponent: () => import('./home/home.component').then(c => c.HomeComponent)
    },
    {
        path: 'about',
        loadComponent: () => import('./about/about.component').then(c => c.AboutComponent)
    },
    {
        path: 'property/:id', component: PropertyComponent
    },
    {
        path: '**',
        loadComponent: () => import('./_utils/error/error.component').then(c => c.ErrorComponent)
    }
];
