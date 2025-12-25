export interface Notification {
  idNotification?: number;
  idUtilisateur: number;
  titre: string;
  message: string;
  type?: string;
  estLue?: boolean;
  creeLe?: string;
}

