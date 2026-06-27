// Components/TaskForm.jsx

window.TaskForm = function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {
    const [title, setTitle] = React.useState('');
    const [description, setDescription] = React.useState('');

    React.useEffect(() => {
        if (editingTask) {
            setTitle(editingTask.title);
            setDescription(editingTask.description);
        } else {
            setTitle('');
            setDescription('');
        }
    }, [editingTask]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!title.trim()) return;

        if (editingTask) {
            onUpdateTask({ ...editingTask, title, description });
        } else {
            onAddTask({ title, description, completed: false });
        }
        
        setTitle('');
        setDescription('');
    };

    return (
        <form onSubmit={handleSubmit} className="glass-panel p-6 rounded-2xl shadow-2xl mb-8 transition-all duration-300">
            <h2 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                {editingTask ? 'Görevi Güncelle' : 'Yeni Görev Ekle'}
            </h2>
            <div className="space-y-4">
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Görev Başlığı</label>
                    <input 
                        type="text" 
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Örn: Proje raporunu hazırla"
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        required
                    />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Detaylar (Opsiyonel)</label>
                    <textarea 
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Görev detaylarını buraya yazabilirsiniz..."
                        className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all h-24 resize-none"
                    />
                </div>
                <div className="flex gap-3 pt-2">
                    <button 
                        type="submit" 
                        className="flex-1 bg-gradient-to-r from-primary to-secondary hover:from-indigo-500 hover:to-fuchsia-500 text-white font-semibold py-3 px-6 rounded-lg shadow-lg hover:shadow-primary/30 transition-all transform hover:-translate-y-0.5"
                    >
                        {editingTask ? (
                            <><i className="fas fa-save mr-2"></i>Güncelle</>
                        ) : (
                            <><i className="fas fa-plus mr-2"></i>Ekle</>
                        )}
                    </button>
                    {editingTask && (
                        <button 
                            type="button" 
                            onClick={onCancelEdit}
                            className="bg-slate-700 hover:bg-slate-600 text-white font-semibold py-3 px-6 rounded-lg transition-all"
                        >
                            İptal
                        </button>
                    )}
                </div>
            </div>
        </form>
    );
};
