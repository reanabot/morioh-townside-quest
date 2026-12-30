import { createFileRoute } from "@tanstack/react-router";
import { Game } from "@/components/game/Game";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Project Kazenami: The Boyfriend Incident" },
      { name: "description", content: "A playable New Year's adventure through the seaside town of Kazenami, made for Yoyo." },
      { property: "og:title", content: "Project Kazenami: The Boyfriend Incident" },
      { property: "og:description", content: "Explore the town, mend memories, survive the exam and reach the New Year's chapter." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Game,
});
