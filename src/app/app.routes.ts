import { ActivatedRouteSnapshot, Routes } from '@angular/router';
import { COUNTRIES } from './utils/country.data';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./pages/home/home.component').then((c) => c.HomeComponent),
  },
  {
    path: ':country',
    loadComponent: () =>
      import('./pages/country-details/country-details.component').then(
        (c) => c.CountryDetailsComponent,
      ),
    resolve: {
      country: (route: ActivatedRouteSnapshot) => {
        const key = route.params['country'].toLowerCase();
        return COUNTRIES.find(
          (country) =>
            country.alpha3Code.toLowerCase() === key ||
            country.name.toLowerCase() === key,
        );
      },
    },
  },
  { path: '**', redirectTo: '' },
];
