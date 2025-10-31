import { NgClass } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { ITodo } from '@shared/todos/interfaces/todos.interface';
import { MatDialog } from '@angular/material/dialog';
import { TodoEditDialog } from '../todo-edit-dialog/todo-edit-dialog';

@Component({
  selector: 'app-todos-list',
  imports: [MatListModule, MatIconModule, NgClass],
  templateUrl: './todos-list.html',
  styleUrl: './todos-list.css',
})
export class TodosList {
  readonly todos = input.required<ITodo[]>();
  readonly deleteClicked = output<number>();
  readonly todoEdited = output<ITodo>();

  private dialog = inject(MatDialog);

  onDeleteClicked(id: number, event: MouseEvent): void {
    event.stopPropagation();

    this.deleteClicked.emit(id);
  }

  onToggle(todo: ITodo): void {
    const todoToEdit: ITodo = {
      ...todo,
      completed: !todo.completed,
    };

    this.todoEdited.emit(todoToEdit);
  }

  onEditClicked(todo: ITodo, event: MouseEvent): void {
    event.stopPropagation();

    const dialogRef = this.dialog.open<TodoEditDialog, string, string | undefined>(TodoEditDialog, {
      data: todo.title,
      minWidth: 600,
    });

    dialogRef.afterClosed().subscribe((title) => {
      if (!title) {
        return;
      }

      const todoToEdit: ITodo = {
        ...todo,
        title,
      };

      this.todoEdited.emit(todoToEdit);
    });
  }
}
