import { getExercisesServerFetch } from "@/entities/exercise/api/server";
import { getExercisesQueryOptions } from "@/entities/exercise/features/getExercisesQueryOptions";
import Favorite from "@/views/Favorite";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Избранное", robots: { index: false } };

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const queryClient = new QueryClient();
  const search = await searchParams;

  await queryClient.prefetchQuery({
    ...getExercisesQueryOptions({ isFavorite: 'true', ...search }),
    queryFn: () => getExercisesServerFetch({ isFavorite: 'true', ...search }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Favorite />
    </HydrationBoundary>
  );
}
