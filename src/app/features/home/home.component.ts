import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, stagger, query } from '@angular/animations';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss'],
  animations: [
    trigger('fadeInUp', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(40px)' }),
        animate('0.6s ease', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('staggerCards', [
      transition(':enter', [
        query('.filiere-card', [
          style({ opacity: 0, transform: 'translateY(30px)' }),
          stagger(150, [
            animate('0.5s ease', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})
export class HomeComponent {

  filieres = [
    {
      icon: 'fas fa-network-wired',
      titre: 'Génie Informatique',
      description: 'Formation en développement logiciel, réseaux et systèmes d\'information.',
      duree: '3 ans',
      niveau: 'Licence'
    },
    {
      icon: 'fas fa-bolt',
      titre: 'Génie Électrique',
      description: 'Formation en électrotechnique, automatisme et énergie électrique.',
      duree: '3 ans',
      niveau: 'Licence'
    },
    {
      icon: 'fas fa-hard-hat',
      titre: 'Génie Civil',
      description: 'Formation en construction, infrastructure et travaux publics.',
      duree: '3 ans',
      niveau: 'Licence'
    },
    {
      icon: 'fas fa-industry',
      titre: 'Génie Mécanique',
      description: 'Formation en conception mécanique, production et maintenance.',
      duree: '3 ans',
      niveau: 'Licence'
    },
    {
      icon: 'fas fa-leaf',
      titre: 'Génie de l\'Eau',
      description: 'Formation en hydraulique, assainissement et gestion des ressources en eau.',
      duree: '3 ans',
      niveau: 'Licence'
    },
    {
      icon: 'fas fa-fire',
      titre: 'Génie Thermique',
      description: 'Formation en énergie thermique, climatisation et énergies renouvelables.',
      duree: '3 ans',
      niveau: 'Licence'
    }
  ];

  stats = [
    { valeur: '50+', label: 'Années d\'existence' },
    { valeur: '5000+', label: 'Diplômés' },
    { valeur: '6', label: 'Filières' },
    { valeur: '98%', label: 'Taux d\'insertion' }
  ];

  constructor(private router: Router) {}

  candidater(): void {
    this.router.navigate(['/auth/register']);
  }

  seConnecter(): void {
    this.router.navigate(['/auth/login']);
  }
}
