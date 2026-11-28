import type { MetadataRoute } from "next";
import { SERVER_BACKEND_URL } from "@/shared/config/backend";
import { SITE_URL } from "@/shared/config/site";
import type { Exercise } from "@/entities/exercise/types";
import type { PaginationResultType } from "@/shared/types/type";

export const revalidate = 3600;

async function getAllExerciseIds(): Promise<number[]> {
  const ids: number[] = [];
  let page = 1;
  let hasNext = true;

  while (hasNext) {
    const res = await fetch(`${SERVER_BACKEND_URL}/exercise?limit=100&page=${page}`);
    if (!res.ok) break;

    const data: PaginationResultType<Exercise> = await res.json();
    ids.push(...data.results.map((exercise) => exercise.id));
    hasNext = data.isHasNext;
    page++;
  }

  return ids;
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const ids = await getAllExerciseIds().catch(() => []);

  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    { url: `${SITE_URL}/exercise`, changeFrequency: "weekly", priority: 0.8 },
    ...ids.map((id) => ({
      url: `${SITE_URL}/exercise/${id}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}