import { redirect } from "next/navigation";

export default function Home() {
  // Front mock: entra direto no login. Ajustar quando houver auth real.
  redirect("/login");
}
