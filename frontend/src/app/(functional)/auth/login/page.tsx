import Login from "@/views/Auth/Login";
import type { Metadata } from "next";

export const metadata: Metadata = { title: 'Вход' }

export default function Page() {
  return <Login />;
}
