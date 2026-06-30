import { faSave, faSpinner, faTimes } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useEffect, useState } from 'react';

function EditForm({ user, onUpdate, onCancel }) {
    const [editData, setEditData] = useState({ name: '', email: '', password: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            setEditData({
                name: user.name || '',
                email: user.email || '',
                password: '',
            });
        }
    }, [user]);

    if (!user) return null;

    const handleSubmit = async (e) => {
        e.preventDefault();
        const dataToSend = { name: editData.name, email: editData.email };
        if (editData.password.trim()) {
            dataToSend.password = editData.password;
        }

        setIsSubmitting(true);
        try {
            const result = await onUpdate(user.id, dataToSend);
            if (result.success) {
                onCancel();
            } else {
                alert('Failed to update user.');
            }
        } catch (err) {
            alert('An error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card card-warning">
            <h3><FontAwesomeIcon icon={faSave} /> Edit User</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Name"
                        value={editData.name}
                        onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                        disabled={isSubmitting}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={editData.email}
                        onChange={(e) => setEditData({ ...editData, email: e.target.value })}
                        disabled={isSubmitting}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="password"
                        className="form-control"
                        placeholder="New password (leave blank to keep current)"
                        value={editData.password}
                        onChange={(e) => setEditData({ ...editData, password: e.target.value })}
                        disabled={isSubmitting}
                    />
                </div>
                <div>
                    <button type="submit" className="btn btn-warning" disabled={isSubmitting}>
                        {isSubmitting ? (
                            <><FontAwesomeIcon icon={faSpinner} spin /> Saving...</>
                        ) : (
                            <><FontAwesomeIcon icon={faSave} /> Update</>
                        )}
                    </button>
                    <button type="button" className="btn btn-secondary" onClick={onCancel} style={{ marginLeft: '10px' }}>
                        <FontAwesomeIcon icon={faTimes} /> Cancel
                    </button>
                </div>
            </form>
        </div>
    );
}

export default EditForm;