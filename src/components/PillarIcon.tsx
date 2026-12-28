import { Flame, Radio, BookOpen, HeartHandshake } from "lucide-react";
import type { MinistryPillar } from "@/data/ministry";

export function PillarIcon({
  icon,
  className = "h-6 w-6",
}: {
  icon: MinistryPillar["icon"];
  className?: string;
}) {
  switch (icon) {
    case "prayer":
      return <Flame className={className} />;
    case "broadcast":
      return <Radio className={className} />;
    case "scripture":
      return <BookOpen className={className} />;
    case "community":
      return <HeartHandshake className={className} />;
  }
}
