import { Injectable } from '@angular/core';
import { delay, Observable, of } from 'rxjs';
import { TODOS_MOCK } from 'app/config/todos-data';
import { ITodo } from '@shared/todos/interfaces/todos.interface';

@Injectable({
  providedIn: 'root',
})
export class TodosService {
  private readonly DELAY_TIME = 1000;

  loadTodos$(): Observable<ITodo[]> {
    return of(TODOS_MOCK).pipe(delay(this.DELAY_TIME));
  }

  addTodo$(title: string): Observable<ITodo> {
    const newTodo: ITodo = {
      id: Date.now(),
      completed: false,
      title,
    };

    return of(newTodo).pipe(delay(this.DELAY_TIME));
  }

  editTodo$(todo: ITodo): Observable<ITodo> {
    return of(todo).pipe(delay(this.DELAY_TIME));
  }

  deleteTodo$(id: number): Observable<number> {
    return of(id).pipe(delay(this.DELAY_TIME));
  }
}
