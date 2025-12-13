"use client";

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { useAuth } from '@/context/AuthContext';
import { tasksApi, TaskStats } from '@/lib/api';
import Link from 'next/link';
import TranslatedText from '@/components/TranslatedText';

export default function DashboardPage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const [stats, setStats] = useState<TaskStats | null>(null);
    const [loading, setLoading] = useState(true);
    const { user, token } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            if (!token) return;
            try {
                const response = await tasksApi.getStats(token);
                setStats(response.data);
            } catch (error) {
                console.error('Failed to fetch stats:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [token]);

    const statCards = [
        {
            label: 'Total Tasks',
            value: stats?.total || 0,
            icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2',
            gradient: 'from-[#6366f1] to-[#4f46e5]'
        },
        {
            label: 'Pending',
            value: stats?.pending || 0,
            icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z',
            gradient: 'from-[#f59e0b] to-[#d97706]'
        },
        {
            label: 'In Progress',
            value: stats?.['in-progress'] || 0,
            icon: 'M13 10V3L4 14h7v7l9-11h-7z',
            gradient: 'from-[#22d3ee] to-[#0891b2]'
        },
        {
            label: 'Completed',
            value: stats?.completed || 0,
            icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
            gradient: 'from-[#10b981] to-[#059669]'
        },
    ];

    return (
        <ProtectedRoute>
            <div className="min-h-screen flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <div className="flex-1 flex flex-col min-h-screen lg:ml-0 bg-base-100 transition-colors duration-300">
                    <Header title="Dashboard" onMenuClick={() => setSidebarOpen(true)} />

                    <main className="flex-1 p-4 lg:p-6 space-y-6">
                        <div className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-base-content mb-2">
                                <TranslatedText>Welcome back</TranslatedText>, {user?.name?.split(' ')[0]}! 👋
                            </h2>
                            <p className="text-base-content/70">
                                <TranslatedText>Here is an overview of your tasks</TranslatedText>
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {statCards.map((card, index) => (
                                <div
                                    key={card.label}
                                    className="glass-card p-6 animate-slide-up"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center shadow-lg`}>
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
                                            </svg>
                                        </div>
                                    </div>
                                    <div>
                                        {loading ? (
                                            <div className="h-8 w-16 bg-base-content/10 rounded animate-pulse"></div>
                                        ) : (
                                            <p className="text-3xl font-bold text-base-content">{card.value}</p>
                                        )}
                                        <p className="text-sm text-base-content/60 mt-1">{card.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            <div className="glass-card p-6">
                                <h3 className="text-lg font-semibold text-base-content mb-4">
                                    <TranslatedText>Quick Actions</TranslatedText>
                                </h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <Link
                                        href="/tasks"
                                        className="flex items-center gap-3 p-4 rounded-xl bg-base-200/50 hover:bg-base-200 hover:shadow-md border border-base-content/5 hover:border-primary/20 transition-all duration-300 group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-content transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-base-content">
                                                <TranslatedText>New Task</TranslatedText>
                                            </p>
                                            <p className="text-xs text-base-content/60">
                                                <TranslatedText>Create a task</TranslatedText>
                                            </p>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/tasks"
                                        className="flex items-center gap-3 p-4 rounded-xl bg-base-200/50 hover:bg-base-200 hover:shadow-md border border-base-content/5 hover:border-info/20 transition-all duration-300 group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-info/20 flex items-center justify-center text-info group-hover:bg-info group-hover:text-info-content transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-base-content">View All</p>
                                            <p className="text-xs text-base-content/60">See all tasks</p>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-3 p-4 rounded-xl bg-base-200/50 hover:bg-base-200 hover:shadow-md border border-base-content/5 hover:border-success/20 transition-all duration-300 group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-success/20 flex items-center justify-center text-success group-hover:bg-success group-hover:text-success-content transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-base-content">Profile</p>
                                            <p className="text-xs text-base-content/60">Edit settings</p>
                                        </div>
                                    </Link>

                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-base-200/50 hover:bg-base-200 hover:shadow-md border border-base-content/5 hover:border-warning/20 transition-all duration-300 group cursor-pointer">
                                        <div className="w-10 h-10 rounded-lg bg-warning/20 flex items-center justify-center text-warning group-hover:bg-warning group-hover:text-warning-content transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-base-content">Analytics</p>
                                            <p className="text-xs text-base-content/60">Coming soon</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-card p-6">
                                <h3 className="text-lg font-semibold text-base-content mb-4">
                                    <TranslatedText>Progress Overview</TranslatedText>
                                </h3>
                                <div className="space-y-4">
                                    {!loading && stats && stats.total > 0 ? (
                                        <>
                                            <div>
                                                <div className="flex justify-between text-sm mb-2">
                                                    <span className="text-base-content/70">Completion Rate</span>
                                                    <span className="text-base-content font-medium">
                                                        {Math.round((stats.completed / stats.total) * 100)}%
                                                    </span>
                                                </div>
                                                <div className="h-3 bg-base-200 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-success to-accent rounded-full transition-all duration-500"
                                                        style={{ width: `${(stats.completed / stats.total) * 100}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-4 mt-6">
                                                <div className="text-center p-3 rounded-lg bg-warning/10 border border-warning/20">
                                                    <p className="text-2xl font-bold text-warning">{stats.pending}</p>
                                                    <p className="text-xs text-base-content/60">Pending</p>
                                                </div>
                                                <div className="text-center p-3 rounded-lg bg-info/10 border border-info/20">
                                                    <p className="text-2xl font-bold text-info">{stats['in-progress']}</p>
                                                    <p className="text-xs text-base-content/60">In Progress</p>
                                                </div>
                                                <div className="text-center p-3 rounded-lg bg-success/10 border border-success/20">
                                                    <p className="text-2xl font-bold text-success">{stats.completed}</p>
                                                    <p className="text-xs text-base-content/60">Completed</p>
                                                </div>
                                            </div>
                                        </>
                                    ) : !loading ? (
                                        <div className="text-center py-8">
                                            <svg className="w-16 h-16 mx-auto text-base-content/20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                            <p className="text-base-content/60">No tasks yet</p>
                                            <Link href="/tasks" className="text-primary text-sm hover:underline">Create your first task</Link>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="h-3 bg-base-content/10 rounded-full animate-pulse" />
                                            <div className="grid grid-cols-3 gap-4">
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className="h-16 bg-base-content/10 rounded-lg animate-pulse" />
                                                ))}
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
