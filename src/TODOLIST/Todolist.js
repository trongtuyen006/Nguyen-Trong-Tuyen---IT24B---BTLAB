import React, { useState, useRef, useEffect } from 'react';
import './Todolist.css';

function App() {
  const [todos, setTodos] = useState([
    { id: 1, text: 'Go to supermarket', status: 'In-progress' },
    { id: 2, text: 'Do my homework', status: 'In-progress' },
    { id: 3, text: 'Play game', status: 'In-progress' },
  ]);
  const [filter, setFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [editValue, setEditValue] = useState('');
  const [currentTodo, setCurrentTodo] = useState(null);
  const [showError, setShowError] = useState(false);
  const inputRef = useRef();

  useEffect(() => {
    inputRef.current?.focus();
  }, [showCreate, showEdit]);

  const handleCreate = () => {
    if (!inputValue.trim()) {
      setShowError(true);
      return;
    }
    const newTodo = {
      id: Date.now(),
      text: inputValue,
      status: 'In-progress',
    };
    setTodos([...todos, newTodo]);
    setInputValue('');
    setShowCreate(false);
    setShowError(false);
  };

  const handleEdit = () => {
    if (!editValue.trim()) {
      alert('Please enter todo name!');
      return;
    }
    if (editValue === currentTodo.text) {
      setShowEdit(false);
      return;
    }
    setTodos(todos.map(todo =>
      todo.id === currentTodo.id ? { ...todo, text: editValue } : todo
    ));
    setShowEdit(false);
  };

  const handleDelete = () => {
    setTodos(todos.filter(todo => todo.id !== currentTodo.id));
    setShowDelete(false);
  };

  const toggleStatus = (id) => {
    setTodos(prev =>
      prev.map(todo =>
        todo.id === id
          ? {
              ...todo,
              status: todo.status === 'Done' ? 'In-progress' : 'Done',
            }
          : todo
      )
    );
  };

  const filteredTodos = todos.filter(todo =>
    (filter === 'All' || todo.status === filter) &&
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="big-box">
      <div className="box">
        <h1 className="title">TODO</h1>

        <div className="input-group mb-3">
          <input
            type="text"
            className="form-control"
            placeholder="Input search key"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <span className="input-group-text" onClick={() => setShowCreate(true)}>Create</span>
        </div>

        <div className="filter-buttons">
          {['All', 'Done', 'In-progress'].map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={filter === f ? 'active' : ''}
            >
              {f}
            </button>
          ))}
        </div>

        {filteredTodos.length > 0 ? (
          <ul className="todo-list">
            {filteredTodos.map(todo => (
              <li key={todo.id}>
                <span
                  onClick={() => toggleStatus(todo.id)}
                  className={todo.status === 'Done' ? 'done' : ''}
                >
                  {todo.text}
                </span>
                <button className="edit-btn" onClick={() => {
                  setCurrentTodo(todo);
                  setEditValue(todo.text);
                  setShowEdit(true);
                }}>✏️</button>
                <button className="delete-btn" onClick={() => {
                  setCurrentTodo(todo);
                  setShowDelete(true);
                }}>🗑️</button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="no-result">No search found</p>
        )}

        {/* Overlay + Dialog Create */}
        {showCreate && (
          <>
            <div className="overlay"></div>
            <div className="modal">
              <h3>Create new todo</h3>
              <input
                ref={inputRef}
                type="text"
                className={`form-control ${showError ? 'input-error' : ''}`}
                placeholder="Enter todo..."
                value={inputValue}
                onChange={(e) => {
                  setInputValue(e.target.value);
                  setShowError(false);
                }}
                onBlur={() => {
                  if (!inputValue.trim()) {
                    setShowError(true);
                  }
                }}
              />
              {showError && <p className="error-text">Please enter todo name!!</p>}
              <div className="modal-buttons">
                <button className="create-btn" onClick={handleCreate}>Create</button>
                <button className="close-btn" onClick={() => {
                  setShowCreate(false);
                  setInputValue('');
                  setShowError(false);
                }}>Close</button>
              </div>
            </div>
          </>
        )}

        {/* Overlay + Dialog Edit */}
        {showEdit && (
          <>
            <div className="overlay"></div>
            <div className="modal">
              <h3>Update todo</h3>
              <input
                ref={inputRef}
                type="text"
                className="form-control"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
              />
              <div className="modal-buttons">
                <button className="create-btn" onClick={handleEdit}>Save</button>
                <button className="close-btn" onClick={() => setShowEdit(false)}>Close</button>
              </div>
            </div>
          </>
        )}

        {/* Overlay + Dialog Delete */}
        {showDelete && (
          <>
            <div className="overlay"></div>
            <div className="modal">
              <h3>Delete this todo</h3>
              <p>Are you sure you want to delete this todo?</p>
              <p>This action cannot be undone.</p>
              <div className="modal-buttons">
                <button className="delete-btn" onClick={handleDelete}>Delete</button>
                <button className="close-btn" onClick={() => setShowDelete(false)}>Cancel</button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default App;