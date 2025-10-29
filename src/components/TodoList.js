import React from 'react';

function TodoList({ todos, toggleTodo, deleteTodo }) {
  if (!Array.isArray(todos)) return null;

  return (
    <ul className="todo-list">
      {todos.map((todo, index) => (
        <li key={index} className={todo.completed ? 'completed' : ''}>
          <span onClick={() => toggleTodo(index)}>{todo.text}</span>
          <button onClick={() => deleteTodo(index)}>❌</button>
        </li>
      ))}
    </ul>
  );
}

export default TodoList;
