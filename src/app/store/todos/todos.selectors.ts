import { createSelector } from '@ngrx/store';
import { IAppState } from '@store/app.state';
import { ITodosState } from './todos.reducer';
import { ITodosFilter, TODOS_FILTER } from '@shared/todos/interfaces/todos-filter.interface';

export const selectTodos = (state: IAppState) => state.todos;
export const selectAllTodos = createSelector(selectTodos, (state: ITodosState) => state.todos);
export const selectTodosLoading = createSelector(
  selectTodos,
  (state: ITodosState) => state.isLoading
);
export const selectTodosCount = createSelector(
  selectTodos,
  (state: ITodosState) => state.todos.length
);
export const selectFilteredTodos = (filter: ITodosFilter) =>
  createSelector(selectAllTodos, (todos) => {
    switch (filter) {
      case TODOS_FILTER.PENDING:
        return todos.filter((todo) => !todo.completed);
      case TODOS_FILTER.COMPLETED:
        return todos.filter((todo) => todo.completed);
      default:
        return todos;
    }
  });
