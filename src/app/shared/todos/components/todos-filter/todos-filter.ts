import { Component, output } from '@angular/core';
import { MatButtonToggleChange, MatButtonToggleModule } from '@angular/material/button-toggle';
import { ITodosFilter, TODOS_FILTER } from '@shared/todos/interfaces/todos-filter.interface';

interface IFilterSetupOption {
  name: string;
  value: ITodosFilter;
}

@Component({
  selector: 'app-todos-filter',
  imports: [MatButtonToggleModule],
  templateUrl: './todos-filter.html',
  styleUrl: './todos-filter.css',
})
export class TodosFilter {
  readonly filterChanged = output<ITodosFilter>();

  protected setupOptions: IFilterSetupOption[] = [
    {
      name: 'All',
      value: TODOS_FILTER.ALL,
    },
    {
      name: 'Pending',
      value: TODOS_FILTER.PENDING,
    },
    {
      name: 'Completed',
      value: TODOS_FILTER.COMPLETED,
    },
  ];
  protected defaultValue = TODOS_FILTER.ALL;

  onFilterChange(change: MatButtonToggleChange) {
    this.filterChanged.emit(change.value);
  }
}
