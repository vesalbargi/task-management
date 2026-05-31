import { useEffect, useState } from 'react';

import { useParams } from 'react-router-dom';

import API from '../services/api';

import Navbar from '../components/Navbar';

function History() {
  const { id } = useParams();

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const response = await API.get(`/tasks/history/${id}`);

      setHistory(response.data);
    };

    fetchHistory();
  }, [id]);

  return (
    <div>
      <Navbar title="Task History" />

      <div className="container py-4">
        <h2 className="mb-4">Task History</h2>

        {history.map((item) => (
          <div key={item._id} className="card p-3 mb-3">
            <p>
              <strong>Field:</strong> {item.field}
            </p>

            <p>
              <strong>Old:</strong> {item.oldValue}
            </p>

            <p>
              <strong>New:</strong> {item.newValue}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default History;
