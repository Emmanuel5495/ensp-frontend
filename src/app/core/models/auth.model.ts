export interface LoginRequest {
  email: string;
  motDePasse: string;
}

export interface RegisterRequest {
  nom: string;
  prenom: string;
  sexe: string;
  dateNaissance: string;
  lieuNaissance: string;
  email: string;
  motDePasse: string;
}

export interface AuthResponse {
  token: string;
  email: string;
  role: string;
  nom: string;
  prenom: string;
}
