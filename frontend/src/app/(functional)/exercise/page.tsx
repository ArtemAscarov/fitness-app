import { getExercisesServerFetch } from "@/entities/exercise/api/server";
import { getExercisesQueryOptions } from "@/entities/exercise/features/getExercisesQueryOptions";
import Exercise from "@/views/Exercise";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Упражнения",
  description: "Подбор упражнений по группам мышц и уровню подготовки.",
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string>>;
}) {
  const queryClient = new QueryClient();
  const search = await searchParams;

  await queryClient.prefetchQuery({
    ...getExercisesQueryOptions(search),
    queryFn: () => getExercisesServerFetch(search),
  });  

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Exercise />
    </HydrationBoundary>
  );
}
