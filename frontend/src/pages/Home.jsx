import { useEffect } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskCard from '../components/TaskCard';

import { fetchTasks } from '../redux/taskSlice';

function Home() {
  const dispatch = useDispatch();

  const tasks = useSelector((state) => state.tasks.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  return (
    <div>
      <Navbar title="Task Management > Home" />

      <div className="container py-4">
        <TaskForm />

        <div className="tasks-section mt-5">
          <h2 className="mb-4">Tasks</h2>

          {tasks.length === 0 ? (
            <div className="empty-box">
              <h3>You have nothing to do.</h3>
              <p>Go get some sleep.</p>
            </div>
          ) : (
            <div className="row">
              {tasks.map((task) => (
                <div key={task._id} className="col-12 col-md-6 col-lg-4 mb-4">
                  <TaskCard task={task} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Home;
