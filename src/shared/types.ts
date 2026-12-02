export type RegionId =
  | 'Asia'
  | 'North America'
  | 'South America'
  | 'Europe'
  | 'Africa'
  | 'Oceania';

export type WeaponCategory =
  | 'Assault Rifle'
  | 'SMG'
  | 'Shotgun'
  | 'Sniper Rifle'
  | 'Pistol'
  | 'Machine Gun'
  | 'Melee';

export type GameModeId =
  | 'tdm'
  | 'dm'
  | 'ctf'
  | 'bomb'
  | 'arms_race'
  | 'zombie'
  | 'training'
  | 'bot_match';

export type MapId =
  | 'desert_base'
  | 'urban_city'
  | 'industrial_factory'
  | 'snow_facility'
  | 'tropical_island'
  | 'warehouse'
  | 'training_arena'
  | 'abandoned_town';

export type BotDifficulty = 'Easy' | 'Medium' | 'Hard' | 'Veteran';
export type TeamId = 'alpha' | 'bravo' | 'ffa' | 'zombie';
export type GraphicsQuality = 'Low' | 'Medium' | 'High' | 'Ultra';

export interface WeaponSpec {
  id: string;
  name: string;
  category: WeaponCategory;
  damage: number;
  headshotMult: number;
  fireRateRpm: number;
  reloadTimeMs: number;
  magSize: number;
  reserveAmmo: number;
  recoilPitch: number;
  recoilYaw: number;
  baseSpread: number;
  adsSpread: number;
  range: number;
  pellets: number;
  moveSpeedMult: number;
  adsFov: number;
  automatic: boolean;
  slot: 1 | 2 | 3;
  colorAccent: string;
  description: string;
}

export interface AABB {
  minX: number;
  minY: number;
  minZ: number;
  maxX: number;
  maxY: number;
  maxZ: number;
  materialTag?: 'concrete' | 'sandstone' | 'metal' | 'wood' | 'snow' | 'crate' | 'foliage' | 'brick';
  propType?: 'building' | 'wall' | 'crate' | 'barrel' | 'pillar' | 'vehicle' | 'container' | 'tree' | 'bunker' | 'tank' | 'ramp' | 'platform';
  destructible?: boolean;
}

export interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export interface ModeSpec {
  id: GameModeId;
  name: string;
  shortName: string;
  description: string;
  teamBased: boolean;
  defaultDurationSec: number;
  defaultScoreLimit: number;
  supportsBots: boolean;
  objectiveLabel: string;
}

export interface AccountProfile {
  uid: string;
  leid: string;
  displayName: string;
  email?: string;
  region: RegionId;
  level: number;
  xp: number;
  verified?: boolean;
}

export interface GameSettings {
  graphics: GraphicsQuality;
  sensitivity: number;
  adsSensitivity: number;
  fov: number;
  volumeMaster: number;
  volumeSfx: number;
  volumeMusic: number;
  invertY: boolean;
  showFps: boolean;
  crosshairColor: string;
}

export interface KillFeedEntry {
  id: string;
  killer: string;
  victim: string;
  weaponId: string;
  headshot: boolean;
  timestamp: number;
}

export interface MultiplayerServerInfo {
  id: string;
  name: string;
  region: RegionId;
  mapId: MapId;
  mode: GameModeId;
  playerCount: number;
  maxPlayers: number;
  pingMs?: number;
  locked: boolean;
}

export interface LanRoomInfo {
  serverId: string;
  serverName: string;
  hostNickname: string;
  localIp: string;
  port: number;
  address: string;
  status: 'lobby' | 'in_progress' | 'stopped';
  mapId: MapId;
  mode: GameModeId;
  maxPlayers: number;
  playerCount: number;
  allowBots: boolean;
  botCount: number;
  botDifficulty: BotDifficulty;
}

export interface DeviceIdentity {
  deviceClass: 'LAPTOP' | 'MOBILE' | 'TABLET' | 'OTHER';
  isTouchPrimary: boolean;
  isDesktop: boolean;
}

export interface HardwareCapabilities {
  webglSupported: boolean;
  touchSupported: boolean;
  deviceMemoryGb: number | null;
  cpuCores: number;
  screenWidth: number;
  screenHeight: number;
  pixelRatio: number;
}
