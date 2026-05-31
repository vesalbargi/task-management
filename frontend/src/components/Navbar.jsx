import { Link, useNavigate } from 'react-router-dom';

import { useDispatch } from 'react-redux';

import { logout } from '../redux/authSlice';

import { FaHome, FaUser, FaUserShield, FaSignOutAlt } from 'react-icons/fa';

function Navbar({ title }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = JSON.parse(localStorage.getItem('user'));

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary px-3">
      <div className="container-fluid">
        <span className="navbar-brand mb-0">{title}</span>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <span className="nav-link">
                <FaUser className="me-2" />
                {user?.name}
              </span>
            </li>

            <li className="nav-item mt-2 pt-1 border-top border-light"></li>

            <li className="nav-item">
              <Link to="/" className="nav-link">
                <FaHome className="me-2" />
                Home
              </Link>
            </li>

            {user?.role === 'admin' && (
              <li className="nav-item">
                <Link to="/admin" className="nav-link">
                  <FaUserShield className="me-2" />
                  Admin
                </Link>
              </li>
            )}

            <li className="nav-item">
              <button
                className="nav-link btn btn-link text-start w-100"
                onClick={handleLogout}
              >
                <FaSignOutAlt className="me-2" />
                Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
