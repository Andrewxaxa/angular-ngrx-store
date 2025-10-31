import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTooltipModule } from '@angular/material/tooltip';
import { RouterModule } from '@angular/router';
import { ROUTES_CONFIG } from '../../config/routes.config';

interface INavRoute {
  name: string;
  path: string;
}

@Component({
  selector: 'app-navbar',
  imports: [
    RouterModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatProgressSpinnerModule,
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  routes: INavRoute[] = [
    {
      name: ROUTES_CONFIG['TODOS'].name,
      path: ROUTES_CONFIG['TODOS'].path,
    },
  ];
  routesConfig = ROUTES_CONFIG;
}
