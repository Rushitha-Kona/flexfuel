import { useSignIn, useClerk } from '@clerk/clerk-react';
import { useState } from 'react';
import Turnstile from 'react-turnstile';
import './Signin.css';
import { Mail, Lock, CircleCheck } from 'lucide-react';

const Signin = () => {
  const { signIn, setActive } = useSignIn();
  const { setSession } = useClerk();

  const [form, setForm] = useState({ email: '', password: '' });
  const [focusedField, setFocusedField] = useState('');
  const [verifiedTurnstile, setVerifiedTurnstile] = useState(false);

  const handleInput = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValid = () =>
    form.email.includes('@') && form.password.length >= 6 && verifiedTurnstile;

  const handleSignIn = async () => {
    try {
      const result = await signIn.create({
        identifier: form.email,
        password: form.password,
      });
      await setActive({ session: result.createdSessionId });
      window.location.href = '/dashboard';
    } catch (err) {
      console.error('Sign-in error:', err);
      alert('Invalid credentials. Please try again.');
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      await signIn.authenticateWithRedirect({
        strategy: 'oauth_google',
        redirectUrl: '/dashboard',
      });
    } catch (err) {
      console.error('Google sign-in failed', err);
    }
  };

  const getHint = (field) => {
    if (focusedField !== field) return null;

    const hints = {
      email: {
        valid: form.email.includes('@gmail.com'),
        text: 'Must be a valid email address',
      },
      password: {
        valid: form.password.length >= 6,
        text: 'Password must be at least 6 characters',
      },
    };

    const { valid, text } = hints[field];
    return (
      <div className="hint-message">
        {valid ? (
          <span className="valid-msg" style={{ color: 'green' }}>
            <CircleCheck
              size={16}
              color="#111"
              style={{ fill: 'green', position: 'relative', top: 2 }}
            />{' '}
            Valid {field}
          </span>
        ) : (
          <span>{text}</span>
        )}
      </div>
    );
  };

  return (
    <div className="signin-form">
      <p style={{ color: '#ff8c00', textAlign: 'center', fontWeight: 'bold', fontSize: 25, marginBottom: 0 }}>FLEXFUEL</p>
      <p style={{ color: 'gray', textAlign: 'center', marginTop: 0, marginBottom: 15, fontSize: 12 }}>Track your Fitness Journey</p>

      <Mail className="icons" size={20} />
      <input
        name="email"
        placeholder="john@gmail.com"
        value={form.email}
        onChange={handleInput}
        onFocus={() => setFocusedField('email')}
        onBlur={() => setFocusedField('')}
        className="signin-field"
      />
      {<p className="hint">{getHint('email')}</p>}

      <Lock className="icons" size={20} />
      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleInput}
        onFocus={() => setFocusedField('password')}
        onBlur={() => setFocusedField('')}
        className="signin-field"
      />
      {<p className="hint">{getHint('password')}</p>}

      
<p
  className="forgot-password"
  onClick={() => alert('Password reset flow coming soon!')}
>
  Forgot Password?
</p>

      <Turnstile
        className="turnstile"
        sitekey="0x4AAAAAABn5gp7FeaPheKyn"
        onSuccess={() => setVerifiedTurnstile(true)}
        style={{ transform: 'scaleX(1.15)', transformOrigin: '0 0' }}
      />

      <button onClick={handleSignIn} disabled={!isValid()} className="signin-btn">
        Sign In
      </button>
      <p style={{ color: 'grey', marginTop: 3, fontSize: 14 }}>
        Don't have an account?
        <span className="signup-text" style={{ color: '#ff8c00', marginLeft: 2 }}>
          Signup
        </span>
      </p>

      <div className="or-separator">
        <hr />
        <span>OR</span>
        <hr />
      </div>

      <button onClick={handleGoogleSignIn} className="google-button">
        <img
          src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg"
          alt="Google"
          className="google-icon"
        />
        Continue with Google
      </button>
    </div>
  );
};

export default Signin;
