// Storage utility for Style Sense-AI
const STORAGE_KEY = 'style_sense_user';
const HISTORY_KEY = 'style_sense_history';
const WARDROBE_KEY = 'style_sense_wardrobe';

const Storage = {
    // User management
    saveUser(user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    },

    getStoredUser() {
        const user = localStorage.getItem(STORAGE_KEY);
        return user ? JSON.parse(user) : null;
    },

    clearUser() {
        localStorage.removeItem(STORAGE_KEY);
    },

    // Outfit history
    saveOutfit(outfit) {
        const history = this.getHistory();
        const newHistory = [outfit, ...history];
        localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
        return newHistory;
    },

    getHistory() {
        const history = localStorage.getItem(HISTORY_KEY);
        return history ? JSON.parse(history) : [];
    },

    clearHistory() {
        localStorage.removeItem(HISTORY_KEY);
    },

    // Wardrobe management
    saveWardrobeItem(item) {
        const wardrobe = this.getWardrobe();
        const newWardrobe = [item, ...wardrobe];
        localStorage.setItem(WARDROBE_KEY, JSON.stringify(newWardrobe));
        return newWardrobe;
    },

    getWardrobe() {
        const wardrobe = localStorage.getItem(WARDROBE_KEY);
        return wardrobe ? JSON.parse(wardrobe) : [];
    },

    deleteWardrobeItem(id) {
        const wardrobe = this.getWardrobe();
        const newWardrobe = wardrobe.filter(item => item.id !== id);
        localStorage.setItem(WARDROBE_KEY, JSON.stringify(newWardrobe));
        return newWardrobe;
    },

    clearWardrobe() {
        localStorage.removeItem(WARDROBE_KEY);
    }
};
