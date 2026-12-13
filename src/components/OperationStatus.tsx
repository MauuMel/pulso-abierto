import type { AppState } from '../types';

interface OperationStatusProps { state: AppState; message: string; onRetry: () => void; }

export function OperationStatus({ state, message, onRetry }: OperationStatusProps) {
  return (
    <>
      <p className="status-message" role="status" aria-live="polite" aria-atomic="true">{message}</p>
      {state === 'error' && (
        <div className="recovery-actions">
          <button className="secondary-button" type="button" onClick={onRetry}>Reintentar consulta</button>
        </div>
      )}
    </>
  );
}
