import { getFromStorage, saveToStorage, removeFromStorage, STORAGE_KEYS, addNotification } from "./storageService";
import { mockUsers } from "../data/mockUsers";

export interface User {
  id: string;
  email: string;
  name: string;
  role: "student" | "admin";
  password?: string;
  avatar?: string;
  language?: string;
}

// Initialize mock data if not exists
export const initializeAuthData = () => {
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, []);
  
  if (users.length === 0) {
    saveToStorage(STORAGE_KEYS.USERS, mockUsers);
  } else {
    // Ensure admin user is reset to default credentials for recovery
    const adminIndex = users.findIndex(u => u.id === "2");
    if (adminIndex !== -1) {
      users[adminIndex].email = "admin@test.com";
      users[adminIndex].password = "123456";
      saveToStorage(STORAGE_KEYS.USERS, users);
    }
  }
};

export const login = (email: string, password: string): User | null => {
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, mockUsers);
  const user = users.find((u) => u.email === email && u.password === password);

  if (user) {
    const userWithoutPassword = { ...user };
    delete userWithoutPassword.password;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, userWithoutPassword);
    return userWithoutPassword as User;
  }
  return null;
};

export const logout = () => {
  removeFromStorage(STORAGE_KEYS.CURRENT_USER);
};

export const getCurrentUser = (): User | null => {
  return getFromStorage<User | null>(STORAGE_KEYS.CURRENT_USER, null);
};

export const register = (userData: Partial<User>): User | null => {
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, mockUsers);

  if (users.some((u) => u.email === userData.email)) {
    return null; // email exists
  }

  const newUser: User = {
    id: `user_${Date.now()}`,
    email: userData.email!,
    name: userData.name!,
    role: "student",
    password: userData.password,
  };

  users.push(newUser);
  saveToStorage(STORAGE_KEYS.USERS, users);

  // Add notification for admin
  addNotification(`سجل طالب جديد: ${newUser.name}`, 'user_reg');

  const userWithoutPassword = { ...newUser };
  delete userWithoutPassword.password;
  saveToStorage(STORAGE_KEYS.CURRENT_USER, userWithoutPassword);

  return userWithoutPassword;
};

export const updateUserDetails = (userId: string, data: Partial<User>): User | null => {
  const users = getFromStorage<User[]>(STORAGE_KEYS.USERS, mockUsers);
  const userIndex = users.findIndex(u => u.id === userId);
  
  if (userIndex === -1) return null;
  
  const updatedUser = { ...users[userIndex], ...data };
  users[userIndex] = updatedUser;
  
  saveToStorage(STORAGE_KEYS.USERS, users);
  
  // Update current session if the updated user is the logged in user
  const currentUser = getCurrentUser();
  if (currentUser && currentUser.id === userId) {
    const userWithoutPassword = { ...updatedUser };
    delete userWithoutPassword.password;
    saveToStorage(STORAGE_KEYS.CURRENT_USER, userWithoutPassword);
    return userWithoutPassword;
  }
  
  return updatedUser;
};
