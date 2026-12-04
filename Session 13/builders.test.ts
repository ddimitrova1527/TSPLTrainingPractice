// "test" defines one test case
import { test } from 'node:test';
// "assert" checks results
import assert from 'node:assert/strict';
// The builders we test
import { aRequest, aCitizen, anAttachment } from './builders';

// Default request has the default values
test('aRequest returns defaults', () => {
  // Build a request without overrides
  const request = aRequest();
  // Check a default value
  assert.equal(request.category, 'Lighting');
  // Check another default value
  assert.equal(request.status, 'Submitted');
});

// Override replaces only the given field
test('aRequest applies overrides', () => {
  // Build an urgent request
  const request = aRequest({ priority: 1 });
  // The priority is changed
  assert.equal(request.priority, 1);
  // Other fields keep their defaults
  assert.equal(request.category, 'Lighting');
});

// Citizen override works
test('aCitizen applies overrides', () => {
  // Build a citizen with a chosen name
  const citizen = aCitizen({ name: 'Ana Petrova' });
  // The name is changed
  assert.equal(citizen.name, 'Ana Petrova');
});

// Attachment override works
test('anAttachment applies overrides', () => {
  // Build a PDF attachment
  const attachment = anAttachment({ fileType: 'application/pdf' });
  // The file type is changed
  assert.equal(attachment.fileType, 'application/pdf');
});

// Every built request has a different id and title
test('aRequest gives unique values', () => {
  // Build 100 requests
  const requests = Array.from({ length: 100 }, () => aRequest());
  // A Set keeps only different values
  const ids = new Set(requests.map((r) => r.id));
  // A Set of titles
  const titles = new Set(requests.map((r) => r.title));
  // 100 different ids
  assert.equal(ids.size, 100);
  // 100 different titles
  assert.equal(titles.size, 100);
});

// Every built citizen has a different email
test('aCitizen gives unique emails', () => {
  // Build 100 citizens
  const citizens = Array.from({ length: 100 }, () => aCitizen());
  // A Set of emails
  const emails = new Set(citizens.map((c) => c.email));
  // 100 different emails
  assert.equal(emails.size, 100);
});

// Every built attachment has a different file name
test('anAttachment gives unique file names', () => {
  // Build 100 attachments
  const attachments = Array.from({ length: 100 }, () => anAttachment());
  // A Set of file names
  const names = new Set(attachments.map((a) => a.fileName));
  // 100 different file names
  assert.equal(names.size, 100);
});
