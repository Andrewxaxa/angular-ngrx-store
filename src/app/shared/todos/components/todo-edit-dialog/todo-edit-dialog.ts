import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import {
  MatDialogContent,
  MatDialogActions,
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogTitle,
} from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-todo-edit-dialog',
  imports: [
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDialogTitle,
    MatDialogContent,
    MatDialogActions,
    FormsModule,
  ],
  templateUrl: './todo-edit-dialog.html',
  styleUrl: './todo-edit-dialog.css',
})
export class TodoEditDialog implements OnInit {
  readonly dialogRef = inject(MatDialogRef<TodoEditDialog>);
  readonly data = inject<string>(MAT_DIALOG_DATA);
  title = '';

  ngOnInit(): void {
    if (!this.data) {
      return;
    }

    this.title = this.data;
  }

  onConfirm(): void {
    this.dialogRef.close(this.title);
  }

  onReject(): void {
    this.dialogRef.close();
  }
}
