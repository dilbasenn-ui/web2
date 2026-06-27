// Components/TaskItem.jsx

window.TaskItem = function TaskItem({ task, onToggle, onDelete, onEdit }) {
    return (
        <div className={`glass-panel rounded-xl p-5 mb-4 transition-all duration-300 transform hover:-translate-y-1 hover:shadow-xl ${task.completed ? 'opacity-60 grayscale-[50%]' : ''}`}>
            <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-4 flex-1 cursor-pointer" onClick={() => onToggle(task.id)}>
                    <div className="mt-1">
                        <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.completed ? 'bg-secondary border-secondary' : 'border-slate-500 hover:border-primary'}`}>
                            {task.completed && <i className="fas fa-check text-white text-xs"></i>}
                        </div>
                    </div>
                    <div className="flex-1">
                        <h3 className={`text-lg font-semibold transition-colors ${task.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                            {task.title}
                        </h3>
                        {task.description && (
                            <p className={`text-sm mt-1 ${task.completed ? 'text-slate-500' : 'text-slate-300'}`}>
                                {task.description}
                            </p>
                        )}
                    </div>
                </div>
                <div className="flex gap-2">
                    <button 
                        onClick={() => onEdit(task)}
                        className="w-10 h-10 rounded-lg bg-slate-800/50 hover:bg-primary/20 text-slate-300 hover:text-primary transition-all flex items-center justify-center"
                        title="Düzenle"
                    >
                        <i className="fas fa-edit"></i>
                    </button>
                    <button 
                        onClick={() => onDelete(task.id)}
                        className="w-10 h-10 rounded-lg bg-slate-800/50 hover:bg-red-500/20 text-slate-300 hover:text-red-500 transition-all flex items-center justify-center"
                        title="Sil"
                    >
                        <i className="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        </div>
    );
};
