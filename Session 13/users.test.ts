// "test" defines one test case
import { test } from 'node:test';
// "assert" checks results
import assert from 'node:assert/strict';
// The function we test
import { loadUsers } from './users';

// A complete file is loaded
test('loadUsers returns a user for every role', () => {
  // Load the good file
  const users = loadUsers('data/users.json');
  // Check the Clerk email
  assert.equal(users.Clerk.email, 'clerk1@city.test');
  // Check the Supervisor role
  assert.equal(users.Supervisor.role, 'Supervisor');
});

// A file without the Clerk role must fail with a clear message
test('loadUsers throws when a role is missing', () => {
  // The call must throw an error that names the missing role
  assert.throws(() => loadUsers('data/users-no-clerk.json'), /missing role: Clerk/);
});

// A file that does not exist must fail with a clear message
test('loadUsers throws when the file does not exist', () => {
  // The call must throw an error that says the file cannot be read
  assert.throws(() => loadUsers('data/nope.json'), /Cannot read users file/);
});
