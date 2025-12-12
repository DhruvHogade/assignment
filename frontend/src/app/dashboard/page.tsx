"use client";

import { useState, useEffect } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import { useAuth } from '@/context/AuthContext';
import { tasksApi, TaskStats } from '@/lib/api';
import Link from 'next/link';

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

                <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
                    <Header title="Dashboard" onMenuClick={() => setSidebarOpen(true)} />

                    <main className="flex-1 p-4 lg:p-6 space-y-6">
                        <div className="animate-fade-in">
                            <h2 className="text-2xl font-bold text-white mb-2">
                                Welcome back, {user?.name?.split(' ')[0]}! 👋
                            </h2>
                            <p className="text-[#94a3b8]">Here&apos;s an overview of your tasks</p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                            {statCards.map((card, index) => (
                                <div
                                    key={card.label}
                                    className="glass-card p-6 animate-slide-up"
                                    style={{ animationDelay: `${index * 0.1}s` }}
                                >
                                    <div className="flex items-center justify-between mb-4">
                                        <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${card.gradient} flex items-center justify-center`}>
                                            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={card.icon} />
                                            </svg>
                                        </div>
                                    </div>
                                    <div>
                                        {loading ? (
                                            <div className="h-8 w-16 bg-[#2d2d5a] rounded animate-pulse"></div>
                                        ) : (
                                            <p className="text-3xl font-bold text-white">{card.value}</p>
                                        )}
                                        <p className="text-sm text-[#94a3b8] mt-1">{card.label}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            <div className="glass-card p-6">
                                <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
                                <div className="grid grid-cols-2 gap-4">
                                    <Link
                                        href="/tasks"
                                        className="flex items-center gap-3 p-4 rounded-xl bg-[#1a1a2e] hover:bg-[#252550] transition-colors group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-[#6366f1]/20 flex items-center justify-center text-[#6366f1] group-hover:bg-[#6366f1] group-hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">New Task</p>
                                            <p className="text-xs text-[#64748b]">Create a task</p>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/tasks"
                                        className="flex items-center gap-3 p-4 rounded-xl bg-[#1a1a2e] hover:bg-[#252550] transition-colors group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-[#22d3ee]/20 flex items-center justify-center text-[#22d3ee] group-hover:bg-[#22d3ee] group-hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">View All</p>
                                            <p className="text-xs text-[#64748b]">See all tasks</p>
                                        </div>
                                    </Link>

                                    <Link
                                        href="/profile"
                                        className="flex items-center gap-3 p-4 rounded-xl bg-[#1a1a2e] hover:bg-[#252550] transition-colors group"
                                    >
                                        <div className="w-10 h-10 rounded-lg bg-[#10b981]/20 flex items-center justify-center text-[#10b981] group-hover:bg-[#10b981] group-hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">Profile</p>
                                            <p className="text-xs text-[#64748b]">Edit settings</p>
                                        </div>
                                    </Link>

                                    <div className="flex items-center gap-3 p-4 rounded-xl bg-[#1a1a2e] hover:bg-[#252550] transition-colors group cursor-pointer">
                                        <div className="w-10 h-10 rounded-lg bg-[#f59e0b]/20 flex items-center justify-center text-[#f59e0b] group-hover:bg-[#f59e0b] group-hover:text-white transition-colors">
                                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                            </svg>
                                        </div>
                                        <div>
                                            <p className="font-medium text-white">Analytics</p>
                                            <p className="text-xs text-[#64748b]">Coming soon</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="glass-card p-6">
                                <h3 className="text-lg font-semibold text-white mb-4">Progress Overview</h3>
                                <div className="space-y-4">
                                    {!loading && stats && stats.total > 0 ? (
                                        <>
                                            <div>
                                                <div className="flex justify-between text-sm mb-2">
                                                    <span className="text-[#94a3b8]">Completion Rate</span>
                                                    <span className="text-white font-medium">
                                                        {Math.round((stats.completed / stats.total) * 100)}%
                                                    </span>
                                                </div>
                                                <div className="h-3 bg-[#1a1a2e] rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-gradient-to-r from-[#10b981] to-[#22d3ee] rounded-full transition-all duration-500"
                                                        style={{ width: `${(stats.completed / stats.total) * 100}%` }}
                                                    />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-3 gap-4 mt-6">
                                                <div className="text-center p-3 rounded-lg bg-[#f59e0b]/10">
                                                    <p className="text-2xl font-bold text-[#f59e0b]">{stats.pending}</p>
                                                    <p className="text-xs text-[#94a3b8]">Pending</p>
                                                </div>
                                                <div className="text-center p-3 rounded-lg bg-[#6366f1]/10">
                                                    <p className="text-2xl font-bold text-[#6366f1]">{stats['in-progress']}</p>
                                                    <p className="text-xs text-[#94a3b8]">In Progress</p>
                                                </div>
                                                <div className="text-center p-3 rounded-lg bg-[#10b981]/10">
                                                    <p className="text-2xl font-bold text-[#10b981]">{stats.completed}</p>
                                                    <p className="text-xs text-[#94a3b8]">Completed</p>
                                                </div>
                                            </div>
                                        </>
                                    ) : !loading ? (
                                        <div className="text-center py-8">
                                            <svg className="w-16 h-16 mx-auto text-[#2d2d5a] mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                            </svg>
                                            <p className="text-[#64748b]">No tasks yet</p>
                                            <Link href="/tasks" className="text-[#6366f1] text-sm hover:underline">Create your first task</Link>
                                        </div>
                                    ) : (
                                        <div className="space-y-4">
                                            <div className="h-3 bg-[#2d2d5a] rounded-full animate-pulse" />
                                            <div className="grid grid-cols-3 gap-4">
                                                {[1, 2, 3].map((i) => (
                                                    <div key={i} className="h-16 bg-[#2d2d5a] rounded-lg animate-pulse" />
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
