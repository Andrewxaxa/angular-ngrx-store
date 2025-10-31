import { Component, input } from '@angular/core';

@Component({
  selector: 'app-todos-header',
  imports: [],
  templateUrl: './todos-header.html',
  styleUrl: './todos-header.css',
})
export class TodosHeader {
  text = input.required<string>();
}
