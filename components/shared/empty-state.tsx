import type { LucideIcon } from "lucide-react";

type EmptyStateProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  action?: React.ReactNode;
};

export function EmptyState({
  title,
  description,
  icon: Icon,
  action,
}: EmptyStateProps) {
  return (
    <div className="bg-card rounded-3xl border px-6 py-14 text-center shadow-sm">
      <div className="bg-muted text-muted-foreground mx-auto grid size-14 place-items-center rounded-2xl">
        <Icon className="size-6" />
      </div>
      <h2 className="mt-6 text-lg font-semibold">{title}</h2>
      <p className="text-muted-foreground mx-auto mt-2 max-w-md text-sm leading-6">
        {description}
      </p>
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}
