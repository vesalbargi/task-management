import { useState } from 'react';

import { useDispatch } from 'react-redux';

import { createTask } from '../redux/taskSlice';

import { FaPlus } from 'react-icons/fa';

function TaskForm() {
  const dispatch = useDispatch();

  const [title, setTitle] = useState('');

  const [description, setDescription] = useState('');

  const handleSubmit = () => {
    if (!title || !description) {
      alert('Please fill all fields');
      return;
    }

    dispatch(
      createTask({
        title,
        description,
      })
    );

    setTitle('');
    setDescription('');
  };

  return (
    <div className="task-form">
      <h2>Add a new Task</h2>

      <input
        type="text"
        placeholder="Title"
        className="form-control mb-3"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        placeholder="Description"
        className="form-control mb-3"
        rows="5"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <button className="btn btn-primary w-100" onClick={handleSubmit}>
        <FaPlus /> Add
      </button>
    </div>
  );
}

export default TaskForm;
