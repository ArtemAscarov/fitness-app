import Home from "@/views/Home";
import type { Metadata } from "next";


export const metadata: Metadata = { title: { absolute: "FitnessPro — тренировки дома" } }

export default function Page() {
  return <Home />;
}
