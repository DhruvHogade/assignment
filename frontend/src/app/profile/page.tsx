"use client";

import { useState } from 'react';
import ProtectedRoute from '@/components/ProtectedRoute';
import Sidebar from '@/components/Sidebar';
import Header from '@/components/Header';
import ThemeSelector from '@/components/ThemeSelector';
import { useAuth } from '@/context/AuthContext';
import { usersApi } from '@/lib/api';
import { validateName, validateEmail, validatePassword } from '@/lib/validators';

export default function ProfilePage() {
    const [sidebarOpen, setSidebarOpen] = useState(false);
    const { user, token, updateUser } = useAuth();

    const [profileForm, setProfileForm] = useState({
        name: user?.name || '',
        email: user?.email || '',
    });
    const [passwordForm, setPasswordForm] = useState({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
    });

    const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
    const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
    const [profileLoading, setProfileLoading] = useState(false);
    const [passwordLoading, setPasswordLoading] = useState(false);
    const [profileSuccess, setProfileSuccess] = useState('');
    const [passwordSuccess, setPasswordSuccess] = useState('');

    const handleProfileSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setProfileErrors({});
        setProfileSuccess('');

        const errors: Record<string, string> = {};
        const nameError = validateName(profileForm.name);
        if (nameError) errors.name = nameError;
        const emailError = validateEmail(profileForm.email);
        if (emailError) errors.email = emailError;

        if (Object.keys(errors).length > 0) {
            setProfileErrors(errors);
            return;
        }

        setProfileLoading(true);
        try {
            if (!token) return;
            const response = await usersApi.updateProfile(token, {
                name: profileForm.name,
                email: profileForm.email,
            });
            updateUser(response.user);
            setProfileSuccess('Profile updated successfully!');
            setTimeout(() => setProfileSuccess(''), 3000);
        } catch (error) {
            setProfileErrors({ submit: error instanceof Error ? error.message : 'Failed to update profile' });
        } finally {
            setProfileLoading(false);
        }
    };

    const handlePasswordSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordErrors({});
        setPasswordSuccess('');

        const errors: Record<string, string> = {};
        if (!passwordForm.currentPassword) errors.currentPassword = 'Current password is required';
        const passwordError = validatePassword(passwordForm.newPassword);
        if (passwordError) errors.newPassword = passwordError;
        if (passwordForm.newPassword !== passwordForm.confirmPassword) {
            errors.confirmPassword = 'Passwords do not match';
        }

        if (Object.keys(errors).length > 0) {
            setPasswordErrors(errors);
            return;
        }

        setPasswordLoading(true);
        try {
            if (!token) return;
            await usersApi.updatePassword(token, passwordForm.currentPassword, passwordForm.newPassword);
            setPasswordSuccess('Password updated successfully!');
            setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' });
            setTimeout(() => setPasswordSuccess(''), 3000);
        } catch (error) {
            setPasswordErrors({ submit: error instanceof Error ? error.message : 'Failed to update password' });
        } finally {
            setPasswordLoading(false);
        }
    };

    const formatDate = (dateString?: string) => {
        if (!dateString) return 'N/A';
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });
    };

    return (
        <ProtectedRoute>
            <div className="min-h-screen flex">
                <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

                <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
                    <Header title="Profile" onMenuClick={() => setSidebarOpen(true)} />

                    <main className="flex-1 p-4 lg:p-6 space-y-6">
                        <div className="glass-card p-6 animate-fade-in">
                            <div className="flex items-center gap-6">
                                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-primary-content text-3xl font-bold shadow-lg">
                                    {user?.name?.charAt(0).toUpperCase() || 'U'}
                                </div>
                                <div>
                                    <h2 className="text-2xl font-bold text-base-content">{user?.name}</h2>
                                    <p className="text-base-content/70">{user?.email}</p>
                                    <p className="text-sm text-base-content/60 mt-1">Member since {formatDate(user?.createdAt)}</p>
                                </div>
                            </div>
                        </div>

                        <div className="grid lg:grid-cols-2 gap-6">
                            <div className="glass-card p-6 animate-slide-up">
                                <h3 className="text-lg font-semibold text-base-content mb-6">Update Profile</h3>

                                <form onSubmit={handleProfileSubmit} className="space-y-5">
                                    <div>
                                        <label htmlFor="name" className="input-label">Full Name</label>
                                        <input
                                            id="name"
                                            type="text"
                                            value={profileForm.name}
                                            onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                                            className="input-field"
                                            placeholder="John Doe"
                                        />
                                        {profileErrors.name && <p className="input-error">{profileErrors.name}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="email" className="input-label">Email</label>
                                        <input
                                            id="email"
                                            type="email"
                                            value={profileForm.email}
                                            onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                                            className="input-field"
                                            placeholder="you@example.com"
                                        />
                                        {profileErrors.email && <p className="input-error">{profileErrors.email}</p>}
                                    </div>

                                    {profileErrors.submit && (
                                        <div className="p-3 rounded-lg bg-error/10 border border-error/30 text-error text-sm">
                                            {profileErrors.submit}
                                        </div>
                                    )}

                                    {profileSuccess && (
                                        <div className="p-3 rounded-lg bg-success/10 border border-success/30 text-success text-sm">
                                            {profileSuccess}
                                        </div>
                                    )}

                                    <button type="submit" disabled={profileLoading} className="btn-primary w-full">
                                        {profileLoading ? 'Updating...' : 'Update Profile'}
                                    </button>
                                </form>
                            </div>

                            <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
                                <h3 className="text-lg font-semibold text-base-content mb-6">Change Password</h3>

                                <form onSubmit={handlePasswordSubmit} className="space-y-5">
                                    <div>
                                        <label htmlFor="currentPassword" className="input-label">Current Password</label>
                                        <input
                                            id="currentPassword"
                                            type="password"
                                            value={passwordForm.currentPassword}
                                            onChange={(e) => setPasswordForm({ ...passwordForm, currentPassword: e.target.value })}
                                            className="input-field"
                                            placeholder="••••••••"
                                        />
                                        {passwordErrors.currentPassword && <p className="input-error">{passwordErrors.currentPassword}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="newPassword" className="input-label">New Password</label>
                                        <input
                                            id="newPassword"
                                            type="password"
                                            value={passwordForm.newPassword}
                                            onChange={(e) => setPasswordForm({ ...passwordForm, newPassword: e.target.value })}
                                            className="input-field"
                                            placeholder="••••••••"
                                        />
                                        {passwordErrors.newPassword && <p className="input-error">{passwordErrors.newPassword}</p>}
                                    </div>

                                    <div>
                                        <label htmlFor="confirmPassword" className="input-label">Confirm New Password</label>
                                        <input
                                            id="confirmPassword"
                                            type="password"
                                            value={passwordForm.confirmPassword}
                                            onChange={(e) => setPasswordForm({ ...passwordForm, confirmPassword: e.target.value })}
                                            className="input-field"
                                            placeholder="••••••••"
                                        />
                                        {passwordErrors.confirmPassword && <p className="input-error">{passwordErrors.confirmPassword}</p>}
                                    </div>

                                    {passwordErrors.submit && (
                                        <div className="p-3 rounded-lg bg-error/10 border border-error/30 text-error text-sm">
                                            {passwordErrors.submit}
                                        </div>
                                    )}

                                    {passwordSuccess && (
                                        <div className="p-3 rounded-lg bg-success/10 border border-success/30 text-success text-sm">
                                            {passwordSuccess}
                                        </div>
                                    )}

                                    <button type="submit" disabled={passwordLoading} className="btn-primary w-full">
                                        {passwordLoading ? 'Updating...' : 'Change Password'}
                                    </button>
                                </form>
                            </div>
                        </div>

                        <div className="glass-card p-6 animate-slide-up" style={{ animationDelay: '0.2s' }}>
                            <h3 className="text-lg font-semibold text-base-content mb-4">Appearance</h3>
                            <p className="text-base-content/70 text-sm mb-4">
                                Choose a theme that suits your preference. Your selection will be saved automatically.
                            </p>
                            <div className="max-w-sm">
                                <label className="input-label mb-2">Theme</label>
                                <ThemeSelector />
                            </div>
                        </div>
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
