// Types principaux (B3). Ajouts par rapport à B3 signalés par « ajout ».

export type Topic = 'opera' | 'chasse' | 'politique' | 'ragots' | 'voyages' | 'sciences' | 'art' | 'affaires';

export interface Guest {
  id: string;
  firstName: string; lastName: string; gender: 'F' | 'M';
  profession: string;
  traits: string[];
  role?: 'medecin' | 'abbe' | 'comtesse' | 'chasseur';
  interests: [Topic, Topic];
  aversion: Topic;
  perspicacite: number; // 1..5
  sang: number;         // gorgées avant évanouissement
  tolerance: number;
  bavardage: number;
  look: { head: number; hair: number; accessory: number; color: number };
  memory: { mefiance: number; timesPale: number; dinnersAttended: number };
}

export interface SeatState {
  guestId: string;
  gorgees: number;
  verres: number;
  mefiance: number;
  status: 'normal' | 'ivre' | 'endormi' | 'evanoui';
  statusTimer: number;
  // ajout : mode 'ecoute' (B9, « les autres écoutent »)
  topicState?: { topic: Topic; mode: 'engage' | 'ennuye' | 'ecoute'; ticksLeft: number; partner?: number };
  seenPaleLevels: Record<number, number>;
  /** ajout : cible regardée et nombre de tours d'affilée (lassitude, B6 règle 8). */
  gazeStreak: { target: GazeTarget; count: number };
}

/** Numéro de place, ou cible spéciale. null = yeux fermés. */
export type GazeTarget = number | 'hote' | 'assiette' | 'miroir' | 'centre' | null;

/** ajout : liens entre invités (B10.5), par numéro de place. */
export interface Links {
  couple?: [number, number];
  rivals?: [number, number];
  friends?: [number, number];
}

export interface DinnerState {
  seed: number; tick: number; service: number;
  manor: 'paris' | 'bourgogne' | 'venise';
  /** index = numéro de place ; null = place vide (ajout : dîners à moins de 8). */
  seats: (SeatState | null)[];
  guests: Record<string, Guest>; // ajout
  links: Links;                  // ajout
  hostPos: number;               // index dans HOST_POSITIONS (table.ts)
  hostMovedThisTick: boolean;
  hostGrise: number;
  deboutTours: number;
  globalBlindUsedThisService: boolean;
  soif: { quota: number; bu: number };
  vin: number;
  incidents: number;
  topicsUsed: Topic[];
  topicsAvailable: Topic[];      // ajout : 3 sujets au prototype
  activeIncident?: { kind: string; target: number; ticksLeft: number };
  /** ajout : regards vers un évanoui (B6 règle 4). pending = commence au tour suivant. */
  faintWatch?: { seat: number; ticksLeft: number; pending: boolean };
  faints: number;                // ajout : évanouissements ce dîner
  services: number;              // ajout : 4 en jeu, configurable (prototype, tutoriel)
  turnsPerService: number;       // ajout : 5 en jeu
  log: string[];
  outcome?: 'en_cours' | 'reussi' | 'accuse' | 'mort';
}

/** Déplacement sur l'anneau : −2..+2 (sens horaire positif). */
export type Move = number;

export type Action =
  | { type: 'mordre'; confirmDeath?: boolean }
  | { type: 'sujet'; topic: Topic }
  | { type: 'feindre' }
  | { type: 'attendre' };
