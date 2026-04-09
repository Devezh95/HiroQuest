// components/ui/Badge.tsx
import questStyles from "../QuestSection.module.css";
import wheelStyles from "../wheel/WheelOfFortune.module.css";

export type BadgeVariant = "completed" | "available" | "featured";

export interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

export function Badge({ variant, children, className }: BadgeProps) {
  let styleClass = "";
  
  switch (variant) {
    case "completed":
      styleClass = questStyles.badgeCompleted;
      break;
    case "available":
      styleClass = questStyles.badge;
      break;
    case "featured":
      styleClass = wheelStyles.featureBadge;
      break;
  }
  
  return (
    <span className={`${styleClass} ${className || ""}`}>
      {children}
    </span>
  );
}
