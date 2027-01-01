import { Injectable } from '@angular/core';

export interface SavedContact {
  name: string;
  /** Full international number, digits only (e.g. 628123456789). */
  number: string;
}

export interface LastInput {
  con: string;
  no: string;
}

const LAST_INPUT_KEY = 'wadirect.lastInput';
const CONTACTS_KEY = 'wadirect.contacts';

@Injectable({ providedIn: 'root' })
export class StorageService {

  getLastInput(): LastInput {
    return { con: '62', no: '', ...this.read<Partial<LastInput>>(LAST_INPUT_KEY, {}) };
  }

  setLastInput(input: LastInput): boolean {
    return this.write(LAST_INPUT_KEY, input);
  }

  getContacts(): SavedContact[] {
    const contacts = this.read<SavedContact[]>(CONTACTS_KEY, []);
    return Array.isArray(contacts) ? contacts : [];
  }

  setContacts(contacts: SavedContact[]): boolean {
    return this.write(CONTACTS_KEY, contacts);
  }

  private read<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) ?? fallback : fallback;
    } catch {
      return fallback;
    }
  }

  private write(key: string, value: unknown): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }
}
