import { AlertTriangle } from "lucide-react";

type ErrorStateProps = {
  title?: string;
  description?: string;
  action?: React.ReactNode;
};

export function ErrorState({
  title = "Algo salió mal",
  description = "No pudimos completar la operación. Intenta nuevamente en unos segundos.",
  action,
}: ErrorStateProps) {
  return (
    <div className="border-destructive/20 bg-destructive/5 text-destructive rounded-3xl border px-6 py-12 text-center">
      <div className="bg-destructive/10 mx-auto grid size-12 place-items-center rounded-2xl">
        <AlertTriangle className="size-6" />
      </div>
      <h2 className="mt-5 text-lg font-semibold">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 opacity-80">
        {description}
      </p>
      {action ? <div className="mt-6 flex justify-center">{action}</div> : null}
    </div>
  );
}
