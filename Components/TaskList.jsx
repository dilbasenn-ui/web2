// Components/TaskList.jsx

window.TaskList = function TaskList({ tasks, onToggle, onDelete, onEdit }) {
    if (tasks.length === 0) {
        return (
            <div className="glass-panel rounded-2xl p-10 text-center flex flex-col items-center justify-center text-slate-400">
                <div className="w-20 h-20 bg-slate-800/50 rounded-full flex items-center justify-center mb-4">
                    <i className="fas fa-clipboard-list text-3xl text-slate-500"></i>
                </div>
                <h3 className="text-xl font-medium text-white mb-2">Henüz görev yok</h3>
                <p>Yeni bir görev ekleyerek güne başlayın.</p>
            </div>
        );
    }

    const activeTasks = tasks.filter(t => !t.completed);
    const completedTasks = tasks.filter(t => t.completed);

    return (
        <div className="space-y-6">
            <div>
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                    <i className="fas fa-clock"></i> Devam Edenler ({activeTasks.length})
                </h3>
                {activeTasks.map(task => (
                    <window.TaskItem 
                        key={task.id} 
                        task={task} 
                        onToggle={onToggle} 
                        onDelete={onDelete} 
                        onEdit={onEdit} 
                    />
                ))}
            </div>

            {completedTasks.length > 0 && (
                <div>
                    <h3 className="text-sm font-semibold text-secondary uppercase tracking-wider mb-4 flex items-center gap-2 mt-8">
                        <i className="fas fa-check-circle"></i> Tamamlananlar ({completedTasks.length})
                    </h3>
                    {completedTasks.map(task => (
                        <window.TaskItem 
                            key={task.id} 
                            task={task} 
                            onToggle={onToggle} 
                            onDelete={onDelete} 
                            onEdit={onEdit} 
                        />
                    ))}
                </div>
            )}
        </div>
    );
};
