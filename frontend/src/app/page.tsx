"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import Link from 'next/link';
import LanguageSelector from '@/components/LanguageSelector';
import TranslatedText from '@/components/TranslatedText';

export default function Home() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && user) {
      router.push('/dashboard');
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 48, height: 48, border: '4px solid #6366f1', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh' }}>
      <header className="glass" style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: '16px 24px',
      }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: 'linear-gradient(135deg, #6366f1 0%, #22d3ee 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 4px 20px rgba(99, 102, 241, 0.4)'
            }}>
              <svg style={{ width: 26, height: 26, color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="gradient-text" style={{ fontSize: 24, fontWeight: 700 }}>TaskFlow</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <LanguageSelector />
            <Link href="/login" className="btn-secondary">
              Login
            </Link>
            <Link href="/signup" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main style={{ paddingTop: 100 }}>
        <section style={{ maxWidth: 1280, margin: '0 auto', padding: '80px 24px' }}>
          <div className="animate-fade-in" style={{ textAlign: 'center', maxWidth: 900, margin: '0 auto' }}>
            <div style={{
              display: 'inline-block',
              padding: '8px 20px',
              background: 'rgba(99, 102, 241, 0.1)',
              border: '1px solid rgba(99, 102, 241, 0.3)',
              borderRadius: 999,
              marginBottom: 32,
              fontSize: 14,
              fontWeight: 500,
              color: '#a5b4fc'
            }}>
              <TranslatedText>Productivity Reimagined</TranslatedText>
            </div>

            <h1 style={{
              fontSize: 'clamp(40px, 8vw, 72px)',
              fontWeight: 800,
              lineHeight: 1.1,
              marginBottom: 24,
              letterSpacing: '-0.02em'
            }}>
              <TranslatedText as="span" style={{ color: 'white' }}>Manage Tasks</TranslatedText>
              <br />
              <TranslatedText as="span" style={{ color: 'white' }}>with </TranslatedText>
              <TranslatedText as="span" className="gradient-text">Elegance</TranslatedText>
            </h1>

            <p style={{
              fontSize: 'clamp(16px, 2vw, 20px)',
              color: '#94a3b8',
              marginBottom: 48,
              maxWidth: 640,
              margin: '0 auto 48px',
              lineHeight: 1.7
            }}>
              <TranslatedText>Experience a modern, intuitive task management platform designed for peak productivity. Stay organized, track progress, and achieve your goals with style.</TranslatedText>
            </p>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center' }}>
              <Link href="/signup" className="btn-primary" style={{ fontSize: 17, padding: '18px 36px' }}>
                Start Free Today
                <svg style={{ width: 20, height: 20, marginLeft: 8 }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/login" className="btn-secondary" style={{ fontSize: 17, padding: '18px 36px' }}>
                Sign In
              </Link>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px 80px' }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: 24
          }}>
            <div className="glass-card animate-slide-up" style={{ padding: 32, textAlign: 'center' }}>
              <div style={{
                width: 72,
                height: 72,
                margin: '0 auto 24px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(99, 102, 241, 0.3)'
              }}>
                <svg style={{ width: 36, height: 36, color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 12 }}>Task Management</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>Create, organize, and track your tasks with ease. Set priorities and due dates to stay on top.</p>
            </div>

            <div className="glass-card animate-slide-up" style={{ padding: 32, textAlign: 'center', animationDelay: '0.1s' }}>
              <div style={{
                width: 72,
                height: 72,
                margin: '0 auto 24px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #22d3ee 0%, #0891b2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(34, 211, 238, 0.3)'
              }}>
                <svg style={{ width: 36, height: 36, color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 12 }}>Secure Auth</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>Your data is protected with JWT authentication and encrypted passwords using bcrypt.</p>
            </div>

            <div className="glass-card animate-slide-up" style={{ padding: 32, textAlign: 'center', animationDelay: '0.2s' }}>
              <div style={{
                width: 72,
                height: 72,
                margin: '0 auto 24px',
                borderRadius: 20,
                background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 8px 30px rgba(16, 185, 129, 0.3)'
              }}>
                <svg style={{ width: 36, height: 36, color: 'white' }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 style={{ fontSize: 22, fontWeight: 700, color: 'white', marginBottom: 12 }}>Progress Tracking</h3>
              <p style={{ color: '#94a3b8', lineHeight: 1.6 }}>Visualize your progress with an intuitive dashboard showing real-time statistics.</p>
            </div>
          </div>
        </section>

        <section style={{ maxWidth: 1280, margin: '0 auto', padding: '40px 24px 100px' }}>
          <div className="glass-card" style={{ padding: '48px 32px', textAlign: 'center' }}>
            <h2 style={{ fontSize: 32, fontWeight: 700, color: 'white', marginBottom: 16 }}>
              Ready to boost your productivity?
            </h2>
            <p style={{ color: '#94a3b8', marginBottom: 32, fontSize: 18 }}>
              Join thousands of users who have transformed how they manage tasks.
            </p>
            <Link href="/signup" className="btn-primary" style={{ fontSize: 17, padding: '18px 40px' }}>
              Get Started for Free
            </Link>
          </div>
        </section>
      </main>

      <footer style={{ borderTop: '1px solid rgba(99, 102, 241, 0.1)', padding: 32 }}>
        <div style={{ maxWidth: 1280, margin: '0 auto', textAlign: 'center', color: '#64748b' }}>
          <p>&copy; 2024 TaskFlow. Built with Next.js, TailwindCSS & Node.js.</p>
        </div>
      </footer>

      <style jsx global>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
