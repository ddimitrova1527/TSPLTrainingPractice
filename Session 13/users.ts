// fs lets us read files
import * as fs from 'fs';
// The types we need
import { Role, User } from './types';

// Every role that must exist in the file
const ROLES: Role[] = ['Citizen', 'Clerk', 'Supervisor'];

// Reads users.json and returns one user per role, or throws a clear message
export function loadUsers(path: string): Record<Role, User> {
  // Will hold the data read from the file
  let parsed: unknown;
  // Try, because the file may be missing or not valid JSON
  try {
    // Read the file as text and turn it into data
    parsed = JSON.parse(fs.readFileSync(path, 'utf-8'));
  } catch {
    // Stop with a clear message instead of a stack of internal errors
    throw new Error(`Cannot read users file: ${path}`);
  }
  // Treat the data as "maybe has some roles"; an empty file content becomes {}
  const data = (parsed ?? {}) as Partial<Record<Role, User>>;
  // Check every required role
  ROLES.forEach((role) => {
    // If the role is not in the file
    if (!data[role]) {
      // Stop and say which role is missing
      throw new Error(`users file is missing role: ${role}`);
    }
  });
  // All roles exist, so we can return the data as a full Record
  return data as Record<Role, User>;
}
