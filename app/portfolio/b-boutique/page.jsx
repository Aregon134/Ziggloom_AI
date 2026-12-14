import { Alias } from "@/components/Alias";

export const metadata = { robots: { index: false } };

export default function LegacyProject() {
  return <Alias destination="/portfolio/" />;
}
