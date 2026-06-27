// Interfaces/storage.js
// LocalStorage işlemleri için yardımcı fonksiyonlar (Interface/Service katmanı)

window.StorageInterface = {
    TASKS_KEY: 'premium_tasks_v1',

    getTasks: function() {
        const tasks = localStorage.getItem(this.TASKS_KEY);
        return tasks ? JSON.parse(tasks) : [];
    },

    saveTasks: function(tasks) {
        localStorage.setItem(this.TASKS_KEY, JSON.stringify(tasks));
    },

    generateId: function() {
        return Date.now().toString(36) + Math.random().toString(36).substr(2);
    }
};
