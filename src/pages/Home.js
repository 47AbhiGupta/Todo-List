import React from 'react';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';

function Home({ todos, addTodo, toggleTodo, deleteTodo }) {
  return (
    <div>
      <h1>📝 Your Tasks</h1>
      <TodoForm addTodo={addTodo} />
      <TodoList todos={todos} toggleTodo={toggleTodo} deleteTodo={deleteTodo} />
    </div>
  );
}

export default Home;
