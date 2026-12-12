import { createContext, useContext, useEffect, useState } from 'react';
import { DEMO_ACCOUNTS } from '../data/hospitalRecordsData';
import { loadFromStorage, removeFromStorage, saveToStorage } from '../utils/storage';

const AuthContext = createContext(null);

export const ROLE_HOME_ROUTES = {
  admin: '/dashboard/admin',
  patient: '/dashboard/patient',
  doctor: '/dashboard/doctor',
  receptionist: '/dashboard/receptionist',
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => loadFromStorage('auth_session', null));
  const [registeredUsers, setRegisteredUsers] = useState(() => loadFromStorage('registered_users', []));

  useEffect(() => {
    if (user) {
      saveToStorage('auth_session', user);
    } else {
      removeFromStorage('auth_session');
    }
  }, [user]);

  useEffect(() => {
    saveToStorage('registered_users', registeredUsers);
  }, [registeredUsers]);

  const allAccounts = [...DEMO_ACCOUNTS, ...registeredUsers];

  const login = ({ email, password, rememberMe = true }) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const matched = allAccounts.find(
      (acc) => acc.email.toLowerCase() === cleanEmail && acc.password === password
    );

    if (!matched) {
      return { success: false, error: 'Invalid email or password. Use one of the demo credentials below.' };
    }

    const sessionUser = {
      id: matched.id,
      name: matched.name,
      email: matched.email,
      role: matched.role,
      roleLabel: matched.roleLabel,
      patientId: matched.patientId || null,
      doctorId: matched.doctorId || null,
      department: matched.department || null,
      phone: matched.phone || '+91 98765 43210',
      bloodGroup: matched.bloodGroup || 'O+',
      age: matched.age || 30,
      gender: matched.gender || 'Not specified',
      address: matched.address || 'Vanshika Health City, Pune',
      avatarInitials: matched.avatarInitials || matched.name.slice(0, 2).toUpperCase(),
      rememberMe,
      isDemoSession: true,
      loggedInAt: new Date().toISOString(),
    };

    setUser(sessionUser);
    return { success: true, user: sessionUser, redirectTo: ROLE_HOME_ROUTES[sessionUser.role] || '/' };
  };

  const loginAsDemoRole = (role) => {
    const target = DEMO_ACCOUNTS.find((acc) => acc.role === role);
    if (!target) return { success: false, error: 'Demo account not found.' };
    return login({ email: target.email, password: target.password, rememberMe: true });
  };

  const registerDemoUser = ({ name, email, password, phone, bloodGroup = 'O+', age = 28, gender = 'Other' }) => {
    const cleanEmail = (email || '').trim().toLowerCase();
    const exists = allAccounts.some((acc) => acc.email.toLowerCase() === cleanEmail);
    if (exists) {
      return { success: false, error: 'An account with this email already exists in the demo store.' };
    }

    const newPatientId = `PAT-${Math.floor(1100 + Math.random() * 8800)}`;
    const initials = name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((s) => s[0].toUpperCase())
      .join('');

    const newAccount = {
      id: `usr-${Date.now()}`,
      name: name.trim(),
      email: cleanEmail,
      password,
      role: 'patient',
      roleLabel: 'Registered Patient (Demo)',
      patientId: newPatientId,
      phone: phone || '+91 98765 00000',
      bloodGroup,
      age: Number(age) || 28,
      gender,
      address: 'Demo Registered Address',
      avatarInitials: initials || 'PT',
    };

    setRegisteredUsers((prev) => [...prev, newAccount]);
    const loginRes = login({ email: newAccount.email, password: newAccount.password, rememberMe: true });
    return { ...loginRes, newPatient: newAccount };
  };

  const updateProfile = (updates) => {
    if (!user) return;
    setUser((prev) => ({ ...prev, ...updates }));
  };

  const logout = () => {
    setUser(null);
    removeFromStorage('auth_session');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        loginAsDemoRole,
        registerDemoUser,
        updateProfile,
        logout,
        demoAccounts: DEMO_ACCOUNTS,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
};
