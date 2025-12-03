import { useReducer } from "react";

export type Todo = {
  id: string;
  text: string;
  done: boolean;
};

type TodoAction =
  | { type: "ADD"; text: string }
  | { type: "TOGGLE"; id: string }
  | { type: "REMOVE"; id: string }
  | { type: "CLEAR" };

const initialState: Todo[] = [];

const todosReducer = (state: Todo[], action: TodoAction): Todo[] => {
  switch (action.type) {
    case "ADD":
      return [
        ...state,
        {
          id: Date.now().toString(),
          text: action.text,
          done: false,
        },
      ];

    case "TOGGLE":
      return state.map((todo) =>
        todo.id === action.id ? { ...todo, done: !todo.done } : todo
      );

    case "REMOVE":
      return state.filter((todo) => todo.id !== action.id);

    case "CLEAR":
      return [];

    default:
      return state;
  }
};

export const useTodos = (initial: Todo[] = initialState) => {
  const [todos, dispatch] = useReducer(todosReducer, initial);

  const handleAddTodo = (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    dispatch({ type: "ADD", text: trimmed });
  };

  const handleToggleTodo = (id: string) => {
    dispatch({ type: "TOGGLE", id });
  };

  const handleRemoveTodo = (id: string) => {
    dispatch({ type: "REMOVE", id });
  };

  const handleClearTodos = () => {
    dispatch({ type: "CLEAR" });
  };

  return {
    todos,
    handleAddTodo,
    handleToggleTodo,
    handleRemoveTodo,
    handleClearTodos,
  };
};

export default useTodos;