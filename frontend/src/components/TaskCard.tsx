"use client";

import { Task } from '@/lib/api';

interface TaskCardProps {
    task: Task;
    onEdit: (task: Task) => void;
    onDelete: (taskId: string) => void;
    onStatusChange: (taskId: string, status: Task['status']) => void;
}

const statusConfig = {
    'pending': { label: 'Pending', class: 'status-pending' },
    'in-progress': { label: 'In Progress', class: 'status-in-progress' },
    'completed': { label: 'Completed', class: 'status-completed' },
};

const priorityConfig = {
    'low': { label: 'Low', class: 'priority-low' },
    'medium': { label: 'Medium', class: 'priority-medium' },
    'high': { label: 'High', class: 'priority-high' },
};

export default function TaskCard({ task, onEdit, onDelete, onStatusChange }: TaskCardProps) {
    const status = statusConfig[task.status];
    const priority = priorityConfig[task.priority];

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
        });
    };

    return (
        <div className="glass-card p-5 animate-fade-in group">
            <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="font-semibold text-base-content text-lg line-clamp-2 transition-colors duration-200">{task.title}</h3>
                <div className="flex items-center gap-2 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    <button
                        onClick={() => onEdit(task)}
                        className="p-2 rounded-lg hover:bg-primary/20 text-primary transition-colors"
                        title="Edit task"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                        </svg>
                    </button>
                    <button
                        onClick={() => onDelete(task._id)}
                        className="p-2 rounded-lg hover:bg-error/20 text-error transition-colors"
                        title="Delete task"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                    </button>
                </div>
            </div>

            {task.description && (
                <p className="text-base-content/70 text-sm mb-4 line-clamp-2">{task.description}</p>
            )}

            <div className="flex flex-wrap items-center gap-2 mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.class}`}>
                    {status.label}
                </span>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${priority.class}`}>
                    {priority.label}
                </span>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-base-content/10">
                <div className="flex items-center gap-2 text-xs text-base-content/60">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span>{formatDate(task.createdAt)}</span>
                </div>

                <select
                    value={task.status}
                    onChange={(e) => onStatusChange(task._id, e.target.value as Task['status'])}
                    className="text-xs px-3 py-1.5 rounded-lg bg-base-200 border border-base-content/10 text-base-content focus:outline-none focus:border-primary cursor-pointer hover:bg-base-300 transition-colors"
                >
                    <option value="pending">Pending</option>
                    <option value="in-progress">In Progress</option>
                    <option value="completed">Completed</option>
                </select>
            </div>
        </div>
    );
}
