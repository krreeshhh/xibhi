import type { Metadata } from "next";
import "./island.css";
import { IslandGame } from "@/components/island/IslandGame";

export const metadata: Metadata = {
  title: "Island | Sibhi",
  description:
    "Playable pixel-art archipelago built from Sibhi Balamurugan's (xibhi) GitHub contribution graph.",
};

export default function IslandPage() {
  return <IslandGame />;
}
