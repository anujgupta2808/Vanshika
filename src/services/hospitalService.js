import { loadFromStorage, saveToStorage } from '../utils/storage';

/**
 * Frontend service abstraction for Vanshika Hospital Management System.
 * Currently backed by browser LocalStorage for demonstration;
 * replace method bodies with fetch/axios calls when integrating a backend API.
 */
export const hospitalService = {
  getCollection(key, fallback) {
    return loadFromStorage(key, fallback);
  },
  saveCollection(key, data) {
    saveToStorage(key, data);
  },
};
