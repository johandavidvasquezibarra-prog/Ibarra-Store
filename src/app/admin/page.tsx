import type { Metadata } from "next";
import { PanelAdmin } from "./PanelAdmin";

export const metadata: Metadata = {
  title: "Panel de revisión",
  robots: { index: false, follow: false },
};

export default function PaginaAdmin() {
  return <PanelAdmin />;
}
