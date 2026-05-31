import { Link } from 'react-router-dom';

import { FaEdit, FaTrash, FaHistory, FaUser } from 'react-icons/fa';

import { useDispatch } from 'react-redux';

import { removeTask } from '../redux/taskSlice';

function TaskCard({ task }) {
  const user = JSON.parse(localStorage.getItem('user'));
  const dispatch = useDispatch();

  return (
    <div className="task-card">
      <div className="d-flex align-items-center justify-content-between mb-2">
        <h5 className="mb-0">{task.title}</h5>

        <small className="text-muted">
          <FaUser size={12} className="me-1" />{' '}
          {task.createdBy?.name || 'Unknown'}
        </small>
      </div>

      <p className="mt-2">{task.description}</p>

      <div className="d-flex justify-content-between align-items-center">
        <button className="status-btn">{task.status}</button>

        <div className="d-flex gap-3">
          <Link to={`/history/${task._id}`}>
            <FaHistory size={20} />
          </Link>

          <Link to={`/edit/${task._id}`}>
            <FaEdit size={20} />
          </Link>

          {user?.role === 'admin' && (
            <FaTrash
              size={20}
              className="text-danger mt-1"
              style={{ cursor: 'pointer' }}
              onClick={() => dispatch(removeTask(task._id))}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskCard;
