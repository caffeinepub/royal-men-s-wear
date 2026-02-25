import { useQuery } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { FoodItem, DietaryType } from '../backend';

export function useGetAllFoodItems() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<FoodItem[]>({
    queryKey: ['foodItems'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllFoodItems();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetFoodItem(id: bigint | null) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<FoodItem | null>({
    queryKey: ['foodItem', id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      try {
        return await actor.getFoodItem(id);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !actorFetching && id !== null,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetAvailableFoodItems() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<FoodItem[]>({
    queryKey: ['foodItems', 'available'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAvailableFoodItems();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useGetFoodItemsByCategoryAndDietaryType(
  category: string,
  dietaryType: DietaryType
) {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<FoodItem[]>({
    queryKey: ['foodItems', 'filter', category, dietaryType],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFoodItemsByCategoryAndDietaryType(category, dietaryType);
    },
    enabled: !!actor && !actorFetching && !!category,
    staleTime: 5 * 60 * 1000,
  });
}
