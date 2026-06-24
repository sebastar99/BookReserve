import { AppBreadcrumb } from "@/components/layout/app-breadcrumb";

type PageHeaderProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  actions?: React.ReactNode;
  breadcrumbs?: { label: string; href?: string }[];
};

export function PageHeader({
  title,
  description,
  eyebrow,
  actions,
  breadcrumbs,
}: PageHeaderProps) {
  return (
    <div className="mb-8 space-y-5">
      {breadcrumbs?.length ? <AppBreadcrumb items={breadcrumbs} /> : null}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          {eyebrow ? (
            <p className="text-muted-foreground text-sm font-medium">
              {eyebrow}
            </p>
          ) : null}
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-balance">
            {title}
          </h1>
          {description ? (
            <p className="text-muted-foreground mt-3 max-w-3xl">
              {description}
            </p>
          ) : null}
        </div>
        {actions ? (
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        ) : null}
      </div>
    </div>
  );
}
