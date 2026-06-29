import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../../environments/environment';
import { ModeEntreeResponse } from '../../../core/models/mode-entree.model';
import { ApiResponse } from '../../../core/models/api-response.model';

interface TypeDocumentRequis {
  id: number;
  libelle: string;
}

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class Register implements OnInit {

  etape = 1;
  isLoading = false;
  errorMessage = '';
  showPassword = false;

  modesEntree: ModeEntreeResponse[] = [];
  documentsRequis: TypeDocumentRequis[] = [];
  fichiersParDocument: { [key: number]: File | null } = {};

  filieres = [
    'Médecine Générale',
    'Pharmacie',
    'Soins Infirmiers',
    'Santé Publique',
    'Nutrition et Diététique'
  ];

  infosPersonnelles = {
    nom: '',
    prenom: '',
    sexe: '',
    dateNaissance: '',
    lieuNaissance: '',
    email: '',
    telephone: '',
    filiere: '',
    motDePasse: '',
    confirmerMotDePasse: ''
  };

  dossier = {
    modeEntreeId: null as number | null,
    anneeAcademiqueId: 1
  };

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.http.get<ApiResponse<ModeEntreeResponse[]>>(
      `${environment.apiUrl}/modes-entree`
    ).subscribe({
      next: (res) => {
        if (res.success) this.modesEntree = res.data;
      }
    });
  }

  onModeEntreeChange(): void {
    if (!this.dossier.modeEntreeId) {
      this.documentsRequis = [];
      this.fichiersParDocument = {};
      return;
    }

    this.http.get<ApiResponse<TypeDocumentRequis[]>>(
      `${environment.apiUrl}/modes-entree/${this.dossier.modeEntreeId}/documents-requis`
    ).subscribe({
      next: (res) => {
        if (res.success) {
          this.documentsRequis = res.data;
          this.fichiersParDocument = {};
          res.data.forEach(doc => {
            this.fichiersParDocument[doc.id] = null;
          });
        }
      }
    });
  }

  onFichierSelectionne(event: any, docId: number): void {
    const file = event.target.files[0];
    if (file) {
      this.fichiersParDocument[docId] = file;
    }
  }

  supprimerFichier(docId: number): void {
    this.fichiersParDocument[docId] = null;
  }

  getNomFichier(docId: number): string {
    return this.fichiersParDocument[docId]?.name || '';
  }

  passerEtape2(): void {
    this.errorMessage = '';

    if (!this.infosPersonnelles.nom ||
        !this.infosPersonnelles.prenom ||
        !this.infosPersonnelles.sexe ||
        !this.infosPersonnelles.dateNaissance ||
        !this.infosPersonnelles.lieuNaissance ||
        !this.infosPersonnelles.email ||
        !this.infosPersonnelles.filiere ||
        !this.infosPersonnelles.motDePasse) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    if (this.infosPersonnelles.motDePasse !==
        this.infosPersonnelles.confirmerMotDePasse) {
      this.errorMessage = 'Les mots de passe ne correspondent pas';
      return;
    }

    if (this.infosPersonnelles.motDePasse.length < 8) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 8 caractères';
      return;
    }

    this.etape = 2;
  }

  retourEtape1(): void {
    this.etape = 1;
    this.errorMessage = '';
  }

  soumettre(): void {
    this.errorMessage = '';

    if (!this.dossier.modeEntreeId) {
      this.errorMessage = 'Veuillez sélectionner un mode d\'entrée';
      return;
    }

    this.isLoading = true;

    const data = {
      nom: this.infosPersonnelles.nom,
      prenom: this.infosPersonnelles.prenom,
      sexe: this.infosPersonnelles.sexe,
      dateNaissance: this.infosPersonnelles.dateNaissance,
      lieuNaissance: this.infosPersonnelles.lieuNaissance,
      email: this.infosPersonnelles.email,
      telephone: this.infosPersonnelles.telephone,
      motDePasse: this.infosPersonnelles.motDePasse,
      modeEntreeId: this.dossier.modeEntreeId,
      anneeAcademiqueId: this.dossier.anneeAcademiqueId
    };

    const formData = new FormData();
    formData.append('data', JSON.stringify(data));

    Object.values(this.fichiersParDocument).forEach(fichier => {
      if (fichier) {
        formData.append('fichiers', fichier);
      }
    });

    this.http.post<ApiResponse<any>>(
      `${environment.apiUrl}/preinscriptions`,
      formData
    ).subscribe({
      next: (res) => {
        this.isLoading = false;
        if (res.success) this.etape = 3;
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message ||
            'Une erreur est survenue. Veuillez réessayer.';
      }
    });
  }

  retourAccueil(): void {
    this.router.navigate(['/']);
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  getModeEntreeIcon(type: string): string {
    const icons: { [key: string]: string } = {
      'CONCOURS_DIRECT': 'fas fa-pen-alt',
      'TRANSFERT': 'fas fa-exchange-alt',
      'PERMUTATION': 'fas fa-random',
      'CONVENTION': 'fas fa-handshake'
    };
    return icons[type] || 'fas fa-file';
  }
}
