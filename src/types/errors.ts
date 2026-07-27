export interface AppError {
  message: string;
  code: number;
  timestamp?: Date;
}

export const createAppError = (
  message: string,
  code: number,
  timestamp: Date = new Date()
): AppError => ({
  message,
  code,
  timestamp,
});

export const isAppError = (error: unknown): error is AppError => {
  return (
    typeof error === 'object' &&
    error !== null &&
    'message' in error &&
    'code' in error &&
    typeof (error as any).message === 'string' &&
    typeof (error as any).code === 'number'
  );
};
