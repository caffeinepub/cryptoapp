import { CryptoDashboard } from './components/CryptoDashboard';
import { AddCryptoForm } from './components/AddCryptoForm';
import { Toaster } from '@/components/ui/sonner';
import { TrendingUp } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-background">
      <Toaster />
      
      {/* Header */}
      <header className="border-b border-border/50 bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-gold-500 to-gold-600 shadow-lg">
              <TrendingUp className="w-6 h-6 text-navy-900" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground tracking-tight">CryptoTracker</h1>
              <p className="text-sm text-muted-foreground">Professional Cryptocurrency Portfolio</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="space-y-8">
          {/* Add Crypto Form Section */}
          <section>
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-foreground mb-1">Add Cryptocurrency</h2>
              <p className="text-muted-foreground">Track a new cryptocurrency in your portfolio</p>
            </div>
            <AddCryptoForm />
          </section>

          {/* Dashboard Section */}
          <section>
            <div className="mb-4">
              <h2 className="text-2xl font-semibold text-foreground mb-1">Your Portfolio</h2>
              <p className="text-muted-foreground">Monitor your cryptocurrency holdings</p>
            </div>
            <CryptoDashboard />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border/50 mt-16 bg-card/30">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <p>© {new Date().getFullYear()} CryptoTracker. All rights reserved.</p>
            <p>
              Built with <span className="text-gold-500">♥</span> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  typeof window !== 'undefined' ? window.location.hostname : 'cryptotracker-app'
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gold-500 hover:text-gold-400 transition-colors font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
