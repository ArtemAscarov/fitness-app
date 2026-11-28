import Register from "@/views/Auth/Register";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Регистрация" };


export default function Page() {
  return <Register />;
}
