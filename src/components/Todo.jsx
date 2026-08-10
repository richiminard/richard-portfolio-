import React, { useState, useRef } from 'react';

export default function Todo() {
  const [todos, setTodos] = useState([
    { text: "Redesign homepage layout", done: true },
    { text: "Add contact form validation", done: false }
  ]);
  const inputRef = useRef();

  function addTodo() {
    const val = inputRef.current.value.trim();
    if (!val) return;
    setTodos(prev => [...prev, { text: val, done: false }]);
    inputRef.current.value = '';
  }

  function toggleTodo(i) {
    setTodos(prev => prev.map((t, idx) => idx === i ? { ...t, done: !t.done } : t));
  }

  function deleteTodo(i) {
    setTodos(prev => prev.filter((_, idx) => idx !== i));
  }

  return (
    <div className="todo-box">
      <div className="todo-input-row">
        <input ref={inputRef} type="text" placeholder="Add a task..." onKeyDown={(e)=>{ if(e.key==='Enter') addTodo(); }} />
        <button className="todo-add" onClick={addTodo}>Add</button>
      </div>
      <ul className="todo-list">
        {todos.length === 0 && <div className="todo-empty">No tasks yet — add one above.</div>}
        {todos.map((t, i) => (
          <li key={i} className={'todo-item' + (t.done ? ' done' : '')}>
            <input type="checkbox" checked={t.done} onChange={()=>toggleTodo(i)} />
            <span>{t.text}</span>
            <button className="todo-del" onClick={()=>deleteTodo(i)}>×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
