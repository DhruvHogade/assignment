"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { validateSignupForm } from '@/lib/validators';

export default function SignupPage() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [errors, setErrors] = useState<Record<string, string>>({});
    const [loading, setLoading] = useState(false);
    const { signup } = useAuth();
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setErrors({});

        const validationErrors = validateSignupForm({ name, email, password, confirmPassword });
        if (validationErrors.length > 0) {
            const errorMap: Record<string, string> = {};
            validationErrors.forEach(err => {
                errorMap[err.field] = err.message;
            });
            setErrors(errorMap);
            return;
        }

        setLoading(true);
        try {
            await signup(name, email, password);
            router.push('/dashboard');
        } catch (error) {
            setErrors({ submit: error instanceof Error ? error.message : 'Signup failed' });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '48px 24px'
        }}>
            <div style={{ width: '100%', maxWidth: 440 }}>
                <div className="animate-fade-in" style={{ textAlign: 'center', marginBottom: 40 }}>
                    <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: 12, marginBottom: 32 }}>
                        <div style={{
                            width: 52,
                            height: 52,
                            borderRadius: 14,
                            background: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            boxShadow: '0 8px 30px rgba(99, 102, 241, 0.4)'
                        }}>
                            <svg style={{ width: 30, height: 30, color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                            </svg>
                        </div>
                        <span className="gradient-text" style={{ fontSize: 28, fontWeight: 700 }}>TaskFlow</span>
                    </Link>
                    <h1 style={{ fontSize: 32, fontWeight: 700, color: 'white', marginBottom: 8 }}>Create an account</h1>
                    <p style={{ color: '#94a3b8', fontSize: 16 }}>Start managing your tasks effectively</p>
                </div>

                <div className="glass-card animate-slide-up" style={{ padding: 36 }}>
                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
                        <div>
                            <label htmlFor="name" className="input-label">Full Name</label>
                            <input
                                id="name"
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="input-field"
                                placeholder="John Doe"
                                autoComplete="name"
                            />
                            {errors.name && <p className="input-error">{errors.name}</p>}
                        </div>

                        <div>
                            <label htmlFor="email" className="input-label">Email</label>
                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="input-field"
                                placeholder="you@example.com"
                                autoComplete="email"
                            />
                            {errors.email && <p className="input-error">{errors.email}</p>}
                        </div>

                        <div>
                            <label htmlFor="password" className="input-label">Password</label>
                            <input
                                id="password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="input-field"
                                placeholder="••••••••"
                                autoComplete="new-password"
                            />
                            {errors.password && <p className="input-error">{errors.password}</p>}
                        </div>

                        <div>
                            <label htmlFor="confirmPassword" className="input-label">Confirm Password</label>
                            <input
                                id="confirmPassword"
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="input-field"
                                placeholder="••••••••"
                                autoComplete="new-password"
                            />
                            {errors.confirmPassword && <p className="input-error">{errors.confirmPassword}</p>}
                        </div>

                        {errors.submit && (
                            <div style={{
                                padding: 14,
                                borderRadius: 12,
                                background: 'rgba(239, 68, 68, 0.1)',
                                border: '1px solid rgba(239, 68, 68, 0.3)',
                                color: '#f87171',
                                fontSize: 14
                            }}>
                                {errors.submit}
                            </div>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary"
                            style={{ width: '100%', marginTop: 8 }}
                        >
                            {loading ? (
                                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                                    <svg style={{ width: 20, height: 20, animation: 'spin 1s linear infinite' }} fill="none" viewBox="0 0 24 24">
                                        <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                        <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                    </svg>
                                    Creating account...
                                </span>
                            ) : 'Create Account'}
                        </button>
                    </form>

                    <div style={{ marginTop: 28, textAlign: 'center' }}>
                        <p style={{ color: '#94a3b8' }}>
                            Already have an account?{' '}
                            <Link href="/login" style={{ color: '#a5b4fc', fontWeight: 600, transition: 'color 0.3s' }}>
                                Sign in
                            </Link>
                        </p>
                    </div>
                </div>
            </div>

            <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
        </div>
    );
}
