export interface CreateUtilisateurRequest {
  nom: string;
  prenom: string;
  email: string;
  motDePasse: string;
}

export enum Role {
  ETUDIANT = 'ETUDIANT',
  SERVICE_PEDAGOGIQUE = 'SERVICE_PEDAGOGIQUE',
  ADMIN = 'ADMIN'
}
