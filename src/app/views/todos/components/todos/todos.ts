import { Component, computed, inject, signal } from '@angular/core';
import { TodosFilter } from '@shared/todos/components/todos-filter/todos-filter';
import { TodosList } from '@shared/todos/components/todos-list/todos-list';
import { ITodo } from '@shared/todos/interfaces/todos.interface';
import { ITodosFilter, TODOS_FILTER } from '@shared/todos/interfaces/todos-filter.interface';
import { Store } from '@ngrx/store';
import { deleteTodo, editTodo } from '@store/todos/todos.actions';
import { selectFilteredTodos } from '@store/todos/todos.selectors';

@Component({
  selector: 'app-todos',
  imports: [TodosFilter, TodosList],
  templateUrl: './todos.html',
  styleUrl: './todos.css',
})
export class Todos {
  private readonly store = inject(Store);

  private readonly currentFilter = signal<ITodosFilter>(TODOS_FILTER.ALL);

  protected readonly filteredTodos = computed(() =>
    this.store.selectSignal(selectFilteredTodos(this.currentFilter()))()
  );

  onDeleteClicked(id: number) {
    this.store.dispatch(deleteTodo({ id }));
  }

  onTodoEdited(todo: ITodo): void {
    this.store.dispatch(editTodo({ todo }));
  }

  onFilterChanged(filter: ITodosFilter): void {
    this.currentFilter.set(filter);
  }
}
