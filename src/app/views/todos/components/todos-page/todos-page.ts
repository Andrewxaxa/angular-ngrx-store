import { Component, inject, OnInit } from '@angular/core';
import { PageLoader } from '@ui/page-loader/page-loader';
import { EmptyPage } from '@ui/empty-page/empty-page';
import { TodosHeader } from '@shared/todos/components/todos-header/todos-header';
import { AddTodo } from '@shared/todos/components/add-todo/add-todo';
import { Store } from '@ngrx/store';
import { addTodo, loadTodos } from '@store/todos/todos.actions';
import { selectTodosCount, selectTodosLoading } from '@store/todos/todos.selectors';
import { Todos } from '../todos/todos';

@Component({
  selector: 'app-async-todos-page',
  imports: [PageLoader, Todos, EmptyPage, TodosHeader, AddTodo],
  templateUrl: './todos-page.html',
  styleUrl: './todos-page.css',
})
export class TodosPage implements OnInit {
  private readonly store = inject(Store);

  isLoading = this.store.selectSignal(selectTodosLoading);
  todosCount = this.store.selectSignal(selectTodosCount);

  ngOnInit(): void {
    this.store.dispatch(loadTodos());
  }

  onAddTodo(title: string) {
    this.store.dispatch(addTodo({ title }));
  }
}
