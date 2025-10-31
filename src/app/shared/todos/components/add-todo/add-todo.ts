import { Component, output } from '@angular/core';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-todo',
  imports: [MatFormFieldModule, MatInputModule, MatIconModule, FormsModule],
  templateUrl: './add-todo.html',
  styleUrl: './add-todo.css',
})
export class AddTodo {
  todoAdded = output<string>();
  search = '';

  onAddTodo(): void {
    if (!this.search) {
      return;
    }

    this.todoAdded.emit(this.search);
    this.clearInput();
  }

  clearInput(): void {
    this.search = '';
  }
}
