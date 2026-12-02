// "test" defines one test case
import { test } from 'node:test';
// "assert" checks results
import assert from 'node:assert/strict';
// The class we test
import { Repository } from './repository';
// A builder to create test requests
import { aRequest } from './builders';
// The type of the items we store
import { ServiceRequest } from './types';

// SAVE + GET: a saved item can be read back
test('save then get returns the item', () => {
  // Empty repository for requests
  const repo = new Repository<ServiceRequest>();
  // A request to store
  const request = aRequest();
  // Store it
  repo.save(request);
  // Read it back and compare
  assert.deepEqual(repo.get(request.id), request);
});

// SAVE: the same id cannot be saved twice
test('save throws when the id already exists', () => {
  // Empty repository
  const repo = new Repository<ServiceRequest>();
  // A request to store
  const request = aRequest();
  // First save works
  repo.save(request);
  // Second save with the same id must throw
  assert.throws(() => repo.save(request), /already exists/);
});

// GET: an unknown id gives undefined
test('get returns undefined for an unknown id', () => {
  // Empty repository
  const repo = new Repository<ServiceRequest>();
  // Nothing was saved, so nothing is found
  assert.equal(repo.get(999), undefined);
});

// UPDATE: only the given fields change
test('update changes only the given fields', () => {
  // Empty repository
  const repo = new Repository<ServiceRequest>();
  // A request to store
  const request = aRequest({ priority: 3 });
  // Store it
  repo.save(request);
  // Change the priority
  const updated = repo.update(request.id, { priority: 1 });
  // The returned item has the new priority
  assert.equal(updated.priority, 1);
  // The title stayed the same
  assert.equal(updated.title, request.title);
  // The stored item has the new priority too
  assert.equal(repo.get(request.id)?.priority, 1);
});

// UPDATE: an unknown id throws
test('update throws for an unknown id', () => {
  // Empty repository
  const repo = new Repository<ServiceRequest>();
  // Updating something that does not exist must throw
  assert.throws(() => repo.update(999, { priority: 1 }), /not found/);
});

// DELETE: a deleted item is gone
test('delete removes the item', () => {
  // Empty repository
  const repo = new Repository<ServiceRequest>();
  // A request to store
  const request = aRequest();
  // Store it
  repo.save(request);
  // Delete it; true means it existed
  assert.equal(repo.delete(request.id), true);
  // Now it cannot be found
  assert.equal(repo.get(request.id), undefined);
});

// DELETE: an unknown id gives false
test('delete returns false for an unknown id', () => {
  // Empty repository
  const repo = new Repository<ServiceRequest>();
  // Nothing to delete, so false
  assert.equal(repo.delete(999), false);
});
