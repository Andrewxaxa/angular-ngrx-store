import { createAction, props } from '@ngrx/store';
import { ITodo } from '@shared/todos/interfaces/todos.interface';

export const loadTodos = createAction('[Todo Page] Load Todos');
export const loadTodosSuccess = createAction(
  '[Todo Page] Load Todos Success',
  props<{ todos: ITodo[] }>()
);
export const loadTodosFail = createAction(
  '[Todo Page] Load Todos Fail',
  props<{ error: string }>()
);

export const addTodo = createAction('[Todo Page] Add Todo', props<{ title: string }>());
export const addTodoSuccess = createAction(
  '[Todo Page] Add Todo Success',
  props<{ newTodo: ITodo }>()
);
export const addTodoFail = createAction('[Todo Page] Add Todo Fail', props<{ error: string }>());

export const editTodo = createAction('[Todo Page] Edit Todo', props<{ todo: ITodo }>());
export const editTodoSuccess = createAction(
  '[Todo Page] Edit Todo Success',
  props<{ editedTodo: ITodo }>()
);
export const editTodoFail = createAction('[Todo Page] Edit Todo Fail', props<{ error: string }>());

export const deleteTodo = createAction('[Todo Page] Delete Todo', props<{ id: number }>());
export const deleteTodoSuccess = createAction(
  '[Todo Page] Delete Todo Success',
  props<{ id: number }>()
);
export const deleteTodoFail = createAction(
  '[Todo Page] Delete Todo Fail',
  props<{ error: string }>()
);
