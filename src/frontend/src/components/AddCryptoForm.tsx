import { useState } from 'react';
import { useAddCoin } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent } from '@/components/ui/card';
import { toast } from 'sonner';
import { Loader2, Plus } from 'lucide-react';

export function AddCryptoForm() {
  const [name, setName] = useState('');
  const [symbol, setSymbol] = useState('');
  const [currentPrice, setCurrentPrice] = useState('');
  const [change24h, setChange24h] = useState('');

  const addCoinMutation = useAddCoin();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!name.trim() || !symbol.trim() || !currentPrice || !change24h) {
      toast.error('All fields are required');
      return;
    }

    const price = parseFloat(currentPrice);
    const change = parseFloat(change24h);

    if (isNaN(price) || price <= 0) {
      toast.error('Please enter a valid price');
      return;
    }

    if (isNaN(change)) {
      toast.error('Please enter a valid 24h change percentage');
      return;
    }

    try {
      await addCoinMutation.mutateAsync({
        name: name.trim(),
        symbol: symbol.trim().toUpperCase(),
        currentPrice: price,
        change24h: change,
      });

      // Reset form
      setName('');
      setSymbol('');
      setCurrentPrice('');
      setChange24h('');

      toast.success('Cryptocurrency added successfully!');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to add cryptocurrency');
    }
  };

  return (
    <Card className="border-border/50 bg-card/80 backdrop-blur-sm">
      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">
                Coin Name
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="Bitcoin"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-background/50"
                disabled={addCoinMutation.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="symbol" className="text-foreground">
                Symbol
              </Label>
              <Input
                id="symbol"
                type="text"
                placeholder="BTC"
                value={symbol}
                onChange={(e) => setSymbol(e.target.value)}
                className="bg-background/50 font-mono"
                disabled={addCoinMutation.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="price" className="text-foreground">
                Current Price ($)
              </Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                placeholder="50000.00"
                value={currentPrice}
                onChange={(e) => setCurrentPrice(e.target.value)}
                className="bg-background/50 font-mono"
                disabled={addCoinMutation.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="change" className="text-foreground">
                24h Change (%)
              </Label>
              <Input
                id="change"
                type="number"
                step="0.01"
                placeholder="5.25"
                value={change24h}
                onChange={(e) => setChange24h(e.target.value)}
                className="bg-background/50 font-mono"
                disabled={addCoinMutation.isPending}
              />
            </div>
          </div>

          <Button
            type="submit"
            disabled={addCoinMutation.isPending}
            className="w-full md:w-auto bg-gold-500 hover:bg-gold-600 text-navy-900 font-semibold"
          >
            {addCoinMutation.isPending ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Adding...
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Add Cryptocurrency
              </>
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}
