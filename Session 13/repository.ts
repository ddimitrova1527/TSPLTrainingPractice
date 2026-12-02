// An in-memory store for any type that has a numeric id
export class Repository<T extends { id: number }> {
  // Keeps the items; the key is the item id
  private items = new Map<number, T>();

  // Adds a new item; throws if the id is already used
  save(item: T): void {
    // Check if an item with this id exists
    if (this.items.has(item.id)) {
      // Stop with a clear message
      throw new Error(`Item with id ${item.id} already exists`);
    }
    // Store the item
    this.items.set(item.id, item);
  }

  // Returns the item with this id, or undefined if there is none
  get(id: number): T | undefined {
    // Look it up in the map
    return this.items.get(id);
  }

  // Changes some fields of an existing item (the id cannot be changed)
  update(id: number, changes: Partial<Omit<T, 'id'>>): T {
    // Find the current item
    const existing = this.items.get(id);
    // If there is no such item
    if (existing === undefined) {
      // Stop with a clear message
      throw new Error(`Item with id ${id} not found`);
    }
    // Make a new item: old values first, then the changes
    const updated: T = { ...existing, ...changes };
    // Store the new item under the same id
    this.items.set(id, updated);
    // Return the updated item
    return updated;
  }

  // Removes an item; returns true if it existed, false if not
  delete(id: number): boolean {
    // Map.delete already returns true or false
    return this.items.delete(id);
  }
}
