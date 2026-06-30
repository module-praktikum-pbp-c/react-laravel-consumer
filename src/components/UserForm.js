import { faSave, faSpinner, faUser } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';

function UserForm({ onAddUser }) {
    const [newUser, setNewUser] = useState({ name: '', email: '', password: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!newUser.name.trim() || !newUser.email.trim() || !newUser.password.trim()) {
            alert('All fields are required!');
            return;
        }

        setIsSubmitting(true);
        try {
            const result = await onAddUser(newUser);
            if (result.success) {
                setNewUser({ name: '', email: '', password: '' });
            } else {
                alert('Failed to add user.');
            }
        } catch (err) {
            alert('An error occurred.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="card">
            <h3><FontAwesomeIcon icon={faUser} /> Add User</h3>
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Full name"
                        value={newUser.name}
                        onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
                        disabled={isSubmitting}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="email"
                        className="form-control"
                        placeholder="Email"
                        value={newUser.email}
                        onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
                        disabled={isSubmitting}
                    />
                </div>
                <div className="form-group">
                    <input
                        type="password"
                        className="form-control"
                        placeholder="Password"
                        value={newUser.password}
                        onChange={(e) => setNewUser({ ...newUser, password: e.target.value })}
                        disabled={isSubmitting}
                    />
                </div>
                <button type="submit" className="btn btn-success" disabled={isSubmitting}>
                    {isSubmitting ? (
                        <><FontAwesomeIcon icon={faSpinner} spin /> Saving...</>
                    ) : (
                        <><FontAwesomeIcon icon={faSave} /> Save</>
                    )}
                </button>
            </form>
        </div>
    );
}

export default UserForm;