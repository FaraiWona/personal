import { useState } from 'react';
import SignInForm from '../components/SignInForm';
import LoginForm from '../components/LoginForm';

function AdminRegister() {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-md w-full max-w-sm text-center">
        <h1 className="text-lg font-semibold text-gray-800 mb-6">Admin Access</h1>
        <div className="space-y-4">
          <button
            onClick={() => setShowSignIn(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded"
          >
            Sign In
          </button>
          <button
            onClick={() => setShowLogin(true)}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded"
          >
            Log In
          </button>
        </div>
      </div>

      {showSignIn && <SignInForm onClose={() => setShowSignIn(false)} />}
      {showLogin && <LoginForm onClose={() => setShowLogin(false)} />}
    </div>
  );
}

export default AdminRegister;
