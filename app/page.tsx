import { Encryption } from "@/components/main/encryption";
import { GameShowcase } from "@/components/main/game-showcase";
import { Hero } from "@/components/main/hero";
import { Projects } from "@/components/main/projects";
import { Skills } from "@/components/main/skills";

export default function Home() {
  return (
    <main className="h-full w-full">
      <div className="flex flex-col gap-20">
        <Hero />
        <GameShowcase />
        <Skills />
        <Encryption />
        <Projects />
      </div>
    </main>
  );
}
