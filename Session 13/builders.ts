// Build a typed test data module: builders for ServiceRequest, Citizen and Attachment with Partial overrides and unique values
// Import the three types we build objects for
import { ServiceRequest, Citizen, Attachment } from "./types";

// Counter shared by all builders; it only goes up, so every value is unique
let counter = 0;

// Gives the next unique number
function nextId(): number {
  // Add 1 to the counter
  counter += 1;
  // Return the new number
  return counter;
}

// Builds a valid request; the test passes only the fields it cares about
export function aRequest(
  overrides: Partial<ServiceRequest> = {},
): ServiceRequest {
  // Take a unique number for this request
  const id = nextId();
  // Return a fresh object every time
  return {
    // Unique id
    id,
    // Unique title, because it contains the id
    title: `Request ${id}`,
    // Default category
    category: "Lighting",
    // Default priority
    priority: 3,
    // Default status
    status: "Submitted",
    // Nobody is assigned by default
    assignee: null,
    // Values from the test replace the defaults above
    ...overrides,
  };
}

// Builds a valid citizen; the test passes only the fields it cares about
export function aCitizen(overrides: Partial<Citizen> = {}): Citizen {
  // Take a unique number for this citizen
  const id = nextId();
  // Return a fresh object every time
  return {
    // Unique id
    id,
    // Unique name, because it contains the id
    name: `Citizen ${id}`,
    // Unique email, because it contains the id
    email: `citizen${id}@city.test`,
    // Unique phone, because it contains the id
    phone: `0888000${String(id).padStart(3, "0")}`,
    // Values from the test replace the defaults above
    ...overrides,
  };
}

// Builds a valid attachment; the test passes only the fields it cares about
export function anAttachment(overrides: Partial<Attachment> = {}): Attachment {
  // Take a unique number for this attachment
  const id = nextId();
  // Return a fresh object every time
  return {
    // Unique id
    id,
    // Unique file name, because it contains the id
    fileName: `file-${id}.png`,
    // Default size
    fileSizeKB: 100,
    // Default file type
    fileType: "image/png",
    // Values from the test replace the defaults above
    ...overrides,
  };
}
