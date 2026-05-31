import { useState } from 'react';

import { useDispatch, useSelector } from 'react-redux';

import { useNavigate } from 'react-router-dom';

import { loginUser } from '../redux/authSlice';

function Login() {
  const dispatch = useDispatch();

  const navigate = useNavigate();

  const { error } = useSelector((state) => state.auth);

  const [email, setEmail] = useState('');

  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    const result = await dispatch(
      loginUser({
        email,
        password,
      })
    );

    if (result.meta.requestStatus === 'fulfilled') {
      navigate('/');
    }
  };

  return (
    <div className="container py-5">
      <div
        className="mx-auto bg-white p-4 rounded"
        style={{ maxWidth: '400px' }}
      >
        <h2 className="mb-4 text-center">Login</h2>

        <form
          onSubmit={(e) => {
            e.preventDefault();

            handleLogin();
          }}
        >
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

          {error && <p className="text-danger">{error}</p>}

          <button type="submit" className="btn btn-primary w-100">
            Login
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;
