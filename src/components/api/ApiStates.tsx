import { ReactNode } from "react";
import { LoadingSpinner } from "../LoadingSpinner";

interface ApiLoaderProps {
  message?: string;
}

export function ApiLoader({ message = "Loading..." }: ApiLoaderProps) {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="flex flex-col items-center gap-3 text-center">
        <LoadingSpinner size="lg" />
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

interface ApiErrorProps {
  title?: string;
  error: unknown;
  onRetry?: () => void;
}

function getErrorMessage(error: unknown): string {
  if (!error) return "Something went wrong.";
  if (typeof error === "string") return error;
  if (error instanceof Error) return error.message;
  if (typeof error === "object" && "message" in (error as any)) {
    return String((error as any).message);
  }
  return "An unexpected error occurred.";
}

export function ApiError({ title, error, onRetry }: ApiErrorProps) {
  const message = getErrorMessage(error);
  return (
    <div className="flex items-center justify-center py-10">
      <div className="max-w-md space-y-3 text-center">
        {title && <h2 className="text-lg font-semibold">{title}</h2>}
        <p className="text-sm text-destructive">{message}</p>
        {onRetry && (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center justify-center rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-accent"
          >
            Try again
          </button>
        )}
      </div>
    </div>
  );
}

interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
}

export function EmptyState({ title, description, icon }: EmptyStateProps) {
  return (
    <div className="flex items-center justify-center py-10">
      <div className="max-w-md space-y-3 text-center">
        {icon && <div className="mb-2 flex justify-center">{icon}</div>}
        <h2 className="text-lg font-semibold">{title}</h2>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}


