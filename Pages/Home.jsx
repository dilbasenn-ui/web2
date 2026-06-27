// Pages/Home.jsx

window.Home = function Home() {
    const [tasks, setTasks] = React.useState([]);
    const [editingTask, setEditingTask] = React.useState(null);

    // İlk yüklemede verileri getir
    React.useEffect(() => {
        const savedTasks = window.StorageInterface.getTasks();
        setTasks(savedTasks);
    }, []);

    // Görevler değiştiğinde kaydet
    React.useEffect(() => {
        window.StorageInterface.saveTasks(tasks);
    }, [tasks]);

    // EKLE İŞLEMİ
    const handleAddTask = (newTaskData) => {
        const newTask = {
            id: window.StorageInterface.generateId(),
            ...newTaskData,
            createdAt: new Date().toISOString()
        };
        setTasks([newTask, ...tasks]);
    };

    // GÜNCELLEME İŞLEMİ (Edit)
    const handleUpdateTask = (updatedTask) => {
        setTasks(tasks.map(t => t.id === updatedTask.id ? updatedTask : t));
        setEditingTask(null);
    };

    // GÜNCELLEME İŞLEMİ (Toggle Status)
    const handleToggleTask = (taskId) => {
        setTasks(tasks.map(t => 
            t.id === taskId ? { ...t, completed: !t.completed } : t
        ));
    };

    // SİLME İŞLEMİ
    const handleDeleteTask = (taskId) => {
        if(window.confirm('Bu görevi silmek istediğinize emin misiniz?')) {
            setTasks(tasks.filter(t => t.id !== taskId));
            if (editingTask && editingTask.id === taskId) {
                setEditingTask(null);
            }
        }
    };

    const handleEditClick = (task) => {
        setEditingTask(task);
        // Sayfanın en üstüne kaydır
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    // İstatistikler
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.completed).length;
    const progress = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            {/* Header */}
            <header className="mb-10 text-center">
                <h1 className="text-4xl md:text-5xl font-extrabold mb-4 tracking-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Proje Yönetim</span> Merkezi
                </h1>
                <p className="text-slate-400 text-lg">Eğitim programı çıktısı olarak hazırlanmış modern React uygulaması</p>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Sol Kolon - Form ve Durum */}
                <div className="lg:col-span-1">
                    <window.TaskForm 
                        onAddTask={handleAddTask} 
                        editingTask={editingTask}
                        onUpdateTask={handleUpdateTask}
                        onCancelEdit={() => setEditingTask(null)}
                    />
                    
                    {/* İlerleme Durumu */}
                    <div className="glass-panel rounded-2xl p-6">
                        <h3 className="font-semibold text-lg mb-4 text-white">İlerleme Durumu</h3>
                        <div className="flex justify-between text-sm text-slate-300 mb-2">
                            <span>{completedTasks} tamamlandı</span>
                            <span>{totalTasks} toplam</span>
                        </div>
                        <div className="w-full bg-slate-800 rounded-full h-3">
                            <div 
                                className="bg-gradient-to-r from-primary to-secondary h-3 rounded-full transition-all duration-500 ease-out"
                                style={{ width: `${progress}%` }}
                            ></div>
                        </div>
                        <p className="text-right text-xs mt-2 text-slate-400">% {progress} Tamamlanma Oranı</p>
                    </div>
                </div>

                {/* Sağ Kolon - LİSTELEME İŞLEMİ */}
                <div className="lg:col-span-2">
                    <div className="bg-slate-900/40 backdrop-blur-xl rounded-3xl p-6 md:p-8 border border-white/5 shadow-2xl">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-2xl font-bold text-white">Görevlerim</h2>
                        </div>
                        <window.TaskList 
                            tasks={tasks} 
                            onToggle={handleToggleTask}
                            onDelete={handleDeleteTask}
                            onEdit={handleEditClick}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
