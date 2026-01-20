/**
 * Local Storage Wrapper
 * Implements window.storage interface as requested.
 */

const storage = {
    get: (key, defaultValue = null) => {
        try {
            const item = window.localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error(`Error reading key "${key}" from storage:`, error);
            return defaultValue;
        }
    },
    set: (key, value) => {
        try {
            window.localStorage.setItem(key, JSON.stringify(value));
        } catch (error) {
            console.error(`Error writing key "${key}" to storage:`, error);
        }
    },
    remove: (key) => {
        try {
            window.localStorage.removeItem(key);
        } catch (error) {
            console.error(`Error removing key "${key}" from storage:`, error);
        }
    },
    clear: () => {
        window.localStorage.clear();
    }
};

// Expose to window as requested
window.storage = storage;

export default storage;
