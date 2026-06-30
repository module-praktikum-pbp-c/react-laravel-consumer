import { faEdit, faTrash } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { memo } from 'react';
import { getRoleString } from '../utils/helpers';

const UserItem = memo(({ user, onDelete, onEdit }) => {
    const role = getRoleString(user.role);

    return (
        <li className="user-item">
            <div>
                <span className="user-name">{user.name}</span>
                <span className="user-email">({user.email})</span>
                <span className="user-role-badge">{role}</span>
            </div>
            <div className="actions">
                <button className="btn btn-warning" onClick={() => onEdit(user)}>
                    <FontAwesomeIcon icon={faEdit} /> Edit
                </button>
                <button className="btn btn-danger" onClick={() => onDelete(user.id)}>
                    <FontAwesomeIcon icon={faTrash} /> Delete
                </button>
            </div>
        </li>
    );
});

export default UserItem;