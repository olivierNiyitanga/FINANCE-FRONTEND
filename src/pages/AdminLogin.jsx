import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

// Placeholder for authentication logic
const authenticateAdmin = async (username, password) => {
  // TODO: Replace with actual backend API call for authentication
  console.log('Attempting admin login with:', username);
  // Simulate successful login for now
  if (username === 'admin' && password === 'password') {
    return { success: true, token: 'fake-admin-token' }; // Simulate a token
  }
  return { success: false, message: 'Invalid credentials' };
};

function AdminLogin() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors
    const authResult = await authenticateAdmin(username, password);

    if (authResult.success) {
      // TODO: Store authentication state (e.g., token in localStorage/sessionStorage or context)
      localStorage.setItem('adminAuthToken', authResult.token); // Example: using localStorage
      console.log('Admin login successful');
      navigate('/admin-dashboard'); // Redirect to admin dashboard on success
    } else {
      setError(authResult.message || 'Login failed. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
        <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">{t('admin_login.title', 'Admin Login')}</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
              {t('admin_login.username', 'Username')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
              id="username"
              type="text"
              placeholder={t('admin_login.username_placeholder', 'Enter username')}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>
          <div className="mb-6">
            <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
              {t('admin_login.password', 'Password')}
            </label>
            <input
              className="shadow appearance-none border rounded w-full py-2 px-3 text-gray-700 mb-3 leading-tight focus:outline-none focus:shadow-outline"
              id="password"
              type="password"
              placeholder="******************"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          {error && <p className="text-red-500 text-xs italic mb-4">{error}</p>}
          <div className="flex items-center justify-between">
            <button
              className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded focus:outline-none focus:shadow-outline w-full"
              type="submit"
            >
              {t('admin_login.login_button', 'Sign In')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AdminLogin;

