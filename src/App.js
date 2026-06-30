import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useCallback, useState } from 'react';
import EditForm from './components/EditForm';
import Login from './components/Login';
import UserForm from './components/UserForm';
import UserList from './components/UserList';
import { useUserService } from './services/userService';
import { getRoleString } from './utils/helpers';

function App() {
  const { user, isAuthenticated, users, loading, error, loginUser, logoutUser, addUser, editUser, removeUser } = useUserService();
  const [editingUser, setEditingUser] = useState(null);

  // Stabilkan fungsi dengan useCallback
  const handleLogin = useCallback(async (email, password) => {
    return await loginUser(email, password);
  }, [loginUser]);

  const handleLogout = useCallback(() => {
    logoutUser();
  }, [logoutUser]);

  const handleEdit = useCallback((user) => {
    setEditingUser(user);
  }, []);

  const handleCancelEdit = useCallback(() => {
    setEditingUser(null);
  }, []);

  const handleUpdate = useCallback(async (id, data) => {
    const result = await editUser(id, data);
    if (result.success) {
      setEditingUser(null);
    }
    return result;
  }, [editUser]);

  // Jika belum login, tampilkan halaman login
  if (!isAuthenticated) {
    return <Login onLoginSuccess={handleLogin} />;
  }

  return (
    <div className="container">
      <header className="header">
        <h1>React + Laravel API Integration</h1>
        <div className="header-right">
          <span className="user-info">
            Welcome, <strong>{user?.name}</strong> (
            <span className="user-role">{getRoleString(user?.role)}</span>)
          </span>
          <button className="btn btn-danger" onClick={handleLogout}>
            <FontAwesomeIcon icon={faSignOutAlt} /> Logout
          </button>
        </div>
      </header>

      <p style={{ color: 'var(--gray-600)', marginBottom: '24px' }}>
        React only updates changed components (Virtual DOM). This page <strong>never reloads</strong> during CRUD operations!
      </p>

      <UserForm onAddUser={addUser} />
      <EditForm user={editingUser} onUpdate={handleUpdate} onCancel={handleCancelEdit} />
      <UserList users={users} loading={loading} error={error} onDelete={removeUser} onEdit={handleEdit} />
    </div>
  );
}

export default App;