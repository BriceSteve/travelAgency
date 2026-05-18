
const TodoItem = ({ todo, toggleTodo, deleteTodo }) => {
    return (
      <li className="list-group-item d-flex justify-content-between align-items-center">
        <span
          style={{
            textDecoration: todo.completed ? 'line-through' : 'none',
            cursor: 'pointer',
          }}
          onClick={() => toggleTodo(todo.id)}
        >
          {todo.text}
        </span>
        <button
          className="btn btn-danger btn-sm"
          onClick={() => deleteTodo(todo.id)}
        >
          Supprimer
        </button>
      </li>
    );
  };
  
  export default TodoItem;