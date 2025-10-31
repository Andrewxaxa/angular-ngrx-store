import { createReducer, on } from '@ngrx/store';
import { ITodo } from '@shared/todos/interfaces/todos.interface';
import * as todoActions from './todos.actions';

export const TODOS_KEY = 'todos';

export interface ITodosState {
  todos: ITodo[];
  error: string | null;
  isLoading: boolean;
}

export const initialState: ITodosState = {
  todos: [],
  error: null,
  isLoading: false,
};

export const todosReducer = createReducer(
  initialState,

  on(
    todoActions.loadTodos,
    todoActions.addTodo,
    todoActions.editTodo,
    todoActions.deleteTodo,
    (state) => ({ ...state, isLoading: true })
  ),
  on(todoActions.loadTodosSuccess, (state, { todos }) => ({
    ...state,
    todos,
    error: null,
    isLoading: false,
  })),
  on(todoActions.loadTodosFail, (state, { error }) => ({ ...state, error, isLoading: false })),

  on(todoActions.addTodoSuccess, (state, { newTodo }) => ({
    ...state,
    todos: [newTodo, ...state.todos],
    isLoading: false,
  })),
  on(todoActions.addTodoFail, (state, { error }) => ({ ...state, error, isLoading: false })),

  on(todoActions.editTodoSuccess, (state, { editedTodo }) => ({
    ...state,
    todos: state.todos.map((todo) => (todo.id === editedTodo.id ? editedTodo : todo)),
    isLoading: false,
  })),
  on(todoActions.editTodoFail, (state, { error }) => ({ ...state, error, isLoading: false })),

  on(todoActions.deleteTodoSuccess, (state, { id }) => ({
    ...state,
    todos: state.todos.filter((todo) => todo.id !== id),
    isLoading: false,
  })),
  on(todoActions.deleteTodoFail, (state, { error }) => ({ ...state, error, isLoading: false }))
);
