import type { QueryFunctionContext, UseQueryOptions } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';
import type { Pokemon } from 'pokeapi-js-wrapper';
import { getPokedex } from './getPokedex';

export interface AvailableMove {
  name: string;
  type: string | null;
  power: number | null;
  damageClass: string | null;
}

interface MoveRef {
  name: string;
  url: string;
}

export const availableMovesQueryKey = (moveRefs: MoveRef[]) =>
  ['available-moves', { moveRefs }] as const;

type AvailableMovesQueryKey = ReturnType<typeof availableMovesQueryKey>;

/**
 * Query function that fetches each move's full detail (type, power, damage
 * class) in one batch, keeping the original move order. Names come from the
 * Pokémon's own move list, not from the detail: PokeAPI can answer 200 with a
 * body that isn't a move (seen with `grass-pledge`), and such a move must stay
 * selectable, just without its type/power/damage class.
 * @param context - React Query context carrying the query key.
 * @returns The list of available moves with their type, power and damage class.
 */
async function fetchAvailableMoves({
  queryKey
}: QueryFunctionContext<AvailableMovesQueryKey>): Promise<AvailableMove[]> {
  const [, { moveRefs }] = queryKey;
  if (!moveRefs.length) return [];

  const pokedex = getPokedex();
  const details = (await pokedex.resource(
    moveRefs.map(({ url }) => url)
  )) as (
    | {
        type?: { name: string } | null;
        power?: number | null;
        damage_class?: { name: string } | null;
      }
    | undefined
  )[];

  return moveRefs.map(({ name }, i) => ({
    name,
    type: details[i]?.type?.name ?? null,
    power: details[i]?.power ?? null,
    damageClass: details[i]?.damage_class?.name ?? null
  }));
}

type AvailableMovesQueryOptions = Omit<
  UseQueryOptions<
    AvailableMove[],
    Error,
    AvailableMove[],
    AvailableMovesQueryKey
  >,
  'queryKey' | 'queryFn' | 'enabled'
>;

/**
 * Hook that lists a Pokémon's available moves along with each move's type,
 * power and damage class (physical/special/status), so callers can show
 * that detail next to each move option. Cached per move URL set, and each
 * underlying move detail is cached indefinitely by the shared Pokedex
 * client, so moves shared across Pokémon are only ever fetched once.
 * @param pokemon - The Pokémon whose moves should be listed.
 * @param options - Additional React Query options (excluding queryKey/queryFn/enabled).
 * @returns The moves list (empty while loading or without a Pokémon) plus `isLoading`.
 */
export const useAvailableMoves = (
  pokemon?: Pokemon,
  options: AvailableMovesQueryOptions = {}
): { moves: AvailableMove[]; isLoading: boolean } => {
  const moveRefs =
    pokemon?.moves.map(({ move }) => ({ name: move.name, url: move.url })) ??
    [];

  const { data = [], isLoading } = useQuery({
    queryKey: availableMovesQueryKey(moveRefs),
    queryFn: fetchAvailableMoves,
    enabled: moveRefs.length > 0,
    staleTime: Infinity,
    ...options
  });

  return { moves: data, isLoading: moveRefs.length > 0 && isLoading };
};
