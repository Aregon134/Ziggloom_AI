import { Alias } from "@/components/Alias";

export const metadata = { robots: { index: false } };

export default function LegacyService() {
  return <Alias destination="/services/web-design/" />;
}
