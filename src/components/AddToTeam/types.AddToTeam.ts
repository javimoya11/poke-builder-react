import { Pokemon } from 'pokeapi-js-wrapper';
import type { Nature } from '../../shared/hooks/useNatures';
import type { TeamPokemon } from '../../shared/hooks/useTeams';

export interface IAddToTeam {
  open: boolean;
  onClose: () => void;
  /** The Pokémon to add. Used in create mode (adding a new Pokémon to a team). */
  pokemon?: Pokemon;
  /**
   * A stored team_pokemon row to edit. When present the form runs in edit
   * mode: it loads its Pokémon from `pokemon_id`, pre-fills every field, and
   * updates (rather than inserts) the row on submit. The team selector stays
   * usable; picking a different team moves the row there on save.
   */
  editing?: TeamPokemon;
  /** The team id the edited Pokémon belongs to (edit mode only). */
  teamId?: string;
  /** When true, the team selector is preset to teamId and disabled. */
  lockTeam?: boolean;
}

export const STAT_NAMES = [
  'hp',
  'attack',
  'defense',
  'special-attack',
  'special-defense',
  'speed'
] as const;

export type StatName = (typeof STAT_NAMES)[number];

export const EV_FIELD: Record<StatName, keyof IAddToTeamForm> = {
  hp: 'ev_hp',
  attack: 'ev_atk',
  defense: 'ev_def',
  'special-attack': 'ev_spatk',
  'special-defense': 'ev_spdef',
  speed: 'ev_spd'
};

export const IV_FIELD: Record<StatName, keyof IAddToTeamForm> = {
  hp: 'iv_hp',
  attack: 'iv_atk',
  defense: 'iv_def',
  'special-attack': 'iv_spatk',
  'special-defense': 'iv_spdef',
  speed: 'iv_spd'
};

export const MAX_SINGLE_EV = 252;
export const MAX_TOTAL_EV = 510;
export const MAX_IV = 31;
export const MIN_LEVEL = 1;
export const MAX_LEVEL = 100;
export const DEFAULT_LEVEL = 100;
export const MAX_HAPPINESS = 255;

export const GENDERS = ['male', 'female', 'genderless'] as const;
export type Gender = (typeof GENDERS)[number];

export const TERA_TYPES = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy'
] as const;
export type TeraType = (typeof TERA_TYPES)[number];

export const MOVE_SLOTS = ['move_1', 'move_2', 'move_3', 'move_4'] as const;
export type MoveSlot = (typeof MOVE_SLOTS)[number];

export const NATURE_STAT: Record<string, StatName> = {
  attack: 'attack',
  defense: 'defense',
  'special-attack': 'special-attack',
  'special-defense': 'special-defense',
  speed: 'speed'
};

export const INITIAL_FORM: IAddToTeamForm = {
  teamId: '',
  nickname: '',
  held_item: '',
  ability: '',
  nature: '',
  level: DEFAULT_LEVEL,
  gender: '',
  shiny: false,
  happiness: MAX_HAPPINESS,
  tera_type: '',
  ev_hp: 0,
  ev_atk: 0,
  ev_def: 0,
  ev_spatk: 0,
  ev_spdef: 0,
  ev_spd: 0,
  iv_hp: MAX_IV,
  iv_atk: MAX_IV,
  iv_def: MAX_IV,
  iv_spatk: MAX_IV,
  iv_spdef: MAX_IV,
  iv_spd: MAX_IV,
  move_1: '',
  move_2: '',
  move_3: '',
  move_4: ''
};

export interface IAddToTeamForm {
  teamId: string;
  nickname: string;
  held_item: string;
  ability: string;
  nature: string;
  level: number;
  gender: '' | Gender;
  shiny: boolean;
  happiness: number;
  tera_type: '' | TeraType;
  ev_hp: number;
  ev_atk: number;
  ev_def: number;
  ev_spatk: number;
  ev_spdef: number;
  ev_spd: number;
  iv_hp: number;
  iv_atk: number;
  iv_def: number;
  iv_spatk: number;
  iv_spdef: number;
  iv_spd: number;
  move_1: string;
  move_2: string;
  move_3: string;
  move_4: string;
}

export interface IAddToTeamErrors {
  teamId?: string;
  nickname?: string;
  level?: string;
  happiness?: string;
  ev_hp?: string;
  ev_atk?: string;
  ev_def?: string;
  ev_spatk?: string;
  ev_spdef?: string;
  ev_spd?: string;
  evTotal?: string;
  iv_hp?: string;
  iv_atk?: string;
  iv_def?: string;
  iv_spatk?: string;
  iv_spdef?: string;
  iv_spd?: string;
  moves?: string;
  ability?: string;
  nature?: string;
}

/**
 * Builds a form state from a stored team_pokemon row (edit mode). Nullable
 * columns become empty strings so the controlled inputs stay defined.
 * @param p - The stored row.
 * @param teamId - The team the row belongs to.
 */
export const formFromTeamPokemon = (
  p: TeamPokemon,
  teamId: string
): IAddToTeamForm => ({
  teamId,
  nickname: p.nickname ?? '',
  held_item: p.held_item ?? '',
  ability: p.ability,
  nature: p.nature ?? '',
  level: p.level,
  gender: (p.gender ?? '') as IAddToTeamForm['gender'],
  shiny: p.shiny,
  happiness: p.happiness,
  tera_type: (p.tera_type ?? '') as IAddToTeamForm['tera_type'],
  ev_hp: p.ev_hp,
  ev_atk: p.ev_atk,
  ev_def: p.ev_def,
  ev_spatk: p.ev_spatk,
  ev_spdef: p.ev_spdef,
  ev_spd: p.ev_spd,
  iv_hp: p.iv_hp,
  iv_atk: p.iv_atk,
  iv_def: p.iv_def,
  iv_spatk: p.iv_spatk,
  iv_spdef: p.iv_spdef,
  iv_spd: p.iv_spd,
  move_1: p.move_1 ?? '',
  move_2: p.move_2 ?? '',
  move_3: p.move_3 ?? '',
  move_4: p.move_4 ?? ''
});

/**
 * Base species whose card is a permanent alternate form that Showdown (and
 * this app) represents as the base species holding a specific item: Mega/
 * Primal evolutions (holding their stone/orb) and Zacian/Zamazenta Crowned
 * (holding the Rusted Sword/Shield). Opening one of these cards resolves to
 * the base species with the item preselected — but still changeable, same
 * as any other held item; picking a different item saves the base form.
 *
 * Note: will expand in the future
 */
export const FORCED_FORM_ITEM_MAP: Record<string, string> = {
  'venusaur-mega': 'venusaurite',
  'charizard-mega-x': 'charizardite-x',
  'charizard-mega-y': 'charizardite-y',
  'blastoise-mega': 'blastoisinite',
  'beedrill-mega': 'beedrillite',
  'pidgeot-mega': 'pidgeotite',
  'alakazam-mega': 'alakazite',
  'slowbro-mega': 'slowbronite',
  'gengar-mega': 'gengarite',
  'kangaskhan-mega': 'kangaskhanite',
  'pinsir-mega': 'pinsirite',
  'gyarados-mega': 'gyaradosite',
  'aerodactyl-mega': 'aerodactylite',
  'mewtwo-mega-x': 'mewtwonite-x',
  'mewtwo-mega-y': 'mewtwonite-y',
  'ampharos-mega': 'ampharosite',
  'steelix-mega': 'steelixite',
  'scizor-mega': 'scizorite',
  'heracross-mega': 'heracronite',
  'houndoom-mega': 'houndoominite',
  'tyranitar-mega': 'tyranitarite',
  'sceptile-mega': 'sceptilite',
  'blaziken-mega': 'blazikenite',
  'swampert-mega': 'swampertite',
  'gardevoir-mega': 'gardevoirite',
  'sableye-mega': 'sablenite',
  'mawile-mega': 'mawilite',
  'aggron-mega': 'aggronite',
  'medicham-mega': 'medichamite',
  'manectric-mega': 'manectite',
  'sharpedo-mega': 'sharpedonite',
  'camerupt-mega': 'cameruptite',
  'altaria-mega': 'altarianite',
  'banette-mega': 'banettite',
  'absol-mega': 'absolite',
  'glalie-mega': 'glalitite',
  'salamence-mega': 'salamencite',
  'metagross-mega': 'metagrossite',
  'latias-mega': 'latiasite',
  'latios-mega': 'latiosite',
  'kyogre-primal': 'blue-orb',
  'groudon-primal': 'red-orb',
  'rayquaza-mega': 'dragon-ascent',
  'lopunny-mega': 'lopunnite',
  'garchomp-mega': 'garchompite',
  'lucario-mega': 'lucarionite',
  'abomasnow-mega': 'abomasite',
  'gallade-mega': 'galladite',
  'audino-mega': 'audinite',
  'diancie-mega': 'diancite',
  'zacian-crowned': 'rusted-sword',
  'zamazenta-crowned': 'rusted-shield',
  'golurk-mega': 'golukite',
  'baxcalibur-mega': 'baxcalibrite',
  'heatran-mega': 'heatranite',
  'absol-mega-z': 'absolite-z',
  'golisopod-mega': 'golisopite',
  'glimmora-mega': 'glimmoranite',
  'garchomp-mega-z': 'garchompite-z',
  'darkrai-mega': 'darkranite',
  'chimecho-mega': 'chimechite',
  'crabominable-mega': 'crabominite',
  'lucario-mega-z': 'lucarionite-z',
  'magearna-mega': 'magearnite',
  'meowstic-male-mega': 'meowsticite',
  'meowstic-female-mega': 'meowsticite',
  'raichu-mega-x': 'raichunite-x',
  'raichu-mega-y': 'raichunite-y',
  'scovillain-mega': 'scovillainite',
  'staraptor-mega': 'staraptite',
  'tatsugiri-curly-mega': 'tatsugirinite',
  'tatsugiri-droopy-mega': 'tatsugirinite',
  'tatsugiri-strechy-mega': 'tatsugirinite',
  'zeraora-mega': 'zeraorite',
  'meganium-mega': 'meganiumite',
  'emboar-mega': 'emboarite',
  'feraligatr-mega': 'feraligite',
  'barbaracle-mega': 'barbaracite',
  'starmie-mega': 'starminite',
  'floette-mega': 'floettite',
  'pyroar-mega': 'pyroarite',
  'scolipede-mega': 'scolipite',
  'victreebel-mega': 'victreebelite',
  'excadrill-mega': 'excadrite',
  'eelektross-mega': 'eelektrossite',
  'dragonite-mega': 'dragoninite',
  'malamar-mega': 'malamarite',
  'dragalge-mega': 'dragalgite',
  'froslass-mega': 'froslassite',
  'hawlucha-mega': 'hawluchanite',
  'chandelure-mega': 'chandelurite',
  'scrafty-mega': 'scraftinite',
  'greninja-mega': 'greninjite',
  'falinks-mega': 'falinksite',
  'chesnaught-mega': 'chesnaughtite',
  'skarmory-mega': 'skarmorite',
  'delphox-mega': 'delphoxite',
  'drampa-mega': 'drampanite',
  'zygarde-50-mega': 'zygardite'
};

export function getForcedItem(pokemonName?: string): string | undefined {
  if (!pokemonName) return undefined;
  return FORCED_FORM_ITEM_MAP[pokemonName];
}

/**
 * Whether a form name is one of the forced-item forms above (Mega, Primal,
 * or Zacian/Zamazenta Crowned). These are all transient battle forms:
 * Showdown stores the base species holding the corresponding item, never
 * the alternate form itself.
 */
export function isForcedItemForm(pokemonName?: string): boolean {
  if (!pokemonName) return false;
  return (
    pokemonName.includes('-mega') ||
    pokemonName.includes('-primal') ||
    pokemonName.includes('-crowned')
  );
}

export function isUnmappedForcedItemForm(pokemonName?: string): boolean {
  return (
    isForcedItemForm(pokemonName) && !(pokemonName! in FORCED_FORM_ITEM_MAP)
  );
}

/**
 * Whether a forced-item form transforms automatically just by holding its
 * item, with no in-battle choice involved (Primal Reversion, and Zacian/
 * Zamazenta's Crowned forms). Unlike Mega Evolution — which stays optional
 * even while holding the Mega Stone — these always show as their
 * transformed self whenever the item is equipped, and revert the instant
 * it's removed. Mega forms are the only forced-item forms that need a
 * manual display toggle.
 */
export function isAutoDisplayForm(formName: string): boolean {
  return formName.includes('-primal') || formName.includes('-crowned');
}

/**
 * Forced-item forms (Mega/Primal/Crowned) available for a base species,
 * e.g. `charizard` -> Mega Charizard X and Y. Used to offer a display-only
 * form selector once the matching item is held.
 */
export function forcedFormsForSpecies(
  baseSpeciesName?: string
): { form: string; item: string }[] {
  if (!baseSpeciesName) return [];
  return Object.entries(FORCED_FORM_ITEM_MAP)
    .filter(([formName]) => formName.startsWith(`${baseSpeciesName}-`))
    .map(([form, item]) => ({ form, item }));
}

/**
 * Base species with two otherwise-identical varieties (same stats/type)
 * that only differ in which single ability each one can have — PokeAPI
 * exposes them as separate `species.varieties` entries, but the app shows
 * one agnostic card and resolves the stored form from the chosen ability.
 * Currently: Zygarde 10%/50%, whose "-power-construct" variety exists
 * solely to carry the Power Construct ability (unavailable on the base
 * variety, which only has Aura Break).
 */
export const ABILITY_FORM_MAP: Record<
  string,
  { ability: string; form: string }
> = {
  'zygarde-10': {
    ability: 'power-construct',
    form: 'zygarde-10-power-construct'
  },
  'zygarde-50': {
    ability: 'power-construct',
    form: 'zygarde-50-power-construct'
  }
};

/** A neutral nature (no stat up/down), used as the default when adding. */
export const DEFAULT_NATURE = 'hardy';

/**
 * Default gender for a newly added Pokémon, derived from the species'
 * gender_rate (chance of being female in eighths, or -1 for genderless):
 * -1 → genderless, 0 → male, 8 → female, and for species that can be either,
 * the more likely sex (rate > 4 → female, otherwise male).
 * @param genderRate - The species gender_rate, or undefined while it loads.
 * @returns The default gender, or '' if the rate isn't known yet.
 */
export function defaultGender(genderRate?: number): '' | Gender {
  if (genderRate === undefined) return '';
  if (genderRate < 0) return 'genderless';
  if (genderRate === 0) return 'male';
  if (genderRate === 8) return 'female';
  return genderRate > 4 ? 'female' : 'male';
}

/**
 * Genders selectable for a species, derived from its gender_rate: genderless
 * species (-1) only offer "genderless"; single-sex species (0 or 8) only
 * offer their one possible sex; every other rate can be either male or
 * female. Returns both when the rate isn't known yet, so the field starts
 * unrestricted while species data loads.
 * @param genderRate - The species gender_rate, or undefined while it loads.
 * @returns The genders selectable in the gender field.
 */
export function availableGenders(genderRate?: number): Gender[] {
  if (genderRate === undefined) return ['male', 'female'];
  if (genderRate < 0) return ['genderless'];
  if (genderRate === 0) return ['male'];
  if (genderRate === 8) return ['female'];
  return ['male', 'female'];
}

/**
 * Default ability: the first non-hidden ability by slot. Falls back to the
 * first ability of any kind if a Pokémon somehow only has hidden ones.
 * @param pokemon - The resolved Pokémon, or undefined while it loads.
 * @returns The ability name, or '' if none is available yet.
 */
export function defaultAbility(pokemon?: Pokemon): string {
  const abilities = pokemon?.abilities;
  if (!abilities?.length) return '';
  const sorted = [...abilities].sort((a, b) => a.slot - b.slot);
  const primary = sorted.find((a) => !a.is_hidden) ?? sorted[0];
  return primary.ability.name;
}

/**
 * Default nature: the neutral DEFAULT_NATURE if present, otherwise the first
 * nature in the list. Never returns '' once natures have loaded.
 * @param natures - The loaded natures list.
 * @returns The default nature name, or '' if natures haven't loaded.
 */
export function defaultNature(natures: Nature[]): string {
  if (natures.length === 0) return '';
  return natures.some((n) => n.name === DEFAULT_NATURE)
    ? DEFAULT_NATURE
    : natures[0].name;
}
