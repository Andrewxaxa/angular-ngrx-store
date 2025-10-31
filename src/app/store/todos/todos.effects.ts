import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { TodosService } from 'app/views/todos/services/todos-service';
import { catchError, map, of, switchMap } from 'rxjs';
import * as todoActions from './todos.actions';

@Injectable()
export class TodosEffects {
  private readonly actions$ = inject(Actions);
  private readonly todosService = inject(TodosService);

  loadTodos$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(todoActions.loadTodos),
      switchMap(() =>
        this.todosService.loadTodos$().pipe(
          map((todos) => todoActions.loadTodosSuccess({ todos })),
          catchError((error) => of(todoActions.loadTodosFail({ error })))
        )
      )
    );
  });

  addTodo$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(todoActions.addTodo),
      switchMap((action) =>
        this.todosService.addTodo$(action.title).pipe(
          map((newTodo) => todoActions.addTodoSuccess({ newTodo })),
          catchError((error) => of(todoActions.addTodoFail({ error })))
        )
      )
    );
  });

  editTodo$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(todoActions.editTodo),
      switchMap((action) =>
        this.todosService.editTodo$(action.todo).pipe(
          map((editedTodo) => todoActions.editTodoSuccess({ editedTodo })),
          catchError((error) => of(todoActions.editTodoFail({ error })))
        )
      )
    );
  });

  deleteTodo$ = createEffect(() => {
    return this.actions$.pipe(
      ofType(todoActions.deleteTodo),
      switchMap((action) =>
        this.todosService.deleteTodo$(action.id).pipe(
          map((id) => todoActions.deleteTodoSuccess({ id })),
          catchError((error) => of(todoActions.deleteTodoFail({ error })))
        )
      )
    );
  });
}
