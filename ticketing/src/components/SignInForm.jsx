import { useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function SignInForm({ onClose }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      const response = await axios.post('http://localhost:8000/api/register', formData);
      
      // Store the token in localStorage or context
      localStorage.setItem('auth_token', response.data.token);
      
      // Redirect or handle successful registration
      window.location.href = '/dashboard';
      
    } catch (err) {
      if (err.response) {
        // The request was made and the server responded with a status code
        setError(err.response.data.message || 'Registration failed');
      } else if (err.request) {
        // The request was made but no response was received
        setError('No response from server');
      } else {
        // Something happened in setting up the request
        setError('Error setting up request');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-gray-50 bg-opacity-50 flex items-center justify-center">
      <div className="bg-white border border-gray-200 p-6 rounded-lg shadow-md w-full max-w-sm">
        <h2 className="text-lg font-semibold text-gray-800 mb-4 text-center">Sign In</h2>
        {error && (
          <div className="mb-4 p-2 bg-red-100 text-red-700 text-sm rounded">
            {error}
          </div>
        )}
        <form className="space-y-3" onSubmit={handleSubmit}>
          <input
            className="border border-gray-300 p-2 w-full rounded text-sm"
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <input
            className="border border-gray-300 p-2 w-full rounded text-sm"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            className="border border-gray-300 p-2 w-full rounded text-sm"
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
            minLength="6"
          />
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium py-2 rounded disabled:bg-blue-400"
            disabled={isLoading}
          >
            {isLoading ? 'Registering...' : 'Submit'}
          </button>
        </form>
        <button
          onClick={onClose}
          className="mt-4 text-sm text-gray-500 hover:underline block mx-auto"
          disabled={isLoading}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default SignInForm;