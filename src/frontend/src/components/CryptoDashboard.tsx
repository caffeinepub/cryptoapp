import { useGetAllCoins } from '../hooks/useQueries';
import { CryptoCard } from './CryptoCard';
import { Loader2, TrendingUp } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

export function CryptoDashboard() {
  const { data: coins, isLoading, error } = useGetAllCoins();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-gold-500" />
          <p className="text-muted-foreground">Loading cryptocurrencies...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <Alert variant="destructive">
        <AlertTitle>Error</AlertTitle>
        <AlertDescription>
          Failed to load cryptocurrencies. Please try again later.
        </AlertDescription>
      </Alert>
    );
  }

  if (!coins || coins.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 px-4">
        <div className="flex items-center justify-center w-16 h-16 rounded-full bg-muted/50 mb-4">
          <TrendingUp className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold text-foreground mb-2">No Cryptocurrencies Yet</h3>
        <p className="text-muted-foreground text-center max-w-md">
          Start tracking your portfolio by adding your first cryptocurrency above.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {coins.map((coin) => (
        <CryptoCard key={coin.symbol} coin={coin} />
      ))}
    </div>
  );
}
