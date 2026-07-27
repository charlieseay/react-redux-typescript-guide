import { RemoteData, success, failure, loading, notAsked, fold, getOrElse } from '../redux/async-data-adt';

interface Todo {
  id: number;
  title: string;
  completed: boolean;
}

interface TodoError {
  status: number;
  message: string;
}

type TodoRemoteData = RemoteData<TodoError, Todo[]>;

// Example: Handling async todo data
const handleTodoData = (todoData: TodoRemoteData): void => {
  fold(
    () => console.log('Todos not requested yet'),
    () => console.log('Fetching todos...'),
    (error) => console.error(`Failed to fetch todos: ${error.message}`),
    (todos) => console.log(`Loaded ${todos.length} todos`)
  )(todoData);
};

// Example: Getting default value
const getTodosOrEmpty = (todoData: TodoRemoteData): Todo[] =>
  getOrElse<TodoError, Todo[]>([])(todoData);

// Example: Simulated async operation
const fetchTodos = async (): Promise<TodoRemoteData> => {
  try {
    // Simulate API call
    const response = await new Promise<Todo[]>((resolve) => {
      setTimeout(() => {
        resolve([
          { id: 1, title: 'Learn TypeScript', completed: true },
          { id: 2, title: 'Learn Redux', completed: false },
        ]);
      }, 1000);
    });
    return success(response);
  } catch (error) {
    return failure({
      status: 500,
      message: error instanceof Error ? error.message : 'Unknown error',
    });
  }
};

export { handleTodoData, getTodosOrEmpty, fetchTodos };
