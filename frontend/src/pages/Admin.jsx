import { useEffect, useState } from 'react';

import Navbar from '../components/Navbar';

import API from '../services/api';

import UserTable from '../components/UserTable';

function Admin() {
  const [users, setUsers] = useState([]);

  const [name, setName] = useState('');

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const [role, setRole] = useState('user');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const response = await API.get('/users');

    setUsers(response.data);
  };

  const createUser = async () => {
    await API.post('/users', {
      name,
      email,
      password,
      role,
    });

    fetchUsers();

    setName('');
    setEmail('');
    setPassword('');
  };

  const deleteUser = async (id) => {
    await API.delete(`/users/${id}`);

    fetchUsers();
  };

  return (
    <div>
      <Navbar title="Admin Panel" />

      <div className="container py-4">
        <h2 className="mb-4">Create User</h2>

        <input
          type="text"
          placeholder="Name"
          className="form-control mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="form-control mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="form-control mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <select
          className="form-select mb-3"
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="user">User</option>

          <option value="admin">Admin</option>
        </select>

        <button className="btn btn-primary mb-5" onClick={createUser}>
          Create User
        </button>

        <UserTable users={users} deleteUser={deleteUser} />
      </div>
    </div>
  );
}

export default Admin;
