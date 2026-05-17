import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Stack } from "@/components/Stack";
import { Education } from "@/components/Education";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: "Hassam Ata — MERN · Next.js · NestJS Developer" },
      {
        name: "description",
        content:
          "Hassam Ata — full-stack developer in Karachi building scalable AI-powered platforms, microservices, and modern backend systems with Next.js, NestJS, and the MERN stack.",
      },
      { property: "og:title", content: "Hassam Ata — Full-Stack Developer" },
      {
        property: "og:description",
        content:
          "Scalable full-stack applications, AI-powered platforms, and event-driven backend systems.",
      },
    ],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-ink text-paper">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Experience />
        <Projects />
        <Stack />
        <Education />
      </main>
    </div>
  );
}
