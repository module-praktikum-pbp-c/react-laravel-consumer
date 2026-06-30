import { faEnvelope, faLock, faSignInAlt, faSpinner } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { useState } from 'react';

function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const result = await onLoginSuccess(email, password);
            if (!result.success) {
                setError(result.message || 'Login failed');
            }
        } catch (err) {
            setError('An error occurred. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <h2>Login</h2>
            {error && <div className="login-error">{error}</div>}
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <label><FontAwesomeIcon icon={faEnvelope} /> Email</label>
                    <input
                        type="email"
                        className="form-control"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label><FontAwesomeIcon icon={faLock} /> Password</label>
                    <input
                        type="password"
                        className="form-control"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn btn-primary" disabled={loading} style={{ width: '100%' }}>
                    {loading ? (
                        <><FontAwesomeIcon icon={faSpinner} spin /> Loading...</>
                    ) : (
                        <><FontAwesomeIcon icon={faSignInAlt} /> Login</>
                    )}
                </button>
            </form>
        </div>
    );
}

export default Login;