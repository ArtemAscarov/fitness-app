import ExerciseDetail from "@/views/ExerciseDetail";
import { getExerciseServerFetch } from "@/entities/exercise/api/server";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  const exercise = await getExerciseServerFetch(id);

  return {
    title: exercise.title,
    description: exercise.description ?? undefined,
  };
}


export default async function Page({ params }: Props) {
  const { id } = await params;
  const data = await getExerciseServerFetch(id);

  return <ExerciseDetail exercise={data} />;
}
