import { faExclamationCircle, faInbox, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import UserItem from './UserItem';

function UserList({ users = [], loading, error, onDelete, onEdit }) {
    if (loading) {
        return (
            <div className="loading">
                <FontAwesomeIcon icon={faSpinner} spin /> Loading data from server...
            </div>
        );
    }

    if (error) {
        return (
            <div className="error">
                <FontAwesomeIcon icon={faExclamationCircle} /> {error}
            </div>
        );
    }

    if (users.length === 0) {
        return (
            <div className="empty">
                <FontAwesomeIcon icon={faInbox} /> No users yet. Please add one!
            </div>
        );
    }

    return (
        <div>
            <h3>
                User List <span style={{ fontSize: '14px', color: 'var(--gray-600)', fontWeight: 'normal' }}>({users.length} users)</span>
            </h3>
            <ul className="user-list">
                {users.map((user) => (
                    <UserItem
                        key={`${user.id}-${user.email}`}
                        user={user}
                        onDelete={onDelete}
                        onEdit={onEdit}
                    />
                ))}
            </ul>
        </div>
    );
}

export default UserList;