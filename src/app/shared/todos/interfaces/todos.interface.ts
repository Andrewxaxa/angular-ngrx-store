export interface ITodo {
  id: number;
  title: string;
  completed: boolean;
}

export type IUpdateTodo = Omit<ITodo, 'id'>;
