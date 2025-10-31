export const TODOS_FILTER = {
  ALL: 'all',
  PENDING: 'pending',
  COMPLETED: 'completed',
} as const;

export type ITodosFilter = (typeof TODOS_FILTER)[keyof typeof TODOS_FILTER];
