import { type Coin } from '../backend';
import { Card, CardContent } from '@/components/ui/card';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface CryptoCardProps {
  coin: Coin;
}

export function CryptoCard({ coin }: CryptoCardProps) {
  const isPositive = coin.change24h >= 0;
  const changeColor = isPositive ? 'text-success' : 'text-destructive';
  const changeBgColor = isPositive ? 'bg-success/10' : 'bg-destructive/10';

  return (
    <Card className="overflow-hidden hover:shadow-lg transition-all duration-300 border-border/50 bg-card/80 backdrop-blur-sm">
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-gold-500 to-gold-600 flex items-center justify-center shadow-md">
              <img
                src="/assets/generated/crypto-icon.dim_256x256.png"
                alt={coin.name}
                className="w-8 h-8 object-contain"
              />
            </div>
            <div>
              <h3 className="font-bold text-lg text-foreground">{coin.name}</h3>
              <p className="text-sm text-muted-foreground font-mono">{coin.symbol}</p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <p className="text-sm text-muted-foreground mb-1">Current Price</p>
            <p className="text-2xl font-bold text-foreground font-mono">
              ${coin.currentPrice.toLocaleString('en-US', {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
              })}
            </p>
          </div>

          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${changeBgColor}`}>
            {isPositive ? (
              <TrendingUp className={`w-4 h-4 ${changeColor}`} />
            ) : (
              <TrendingDown className={`w-4 h-4 ${changeColor}`} />
            )}
            <span className={`font-semibold ${changeColor}`}>
              {isPositive ? '+' : ''}
              {coin.change24h.toFixed(2)}%
            </span>
            <span className="text-xs text-muted-foreground ml-auto">24h</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
