import ExerciseForm from "@/views/ExerciseForm";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Новое упражнение", robots: { index: false } };


export default function Page() {
  return <ExerciseForm />;
}
