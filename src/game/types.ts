// Ported from common/src/tower.rs, common/src/unit.rs, common/src/ticks.rs, common/src/force.rs

export const TICKS_PER_SECOND = 4;
export const TICK_MS = 1000 / TICKS_PER_SECOND;
export const TOWER_CONVERSION = 5;
export const MAX_ROAD_LENGTH = 5;
export const MAX_ROAD_LENGTH_SQUARED = (MAX_ROAD_LENGTH + 1) ** 2 - 1;
export const MAX_PATH_ROADS = 16;
export const EMP_SECONDS = 60;
export const INFINITE_DAMAGE = 31;

// Playable grid size: 108x108 = 11,664 towers (6.02x larger than legacy 44x44 map).
// 540x540 world units provides vast space for dispersed nations and long campaigns.
export const GRID_SIZE = 108;
export const LEGACY_GRID_SIZE = 44;

export type Field = 'Surface' | 'Air';
export type Speed = 'Immobile' | 'Slow' | 'Normal' | 'Fast';
export type RangeKind = 'Short' | 'Medium' | 'Long';

export const RANGE_DISTANCE: Record<RangeKind, number> = {
  Short: 5 * MAX_ROAD_LENGTH,
  Medium: 8 * MAX_ROAD_LENGTH,
  Long: 11 * MAX_ROAD_LENGTH,
};

export type UnitType =
  | 'Shield'
  | 'Fighter'
  | 'Chopper'
  | 'Bomber'
  | 'Tank'
  | 'Soldier'
  | 'Shell'
  | 'Emp'
  | 'Nuke'
  | 'Ruler';

export const ALL_UNITS: UnitType[] = [
  'Shield',
  'Fighter',
  'Chopper',
  'Bomber',
  'Tank',
  'Soldier',
  'Shell',
  'Emp',
  'Nuke',
  'Ruler',
];

export const MANY_UNITS: UnitType[] = [
  'Fighter',
  'Chopper',
  'Bomber',
  'Tank',
  'Soldier',
];

export const SINGLE_UNITS: UnitType[] = ['Shell', 'Emp', 'Nuke', 'Ruler'];

export type TowerType =
  | 'Airfield'
  | 'Armory'
  | 'Artillery'
  | 'Barracks'
  | 'Bunker'
  | 'Centrifuge'
  | 'City'
  | 'Cliff'
  | 'Ews'
  | 'Factory'
  | 'Generator'
  | 'Headquarters'
  | 'Helipad'
  | 'Launcher'
  | 'Mine'
  | 'Projector'
  | 'Quarry'
  | 'Radar'
  | 'Rampart'
  | 'Reactor'
  | 'Refinery'
  | 'Rocket'
  | 'Runway'
  | 'Satellite'
  | 'Silo'
  | 'Town'
  | 'Village';

export const ALL_TOWER_TYPES: TowerType[] = [
  'Airfield',
  'Armory',
  'Artillery',
  'Barracks',
  'Bunker',
  'Centrifuge',
  'City',
  'Cliff',
  'Ews',
  'Factory',
  'Generator',
  'Headquarters',
  'Helipad',
  'Launcher',
  'Mine',
  'Projector',
  'Quarry',
  'Radar',
  'Rampart',
  'Reactor',
  'Refinery',
  'Rocket',
  'Runway',
  'Satellite',
  'Silo',
  'Town',
  'Village',
];

export const BASE_TOWER_TYPES: TowerType[] = [
  'Barracks',
  'Cliff',
  'Factory',
  'Generator',
  'Mine',
  'Radar',
  'Runway',
  'Village',
];

export const SPAWNABLE_TOWER_TYPES: TowerType[] = [
  'Barracks',
  'Runway',
  'Armory',
  'Airfield',
  'Helipad',
];

export const UNIT_LABELS: Record<UnitType, string> = {
  Shield: '방패',
  Fighter: '전투기',
  Chopper: '헬기',
  Bomber: '폭격기',
  Tank: '탱크',
  Soldier: '보병',
  Shell: '포탄',
  Emp: 'EMP',
  Nuke: '핵미사일',
  Ruler: '왕(수도)',
};

export const TOWER_LABELS: Record<TowerType, string> = {
  Airfield: '비행장',
  Armory: '무기고',
  Artillery: '포대',
  Barracks: '병영',
  Bunker: '벙커',
  Centrifuge: '원심분리기',
  City: '대도시',
  Cliff: '절벽',
  Ews: '조기경보',
  Factory: '공장',
  Generator: '발전소',
  Headquarters: '사령부',
  Helipad: '헬기장',
  Launcher: 'EMP 발사대',
  Mine: '광산',
  Projector: '방패 투사기',
  Quarry: '채석장',
  Radar: '레이더',
  Rampart: '성채',
  Reactor: '원자로',
  Refinery: '정유소',
  Rocket: '로켓 기지',
  Runway: '활주로',
  Satellite: '위성 기지',
  Silo: '핵 사일로',
  Town: '도시',
  Village: '마을',
};

export const TOWER_DESCRIPTIONS: Record<TowerType, string> = {
  Airfield: '지상군과 거점에 강력한 피해를 주는 폭격기를 생산합니다.',
  Armory: '높은 지상 화력과 장갑을 갖춘 탱크를 생산합니다.',
  Artillery: '도로를 넘어 원거리 거점을 타격하는 포탄을 생산합니다.',
  Barracks: '빠른 영토 확장을 위해 보병을 신속히 생산합니다.',
  Bunker: '방패 40까지 수용하며 원거리 피해를 67% 줄여주는 요새입니다.',
  Centrifuge: '원자로, 방패 투사기, 핵 사일로 건설에 필요한 산업 시설입니다.',
  City: '초당 5점을 생성하는 핵심 대도시입니다.',
  Cliff: '높은 방패 수용량(30)을 가진 고지대 거점입니다.',
  Ews: '넓은 시야(반경 20)를 확보하는 조기경보 시설입니다.',
  Factory: '초당 2점을 생성하는 산업 거점입니다.',
  Generator: '도시, 정유소, 조기경보, 원자로 건설에 필요한 발전소입니다.',
  Headquarters: '방패 40을 수용하고 원거리 피해를 33% 줄여주는 지휘부입니다.',
  Helipad: '보병과 탱크를 빠르게 수송하는 헬기를 생산합니다.',
  Launcher: '적 거점을 60초간 마비시키는 EMP 미사일을 생산합니다.',
  Mine: '초당 2점을 생성하는 자원 광산입니다.',
  Projector: '방패를 빠르게 생산하고 보급선을 따라 전송합니다.',
  Quarry: '초당 2점을 생성하며 핵 사일로로 업그레이드할 수 있습니다.',
  Radar: '주변 영토(반경 16)를 밝히는 레이더 기지입니다.',
  Rampart: '방패 45까지 수용하고 빠르게 재생하는 방어 성채입니다.',
  Reactor: '대도시와 방패 투사기 건설에 필요한 핵심 원자로입니다.',
  Refinery: '초당 3점을 생성하는 정유 시설입니다.',
  Rocket: 'EMP 발사대와 위성 기지 건설에 필요한 전략 시설입니다.',
  Runway: '공중전에 특화된 빠른 전투기를 생산합니다.',
  Satellite: '최대 시야(반경 30)를 제공하는 위성 기지입니다.',
  Silo: '적 거점을 초토화할 수 있는 핵미사일을 생산합니다.',
  Town: '초당 2점을 생성하는 도시 거점입니다.',
  Village: '도시와 사령부로 업그레이드할 수 있는 기본 마을입니다.',
};

export const UNIT_DESCRIPTIONS: Record<UnitType, string> = {
  Shield: '거점을 방어하는 방패입니다. 방패 투사기에서만 이동시킬 수 있습니다.',
  Fighter: '빠른 공중 유닛입니다. 공중에 3, 지상에 1 피해를 줍니다.',
  Chopper: '빠른 수송 헬기입니다. 보병과 탱크를 도로 위로 신속히 이동시킵니다.',
  Bomber: '강력한 폭격기입니다. 지상에 5, 공중에 1 피해를 줍니다.',
  Tank: '느리지만 튼튼한 지상 유닛입니다. 모든 대상에 3 피해를 줍니다.',
  Soldier: '확장과 방어에 쓰이는 기본 보병입니다. 피해 1을 줍니다.',
  Shell: '단거리 포탄입니다. 지상 대상에 3 피해를 줍니다.',
  Emp: '중거리 미사일입니다. 대상 거점을 60초 동안 마비시킵니다.',
  Nuke: '단거리 핵미사일입니다. 벙커·사령부 외의 거점을 즉시 파괴합니다.',
  Ruler: '나의 왕(수도)입니다. 안전한 벙커나 사령부에서 보호하세요. 패배 시 게임이 종료됩니다.',
};

export interface UnitStats {
  speed: Speed;
  weight: number;
  range?: RangeKind;
  maxOverflow: number;
}

export const UNIT_STATS: Record<UnitType, UnitStats> = {
  Shield: { speed: 'Immobile', weight: 0, maxOverflow: 15 },
  Fighter: { speed: 'Fast', weight: 0, maxOverflow: 4 },
  Chopper: { speed: 'Fast', weight: 0, maxOverflow: 2 },
  Bomber: { speed: 'Fast', weight: 0, maxOverflow: 2 },
  Tank: { speed: 'Slow', weight: 2, maxOverflow: 5 },
  Soldier: { speed: 'Normal', weight: 1, maxOverflow: 10 },
  Shell: { speed: 'Fast', weight: 0, range: 'Short', maxOverflow: 0 },
  Emp: { speed: 'Normal', weight: 0, range: 'Medium', maxOverflow: 0 },
  Nuke: { speed: 'Slow', weight: 0, range: 'Short', maxOverflow: 0 },
  Ruler: { speed: 'Normal', weight: 0, maxOverflow: 0 },
};

export interface TowerSpec {
  scoreWeight: number;
  sensorRadius: number;
  spawnable?: boolean;
  downgrade?: TowerType;
  upgradeCostShield: number;
  prerequisites: Partial<Record<TowerType, number>>;
  capacity: Partial<Record<UnitType, number>>;
  generateSecs: Partial<Record<UnitType, number>>;
}

export const TOWER_SPECS: Record<TowerType, TowerSpec> = {
  Airfield: {
    scoreWeight: 1,
    sensorRadius: 12,
    spawnable: true,
    downgrade: 'Runway',
    upgradeCostShield: 20,
    prerequisites: { Factory: 2, Radar: 1 },
    capacity: { Fighter: 4, Bomber: 4, Soldier: 4, Tank: 3, Shield: 10, Ruler: 1 },
    generateSecs: { Bomber: 30, Shield: 5 },
  },
  Armory: {
    scoreWeight: 1,
    sensorRadius: 12,
    spawnable: true,
    downgrade: 'Barracks',
    upgradeCostShield: 25,
    prerequisites: { Factory: 1, Mine: 1 },
    capacity: { Soldier: 4, Tank: 5, Shield: 15, Ruler: 1 },
    generateSecs: { Tank: 15, Shield: 5 },
  },
  Artillery: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Bunker',
    upgradeCostShield: 40,
    prerequisites: { Refinery: 2, Radar: 3 },
    capacity: { Shell: 3, Shield: 20, Ruler: 1 },
    generateSecs: { Shell: 15, Shield: 5 },
  },
  Barracks: {
    scoreWeight: 1,
    sensorRadius: 12,
    spawnable: true,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 12, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Soldier: 6, Shield: 5 },
  },
  Bunker: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Mine',
    upgradeCostShield: 30,
    prerequisites: { Headquarters: 1, Ews: 1 },
    capacity: { Soldier: 6, Shield: 40, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Centrifuge: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Factory',
    upgradeCostShield: 30,
    prerequisites: { Mine: 3 },
    capacity: { Soldier: 4, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  City: {
    scoreWeight: 5,
    sensorRadius: 12,
    downgrade: 'Town',
    upgradeCostShield: 30,
    prerequisites: { Quarry: 2, Reactor: 1, Town: 3 },
    capacity: { Fighter: 2, Soldier: 6, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Cliff: {
    scoreWeight: 1,
    sensorRadius: 12,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 4, Tank: 2, Shield: 30, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Ews: {
    scoreWeight: 1,
    sensorRadius: 20,
    downgrade: 'Radar',
    upgradeCostShield: 30,
    prerequisites: { Generator: 2 },
    capacity: { Soldier: 4, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Factory: {
    scoreWeight: 2,
    sensorRadius: 12,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 4, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Generator: {
    scoreWeight: 1,
    sensorRadius: 12,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 4, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Headquarters: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Village',
    upgradeCostShield: 20,
    prerequisites: { Radar: 1 },
    capacity: { Soldier: 8, Tank: 2, Shield: 40, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Helipad: {
    scoreWeight: 1,
    sensorRadius: 12,
    spawnable: true,
    downgrade: 'Airfield',
    upgradeCostShield: 20,
    prerequisites: { Armory: 2, Factory: 3 },
    capacity: { Chopper: 3, Soldier: 4, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Chopper: 30, Shield: 5 },
  },
  Launcher: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Rocket',
    upgradeCostShield: 30,
    prerequisites: { Airfield: 2 },
    capacity: { Emp: 1, Shield: 15, Ruler: 1 },
    generateSecs: { Emp: 80, Shield: 5 },
  },
  Mine: {
    scoreWeight: 2,
    sensorRadius: 12,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 4, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Projector: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Centrifuge',
    upgradeCostShield: 20,
    prerequisites: { Rampart: 2, Reactor: 2 },
    capacity: { Soldier: 4, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 3 },
  },
  Quarry: {
    scoreWeight: 2,
    sensorRadius: 12,
    downgrade: 'Cliff',
    upgradeCostShield: 20,
    prerequisites: { Village: 1 },
    capacity: { Soldier: 6, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Radar: {
    scoreWeight: 1,
    sensorRadius: 16,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 4, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Rampart: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Cliff',
    upgradeCostShield: 20,
    prerequisites: { Barracks: 2 },
    capacity: { Soldier: 8, Shield: 45, Ruler: 1 },
    generateSecs: { Shield: 3 },
  },
  Reactor: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Generator',
    upgradeCostShield: 40,
    prerequisites: { Centrifuge: 1 },
    capacity: { Soldier: 4, Tank: 2, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Refinery: {
    scoreWeight: 3,
    sensorRadius: 12,
    downgrade: 'Factory',
    upgradeCostShield: 20,
    prerequisites: { Generator: 3, Cliff: 1 },
    capacity: { Soldier: 4, Tank: 2, Shield: 5, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Rocket: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Radar',
    upgradeCostShield: 20,
    prerequisites: { Refinery: 1 },
    capacity: { Soldier: 4, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Runway: {
    scoreWeight: 1,
    sensorRadius: 12,
    spawnable: true,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Fighter: 4, Soldier: 4, Tank: 2, Shield: 5, Ruler: 1 },
    generateSecs: { Fighter: 30, Shield: 5 },
  },
  Satellite: {
    scoreWeight: 1,
    sensorRadius: 30,
    downgrade: 'Ews',
    upgradeCostShield: 40,
    prerequisites: { Rocket: 2, Generator: 5 },
    capacity: { Soldier: 4, Tank: 2, Shield: 15, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Silo: {
    scoreWeight: 1,
    sensorRadius: 12,
    downgrade: 'Quarry',
    upgradeCostShield: 40,
    prerequisites: { Centrifuge: 2 },
    capacity: { Nuke: 1, Soldier: 4, Tank: 1, Shield: 20, Ruler: 1 },
    generateSecs: { Nuke: 120, Shield: 5 },
  },
  Town: {
    scoreWeight: 2,
    sensorRadius: 12,
    downgrade: 'Village',
    upgradeCostShield: 20,
    prerequisites: { Generator: 1, Village: 3 },
    capacity: { Fighter: 1, Soldier: 4, Tank: 1, Shield: 10, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
  Village: {
    scoreWeight: 1,
    sensorRadius: 12,
    upgradeCostShield: 10,
    prerequisites: {},
    capacity: { Soldier: 4, Shield: 5, Ruler: 1 },
    generateSecs: { Shield: 5 },
  },
};

// One Shield unit represents 5 upgrade-resource points.
// Shield remains a single combat unit; only upgrade pricing uses this conversion.
export const SHIELD_POINTS_PER_UNIT = 5;

export function upgradeShieldUnitsRequired(points: number): number {
  return Math.max(0, Math.ceil(points / SHIELD_POINTS_PER_UNIT));
}

export function towerUpgrades(towerType: TowerType): TowerType[] {
  return ALL_TOWER_TYPES.filter((t) => TOWER_SPECS[t].downgrade === towerType);
}

export function towerLevel(towerType: TowerType): number {
  const spec = TOWER_SPECS[towerType];
  let maxPrev = -1;
  if (spec.downgrade) {
    maxPrev = Math.max(maxPrev, towerLevel(spec.downgrade));
  }
  for (const prereq of Object.keys(spec.prerequisites) as TowerType[]) {
    maxPrev = Math.max(maxPrev, towerLevel(prereq));
  }
  return maxPrev + 1;
}

export function hasPrerequisites(
  target: TowerType,
  towerCounts: Partial<Record<TowerType, number>>
): boolean {
  const prereqs = TOWER_SPECS[target].prerequisites;
  for (const [t, req] of Object.entries(prereqs) as [TowerType, number][]) {
    if ((towerCounts[t] ?? 0) < req) return false;
  }
  return true;
}

export function getTowerRangedDistance(towerType: TowerType): number | null {
  const gen = TOWER_SPECS[towerType].generateSecs;
  for (const u of Object.keys(gen) as UnitType[]) {
    const r = UNIT_STATS[u].range;
    if (r) return RANGE_DISTANCE[r];
  }
  return null;
}

export function getTowerRangedDamage(towerType: TowerType, damage: number): number {
  if (towerType === 'Bunker') return Math.floor(damage / 3);
  if (towerType === 'Headquarters') return Math.floor((damage * 2) / 3);
  return damage;
}

export function unitDamage(unit: UnitType, field: Field, enemyField: Field): number {
  if (unit === 'Tank') return 3;
  if (unit === 'Fighter' && field === 'Air') return 3;
  if (unit === 'Bomber' && field === 'Air' && enemyField === 'Surface') return 5;
  if (unit === 'Chopper' && field === 'Air') return 3;
  if (unit === 'Nuke') return INFINITE_DAMAGE;
  if (unit === 'Shell') return 3;
  return 1;
}

export function unitField(unit: UnitType, overflow: boolean, inForce: boolean, anyAir: boolean): Field {
  if (unit === 'Shield') return anyAir ? 'Air' : 'Surface';
  if (
    (unit === 'Bomber' ||
      unit === 'Chopper' ||
      unit === 'Fighter' ||
      unit === 'Shell' ||
      unit === 'Emp' ||
      unit === 'Nuke') &&
    (overflow || inForce)
  ) {
    return 'Air';
  }
  return 'Surface';
}

export function unitSpeed(unit: UnitType, towerType: TowerType | null): Speed {
  if (unit === 'Shield') {
    return towerType === null || towerType === 'Projector' ? 'Fast' : 'Immobile';
  }
  return UNIT_STATS[unit].speed;
}

export function isUnitMobile(unit: UnitType, towerType: TowerType | null): boolean {
  return unitSpeed(unit, towerType) !== 'Immobile';
}

export function speedToProgressPerTick(speed: Speed): number {
  if (speed === 'Slow') return 1;
  if (speed === 'Normal') return 2;
  if (speed === 'Fast') return 3;
  return 0;
}

export function unitGeneratesMobile(towerType: TowerType): boolean {
  const gen = TOWER_SPECS[towerType].generateSecs;
  for (const u of Object.keys(gen) as UnitType[]) {
    if (isUnitMobile(u, towerType)) return true;
  }
  return false;
}

export type UnitsMap = Partial<Record<UnitType, number>>;

export function totalUnits(units: UnitsMap): number {
  let n = 0;
  for (const u of ALL_UNITS) n += units[u] ?? 0;
  return n;
}

export function forceSpeed(units: UnitsMap): Speed {
  const choppers = units.Chopper ?? 0;
  if (choppers > 0) {
    let weight = 0;
    let slowWeight = 0;
    for (const u of ALL_UNITS) {
      const c = units[u] ?? 0;
      if (c === 0) continue;
      const w = UNIT_STATS[u].weight * c;
      weight += w;
      if (unitSpeed(u, null) === 'Slow' || unitSpeed(u, null) === 'Immobile') {
        slowWeight += w;
      }
    }
    const maxWeight = choppers * 4;
    if (weight <= maxWeight) return 'Fast';
    if (slowWeight <= maxWeight) return 'Normal';
    return 'Slow';
  }
  let slowest: Speed = 'Fast';
  const order: Record<Speed, number> = { Immobile: 0, Slow: 1, Normal: 2, Fast: 3 };
  for (const u of ALL_UNITS) {
    if ((units[u] ?? 0) > 0) {
      const s = unitSpeed(u, null);
      if (order[s] < order[slowest]) slowest = s;
    }
  }
  return slowest;
}

// Deterministic tower world position matching common/src/tower/id.rs
function hash2(x: number, y: number): number {
  let h = (x * 374761393 + y * 668265263) ^ 0x5bd1e995;
  h = Math.imul(h ^ (h >>> 15), 0x85ebca6b);
  h = Math.imul(h ^ (h >>> 13), 0xc2b2ae35);
  return (h ^ (h >>> 16)) >>> 0;
}

export function towerIdFromXY(x: number, y: number, gridSize = GRID_SIZE): number {
  return y * gridSize + x;
}

export function towerXYFromId(id: number, gridSize = GRID_SIZE): [number, number] {
  return [id % gridSize, Math.floor(id / gridSize)];
}

export function towerWorldPos(id: number, gridSize = GRID_SIZE): [number, number] {
  const [x, y] = towerXYFromId(id, gridSize);
  const h = hash2(x, y);
  const ox = 1 + (h & 0xff) % 3;
  const oy = 1 + ((h >>> 8) & 0xff) % 3;
  return [x * TOWER_CONVERSION + ox + 0.5, y * TOWER_CONVERSION + oy + 0.5];
}

export function towerBaseType(id: number, gridSize = GRID_SIZE): TowerType {
  const [x, y] = towerXYFromId(id, gridSize);
  const h = hash2(x + 17, y + 31);
  return BASE_TOWER_TYPES[h % BASE_TOWER_TYPES.length];
}

export function towerDefaultUnits(id: number): UnitsMap {
  const h = (id * 2654435761) >>> 0;
  if (h % 3 === 0) return { Soldier: 1 };
  if (h % 5 === 0) return { Shield: 1 };
  return {};
}

export function towerDistance(idA: number, idB: number): number {
  const [ax, ay] = towerWorldPos(idA);
  const [bx, by] = towerWorldPos(idB);
  return Math.hypot(ax - bx, ay - by);
}

export function progressRequired(idA: number, idB: number): number {
  const dist = towerDistance(idA, idB);
  return Math.max(1, Math.min(255, Math.round((dist * 180) / MAX_ROAD_LENGTH / 2)));
}

export type MapRegion = 'NW' | 'NE' | 'SW' | 'SE' | 'CENTER';

export const MAP_REGION_LABELS: Record<MapRegion, string> = {
  NW: '북서부 권역',
  NE: '북동부 권역',
  SW: '남서부 권역',
  SE: '남동부 권역',
  CENTER: '중앙 대륙',
};

export function getTowerRegion(id: number): MapRegion {
  const [x, y] = towerXYFromId(id);
  const half = GRID_SIZE / 2;
  const margin = GRID_SIZE * 0.16;
  if (Math.abs(x - half) <= margin && Math.abs(y - half) <= margin) return 'CENTER';
  if (x < half && y < half) return 'NW';
  if (x >= half && y < half) return 'NE';
  if (x < half && y >= half) return 'SW';
  return 'SE';
}

export function getRegionBounds(region: MapRegion): { x1: number; y1: number; x2: number; y2: number } {
  const half = (GRID_SIZE * TOWER_CONVERSION) / 2;
  const total = GRID_SIZE * TOWER_CONVERSION;
  const margin = GRID_SIZE * 0.16 * TOWER_CONVERSION;
  switch (region) {
    case 'CENTER':
      return { x1: half - margin, y1: half - margin, x2: half + margin, y2: half + margin };
    case 'NW':
      return { x1: 0, y1: 0, x2: half, y2: half };
    case 'NE':
      return { x1: half, y1: 0, x2: total, y2: half };
    case 'SW':
      return { x1: 0, y1: half, x2: half, y2: total };
    case 'SE':
      return { x1: half, y1: half, x2: total, y2: total };
  }
}

export function formatTowerCoord(id: number): string {
  const [x, y] = towerXYFromId(id);
  return `(${x}, ${y})`;
}

export function getTowerNeighbors(id: number): number[] {
  const [x, y] = towerXYFromId(id);
  const [wx, wy] = towerWorldPos(id);
  const out: number[] = [];
  for (let dy = -2; dy <= 2; dy++) {
    for (let dx = -2; dx <= 2; dx++) {
      if (dx === 0 && dy === 0) continue;
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= GRID_SIZE || ny >= GRID_SIZE) continue;
      const nid = towerIdFromXY(nx, ny);
      const [nwx, nwy] = towerWorldPos(nid);
      const d2 = (nwx - wx) ** 2 + (nwy - wy) ** 2;
      if (d2 <= MAX_ROAD_LENGTH_SQUARED + 0.25) {
        out.push(nid);
      }
    }
  }
  return out;
}

// Color palette matching client/src/color.rs
export type TeamColor = 'Blue' | 'Gray' | 'Purple' | 'Red';

export const TEAM_HEX: Record<TeamColor, string> = {
  Blue: '#74b9ff',
  Gray: '#666666',
  Purple: '#8644fc',
  Red: '#c0392b',
};

export const TEAM_RGB: Record<TeamColor, [number, number, number]> = {
  Blue: [0x74, 0xb9, 0xff],
  Gray: [0x66, 0x66, 0x66],
  Purple: [0x86, 0x44, 0xfc],
  Red: [0xc0, 0x39, 0x2b],
};

export function adjustColor(hex: string, amount: number): string {
  const v = parseInt(hex.slice(1), 16);
  const r = Math.max(0, Math.min(255, Math.round((((v >> 16) & 255) / 255 + amount) * (1 + amount) * 255)));
  const g = Math.max(0, Math.min(255, Math.round((((v >> 8) & 255) / 255 + amount) * (1 + amount) * 255)));
  const b = Math.max(0, Math.min(255, Math.round(((v & 255) / 255 + amount) * (1 + amount) * 255)));
  return `rgb(${r},${g},${b})`;
}

export interface TowerSnapshot {
  id: number;
  type: TowerType;
  ownerId: number | null;
  units: UnitsMap;
  supply: number[] | null;
  empTicks: number;
  genProgress: number; // 0..1 for primary mobile/shield unit
}

export interface ForceSnapshot {
  id: number;
  ownerId: number | null;
  from: number;
  to: number;
  progress: number;
  required: number;
  path: number[];
  units: UnitsMap;
  speed: Speed;
}

export type NationStatus = 'active' | 'exiled' | 'fallen' | 'merged';

export interface ActiveWorldRules {
  warBannedUntil: number | null;
  productionMultiplier: number; // e.g. 0.75, 1.0, 1.25, 1.5
  productionEndsAt: number | null;
  protectedRegions: { region: MapRegion; endsAt: number }[];
  passageRule: 'normal' | 'open' | 'closed';
  passageEndsAt: number | null;
  sanctionedAccountIds: { accountId: number; endsAt: number }[];
  worldGoal: { title: string; targetScore: number; currentScore?: number; startedAt: number; endsAt: number; completed?: boolean } | null;
}

export interface PlayerSnapshot {
  id: number;
  alias: string;
  nationName?: string;
  flagColor?: string;
  nationStatus?: NationStatus;
  exiledAt?: number | null;
  exileOriginTowerId?: number | null;
  tempCapitalTowerId?: number | null;
  exileGraceEndsAt?: number | null;
  score: number;
  towerCount: number;
  alive: boolean;
  isBot: boolean;
  online?: boolean;
  allianceId?: number | null;
  allianceTag?: string | null;
  allianceName?: string | null;
  allies: number[];
  outgoingAllies: number[];
}

export interface ChatMessage {
  id: number;
  alias: string;
  text: string;
  ownerId: number;
  system?: boolean;
}

export type GameEventKind =
  | 'nuke'
  | 'shell'
  | 'emp'
  | 'capture'
  | 'upgrade'
  | 'ruler_killed'
  | 'alliance'
  | 'war'
  | 'exile'
  | 'exile_restored'
  | 'merger'
  | 'congress';

export interface GameEvent {
  id: number;
  kind: GameEventKind;
  x: number;
  y: number;
  playerId?: number | null;
  text?: string;
}

export interface DeathReason {
  killerAlias: string | null;
  unit: UnitType;
}

export interface GameSnapshot {
  tick: number;
  gridSize: number;
  sparseTowers?: boolean;
  meId: number;
  alive: boolean;
  nationStatus?: NationStatus;
  deathReason: DeathReason | null;
  kingTowerId: number | null;
  exileOriginTowerId?: number | null;
  tempCapitalTowerId?: number | null;
  exileGraceEndsAt?: number | null;
  towerCounts: Partial<Record<TowerType, number>>;
  players: PlayerSnapshot[];
  towers: TowerSnapshot[];
  forces: ForceSnapshot[];
  chat: ChatMessage[];
  events: GameEvent[];
  playerCount: number;
  protectedRegions?: MapRegion[];
  warBanned?: boolean;
  productionMultiplier?: number;
}

export type ClientCommand =
  | { type: 'spawn'; alias: string }
  | { type: 'move'; path: number[]; moveKing?: boolean }
  | { type: 'supply'; from: number; path: number[] | null }
  | { type: 'clear_all_supplies' }
  | { type: 'upgrade'; towerId: number; towerType: TowerType }
  | { type: 'alliance'; targetId: number; breakAlliance: boolean }
  | { type: 'chat'; text: string }
  | { type: 'set_temp_capital'; towerId: number };
