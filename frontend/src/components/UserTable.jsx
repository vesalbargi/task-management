import { FaTrash } from 'react-icons/fa';

function UserTable({ users, deleteUser }) {
  return (
    <table className="table table-bordered bg-white">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {users.map((user) => (
          <tr key={user._id}>
            <td>{user.name}</td>

            <td>{user.email}</td>

            <td>{user.role}</td>

            <td>
              <FaTrash
                className="text-danger"
                style={{ cursor: 'pointer' }}
                onClick={() => deleteUser(user._id)}
              />
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;
