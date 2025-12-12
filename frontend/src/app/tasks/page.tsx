"use client";

import { useState, useEffect, useCallback } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import TaskCard from '@/components/TaskCard';
import TaskModal from '@/components/TaskModal';
import DeleteConfirmModal from '@/components/DeleteConfirmModal';
import { useAuth } from '@/context/AuthContext';
import { tasksApi, Task, CreateTaskInput } from '@/lib/api';

export default function TasksPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [priorityFilter, setPriorityFilter] = useState('');
    const [modalOpen, setModalOpen] = useState(false);
    const [editingTask, setEditingTask] = useState<Task | null>(null);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [taskToDelete, setTaskToDelete] = useState<string | null>(null);
    const [deleteLoading, setDeleteLoading] = useState(false);
    const { token } = useAuth();

    const fetchTasks = useCallback(async () => {
        if (!token) return;
        setLoading(true);
        try {
            const params: Record<string, string> = { limit: '50' };
            if (search) params.search = search;
            if (statusFilter) params.status = statusFilter;
            if (priorityFilter) params.priority = priorityFilter;

            const response = await tasksApi.getAll(token, params);
            setTasks(response.data);
        } catch (error) {
            console.error('Failed to fetch tasks:', error);
        } finally {
            setLoading(false);
        }
    }, [token, search, statusFilter, priorityFilter]);

    useEffect(() => {
        const debounce = setTimeout(() => {
            fetchTasks();
        }, 300);
        return () => clearTimeout(debounce);
    }, [fetchTasks]);

    const handleCreateTask = async (taskData: CreateTaskInput) => {
        if (!token) return;
        await tasksApi.create(token, taskData);
        fetchTasks();
    };

    const handleUpdateTask = async (taskData: CreateTaskInput) => {
        if (!token || !editingTask) return;
        await tasksApi.update(token, editingTask._id, taskData);
        fetchTasks();
        setEditingTask(null);
    };

    const handleDeleteTask = async () => {
        if (!token || !taskToDelete) return;
        setDeleteLoading(true);
        try {
            await tasksApi.delete(token, taskToDelete);
            fetchTasks();
            setDeleteModalOpen(false);
            setTaskToDelete(null);
        } catch (error) {
            console.error('Failed to delete task:', error);
        } finally {
            setDeleteLoading(false);
        }
    };

    const handleStatusChange = async (taskId: string, status: Task['status']) => {
        if (!token) return;
        try {
            await tasksApi.update(token, taskId, { status });
            setTasks(tasks.map(t => t._id === taskId ? { ...t, status } : t));
        } catch (error) {
            console.error('Failed to update status:', error);
        }
    };

    const openEditModal = (task: Task) => {
        setEditingTask(task);
        setModalOpen(true);
    };

    const openDeleteModal = (taskId: string) => {
        setTaskToDelete(taskId);
        setDeleteModalOpen(true);
    };

    const clearFilters = () => {
        setSearch('');
        setStatusFilter('');
        setPriorityFilter('');
    };

    const hasFilters = search || statusFilter || priorityFilter;

    return (
        <ProtectedRoute>
            <div className="min-h-screen flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
                    <Header title="Tasks" onMenuClick={() => setSidebarOpen(true)} />

                    <main className="flex-1 p-4 lg:p-6 space-y-6">
                        <div className="flex flex-col sm:flex-row gap-4 justify-between">
                            <div className="flex-1 flex flex-col sm:flex-row gap-3">
                                <div className="relative flex-1 max-w-md">
                                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-[#64748b]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    <input
                                        type="text"
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                        placeholder="Search tasks..."
                                        className="input-field pl-10"
                                    />
                                </div>

                                <select
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                    className="input-field max-w-[160px] cursor-pointer"
                                >
                                    <option value="">All Status</option>
                                    <option value="pending">Pending</option>
                                    <option value="in-progress">In Progress</option>
                                    <option value="completed">Completed</option>
                                </select>

                                <select
                                    value={priorityFilter}
                                    onChange={(e) => setPriorityFilter(e.target.value)}
                                    className="input-field max-w-[160px] cursor-pointer"
                                >
                                    <option value="">All Priority</option>
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>

                                {hasFilters && (
                                    <button
                                        onClick={clearFilters}
                                        className="btn-secondary px-4 whitespace-nowrap"
                                    >
                                        Clear Filters
                                    </button>
                                )}
                            </div>

                            <button
                                onClick={() => { setEditingTask(null); setModalOpen(true); }}
                                className="btn-primary flex items-center justify-center gap-2"
                            >
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                New Task
                            </button>
                        </div>

                        {loading ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[1, 2, 3, 4, 5, 6].map((i) => (
                                    <div key={i} className="glass-card p-5 space-y-4">
                                        <div className="h-6 bg-[#2d2d5a] rounded animate-pulse w-3/4" />
                                        <div className="h-4 bg-[#2d2d5a] rounded animate-pulse w-full" />
                                        <div className="flex gap-2">
                                            <div className="h-6 w-20 bg-[#2d2d5a] rounded-full animate-pulse" />
                                            <div className="h-6 w-16 bg-[#2d2d5a] rounded-full animate-pulse" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : tasks.length > 0 ? (
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {tasks.map((task) => (
                                    <TaskCard
                                        key={task._id}
                                        task={task}
                                        onEdit={openEditModal}
                                        onDelete={openDeleteModal}
                                        onStatusChange={handleStatusChange}
                                    />
                                ))}
                            </div>
                        ) : (
                            <div className="flex flex-col items-center justify-center py-16">
                                <svg className="w-24 h-24 text-[#2d2d5a] mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                                </svg>
                                <h3 className="text-xl font-semibold text-white mb-2">
                                    {hasFilters ? 'No tasks found' : 'No tasks yet'}
                                </h3>
                                <p className="text-[#64748b] mb-6">
                                    {hasFilters ? 'Try adjusting your filters' : 'Create your first task to get started'}
                                </p>
                                {!hasFilters && (
                                    <button
                                        onClick={() => { setEditingTask(null); setModalOpen(true); }}
                                        className="btn-primary"
                                    >
                                        Create Task
                                    </button>
                                )}
                            </div>
                        )}
                    </main>
                </div>
            </div>

            <TaskModal
                isOpen={modalOpen}
                onClose={() => { setModalOpen(false); setEditingTask(null); }}
                onSubmit={editingTask ? handleUpdateTask : handleCreateTask}
                task={editingTask}
            />

            <DeleteConfirmModal
                isOpen={deleteModalOpen}
                onClose={() => { setDeleteModalOpen(false); setTaskToDelete(null); }}
                onConfirm={handleDeleteTask}
                loading={deleteLoading}
            />
        </ProtectedRoute>
    );
}
