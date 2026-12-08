import { AppShell } from "@/components/layout/app-shell";
import { fetchApiHealth } from "@/lib/api";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const health = await fetchApiHealth();

  return <AppShell initialHealth={health} />;
}
