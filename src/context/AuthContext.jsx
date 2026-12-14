import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Basic email format check for registration validation
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Centralizes user registration, login/logout, and validation in Context
// so components don't need auth props passed down manually.
export function AuthProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);

  function validateRegistration({ name, email, username, password }) {
    const errors = {};

    if (!name.trim()) {
      errors.name = 'Full name is required.';
    }

    if (!email.trim()) {
      errors.email = 'Email address is required.';
    } else if (!EMAIL_REGEX.test(email.trim())) {
      errors.email = 'Please enter a valid email address.';
    }

    if (!username.trim()) {
      errors.username = 'Username is required.';
    } else if (username.trim().length < 3) {
      errors.username = 'Username must be at least 3 characters.';
    } else if (
      users.some(
        (user) => user.username.toLowerCase() === username.trim().toLowerCase()
      )
    ) {
      errors.username = 'That username is already taken.';
    }

    if (!password) {
      errors.password = 'Password is required.';
    } else if (password.length < 6) {
      errors.password = 'Password must be at least 6 characters.';
    }

    return errors;
  }

  function register({ name, email, username, password }) {
    const cleanName = name.trim();
    // Normalize email to lowercase so login lookup is consistent
    const cleanEmail = email.trim().toLowerCase();
    const cleanUsername = username.trim();

    const errors = validateRegistration({
      name: cleanName,
      email: cleanEmail,
      username: cleanUsername,
      password,
    });

    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    const newUser = {
      id: crypto.randomUUID(),
      name: cleanName,
      email: cleanEmail,
      username: cleanUsername,
      password,
    };

    setUsers((prevUsers) => [...prevUsers, newUser]);

    // Omit raw password from active session state
    setCurrentUser({
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      username: newUser.username,
    });

    return { success: true, errors: {} };
  }

  function login({ identifier, password }) {
    const errors = {};
    const trimmedIdentifier = identifier.trim().toLowerCase();

    if (!trimmedIdentifier) {
      errors.identifier = 'Email or username is required.';
    }
    if (!password) {
      errors.password = 'Password is required.';
    }

    if (Object.keys(errors).length > 0) {
      return { success: false, errors };
    }

    // Allows signing in with either registered email or username
    const matchedUser = users.find(
      (user) =>
        (user.email.toLowerCase() === trimmedIdentifier ||
          user.username.toLowerCase() === trimmedIdentifier) &&
        user.password === password
    );

    if (!matchedUser) {
      return {
        success: false,
        errors: { form: 'Invalid credentials. Please check your details or register.' },
      };
    }

    setCurrentUser({
      id: matchedUser.id,
      name: matchedUser.name,
      email: matchedUser.email,
      username: matchedUser.username,
    });

    return { success: true, errors: {} };
  }

  function logout() {
    setCurrentUser(null);
  }

  const value = {
    users,
    currentUser,
    isAuthenticated: Boolean(currentUser),
    register,
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}