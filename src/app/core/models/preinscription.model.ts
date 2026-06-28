export interface PreinscriptionRequest {
  modeEntreeId: number;
  anneeAcademiqueId: number;
}

export interface DocumentRequisResponse {
  id: number;
  typeDocument: string;
  cheminFichier: string;
}

export interface PreinscriptionResponse {
  id: number;
  numeroDossier: string | null;
  dateDepot: string;
  statut: StatutDossier;
  motifRejet: string | null;
  modeEntree: string;
  anneeAcademique: string;
  nomEtudiant: string;
  prenomEtudiant: string;
  emailEtudiant: string;
  documents: DocumentRequisResponse[];
}

export interface TraiterDossierRequest {
  decision: StatutDossier;
  motifRejet: string | null;
}

export enum StatutDossier {
  EN_ATTENTE = 'EN_ATTENTE',
  VALIDE = 'VALIDE',
  PRESELECTIONNE = 'PRESELECTIONNE',
  REJETE = 'REJETE'
}
