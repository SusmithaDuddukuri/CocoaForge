"use strict";

/**
 * Ingredient Substitution Approvals
 *
 * Track proposed ingredient substitutions, review notes, and approval decisions.
 *
 * Standalone CocoaForge feature module.
 * Uses in-memory storage as a management foundation.
 */

class IngredientSubstitutionApprovals {
    constructor() {
        this.records = new Map();
        this.nextId = 1;
    }

    validate(data) {
        if (!data || typeof data !== "object" || Array.isArray(data)) {
            throw new TypeError("A valid record object is required.");
        }
    }

    create(data) {
        this.validate(data);

        const id = String(this.nextId++);
        const now = new Date().toISOString();

        const record = {
            id,
            ...data,
            createdAt: now,
            updatedAt: now
        };

        this.records.set(id, record);
        return { ...record };
    }

    getById(id) {
        const record = this.records.get(String(id));
        return record ? { ...record } : null;
    }

    getAll() {
        return Array.from(this.records.values()).map(record => ({
            ...record
        }));
    }

    update(id, changes) {
        const key = String(id);
        const existing = this.records.get(key);

        if (!existing) {
            throw new Error("Record not found: " + key);
        }

        this.validate(changes);

        const updated = {
            ...existing,
            ...changes,
            id: existing.id,
            createdAt: existing.createdAt,
            updatedAt: new Date().toISOString()
        };

        this.records.set(key, updated);
        return { ...updated };
    }

    remove(id) {
        return this.records.delete(String(id));
    }

    search(predicate) {
        if (typeof predicate !== "function") {
            throw new TypeError("A search predicate is required.");
        }

        return this.getAll().filter(predicate);
    }

    count() {
        return this.records.size;
    }

    clear() {
        this.records.clear();
    }
}

if (typeof module !== "undefined" && module.exports) {
    module.exports = IngredientSubstitutionApprovals;
}
