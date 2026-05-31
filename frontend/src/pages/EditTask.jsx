import { useState, useEffect } from 'react';

import { useParams, useNavigate } from 'react-router-dom';

import { useDispatch, useSelector } from 'react-redux';

import Navbar from '../components/Navbar';
import StatusDropdown from '../components/StatusDropdown';

import { editTask } from '../redux/taskSlice';

function EditTask() {
  const { id } = useParams();

  const navigate = useNavigate();

  const dispatch = useDispatch();

  const task = useSelector((state) =>
    state.tasks.tasks.find((task) => task._id === id)
  );

  const [title, setTitle] = useState('');

  const [description, setDescription] = useState('');

  const [status, setStatus] = useState('');

  useEffect(() => {
    if (task) {
      setTitle(task.title);
      setDescription(task.description);
      setStatus(task.status);
    }
  }, [task]);

  const handleUpdate = () => {
    dispatch(
      editTask({
        id,
        updatedTask: {
          title,
          description,
          status,
        },
      })
    );

    navigate('/');
  };

  if (!task) {
    return (
      <div className="container py-5">
        <h3>Loading...</h3>
      </div>
    );
  }

  return (
    <div>
      <Navbar title="Task Management > Edit" />

      <div className="container py-4">
        <h2 className="mb-4">Edit Task</h2>

        <input
          type="text"
          className="form-control mb-3"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          className="form-control mb-3"
          rows="8"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <StatusDropdown currentStatus={status} setStatus={setStatus} />

        <div className="d-flex gap-3 mt-4">
          <button className="btn btn-primary w-50" onClick={handleUpdate}>
            Edit
          </button>

          <button
            className="btn btn-secondary w-50"
            onClick={() => navigate('/')}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditTask;
