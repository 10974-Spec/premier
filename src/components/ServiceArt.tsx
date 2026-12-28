import { CoachingArt, LeadershipArt, StrategyArt, StructureArt, TeamArt } from "@/components/Illustrations";
import type { Service } from "@/data/services";

const artMap = {
  leadership: LeadershipArt,
  structure: StructureArt,
  strategy: StrategyArt,
  team: TeamArt,
  coaching: CoachingArt,
};

export const ServiceArt = ({ service, className = "h-auto w-full" }: { service: Service; className?: string }) => {
  const Art = artMap[service.art];
  return <Art className={className} title={`Illustration for ${service.title}`} />;
};
