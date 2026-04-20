import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { X, Eye, EyeOff, UserCheck, Users, Briefcase } from 'lucide-react';
import toast from 'react-hot-toast';
import './LoginModal.css';

const ROLES = [
  {
    id: 'employee',
    label: 'Employee',
    icon: UserCheck,
    color: 'from-emerald-500 to-teal-500',
    bgColor: 'bg-emerald-50 dark:bg-emerald-950',
    demo: { email: 'aarav.sharma@nexaworks.in', password: 'Emp@123456' },
    desc: 'Access your onboarding dashboard, upload documents and track tasks'
  },
  {
    id: 'hr',
    label: 'HR Manager',
    icon: Users,
    color: 'from-violet-500 to-purple-500',
    bgColor: 'bg-violet-50 dark:bg-violet-950',
    demo: { email: 'sunita.rao@nexaworks.in', password: 'HR@123456' },
    desc: 'Manage onboarding, verify documents, view AI risk scores and analytics'
  },
  {
    id: 'manager',
    label: 'Manager',
    icon: Briefcase,
    color: 'from-blue-500 to-indigo-500',
    bgColor: 'bg-blue-50 dark:bg-blue-950',
    demo: { email: 'vikram.mehta@nexaworks.in', password: 'Mgr@123456' },
    desc: 'Track your team\'s onboarding progress and schedule 1:1 meetings'
  },
];

export default function LoginModal({ onClose }) {
  const [selectedRole, setSelectedRole] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const { dark } = useTheme();
  const navigate = useNavigate();

  const fillDemo = () => {
    if (!selectedRole) return;
    const role = ROLES.find(r => r.id === selectedRole);
    setEmail(role.demo.email);
    setPassword(role.demo.password);
    toast.success(`Demo credentials filled for ${role.label}!`);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!selectedRole) {
      toast.error('Please select your role first.');
      return;
    }
    if (!email || !password) {
      toast.error('Email and password are required.');
      return;
    }
    setLoading(true);
    try {
      const user = await login(email.trim(), password, selectedRole);
      toast.success(`Welcome back, ${user.name}! 👋`);
      navigate(`/${user.role}/dashboard`, { replace: true });
    } catch (err) {
      const msg = err?.response?.data?.error || 'Login failed. Please check credentials.';
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`login-modal-overlay ${dark ? 'dark' : 'light'}`} onClick={onClose}>
      <div
        className={`login-modal-container ${dark ? 'dark' : 'light'}`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button className="modal-close-btn" onClick={onClose} aria-label="Close">
          <X size={24} />
        </button>

        {/* Modal Content */}
        <div className="modal-content">
          {/* Header */}
          <div className="modal-header">
            <div className="modal-logo">
              <span>N</span>
            </div>
            <h1 className="modal-title">Welcome to NexaWorks</h1>
            <p className="modal-subtitle">
              Sign in to your account to access the platform
            </p>
          </div>

          {/* Role Selection */}
          <div className="role-selection">
            <label className="role-label">Select Your Role</label>
            <div className="roles-grid">
              {ROLES.map((role) => {
                const Icon = role.icon;
                return (
                  <button
                    key={role.id}
                    type="button"
                    onClick={() => setSelectedRole(role.id)}
                    className={`role-card ${selectedRole === role.id ? 'selected' : ''}`}
                  >
                    <div className={`role-card-bg bg-gradient-to-br ${role.color}`}></div>
                    <Icon size={28} className="role-icon" />
                    <span className="role-name">{role.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {selectedRole && (
            <>
              {/* Role Description */}
              <div className="role-description">
                {ROLES.find(r => r.id === selectedRole) && (
                  <>
                    <p>
                      {ROLES.find(r => r.id === selectedRole).desc}
                    </p>
                  </>
                )}
              </div>

              {/* Login Form */}
              <form onSubmit={handleLogin} className="login-form">
                {/* Email Input */}
                <div className="form-group">
                  <label htmlFor="email" className="form-label">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="form-input"
                    required
                  />
                </div>

                {/* Password Input */}
                <div className="form-group">
                  <label htmlFor="password" className="form-label">Password</label>
                  <div className="password-input-wrapper">
                    <input
                      id="password"
                      type={showPwd ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter your password"
                      className="form-input"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd(!showPwd)}
                      className="password-toggle"
                      aria-label="Toggle password visibility"
                    >
                      {showPwd ? <EyeOff size={20} /> : <Eye size={20} />}
                    </button>
                  </div>
                </div>

                {/* Demo Button */}
                <button
                  type="button"
                  onClick={fillDemo}
                  className="btn-demo"
                >
                  Use Demo Credentials
                </button>

                {/* Sign In Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="btn-signin-modal"
                >
                  {loading ? 'Signing in...' : 'Sign In'}
                </button>
              </form>
            </>
          )}

          {/* Footer */}
          <div className="modal-footer">
            <p>
              Don't have an account? 
              <a href="#signup" className="signup-link"> Contact HR</a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
