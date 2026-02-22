import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { type Coin } from '../backend';

export function useGetAllCoins() {
  const { actor, isFetching } = useActor();

  return useQuery<Coin[]>({
    queryKey: ['coins'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllCoins();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAddCoin() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (coin: Coin) => {
      if (!actor) throw new Error('Actor not initialized');
      return actor.addCoin(coin);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['coins'] });
    },
  });
}
