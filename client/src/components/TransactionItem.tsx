import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowDownLeft, ArrowUpRight, ArrowLeftRight, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import type { Transaction } from '@shared/schema';

interface TransactionItemProps {
  transaction: Transaction;
  onViewDetails?: (transaction: Transaction) => void;
}

const typeConfig = {
  donation: {
    icon: ArrowDownLeft,
    color: 'text-success-green',
    label: 'Don reçu',
  },
  receipt: {
    icon: ArrowUpRight,
    color: 'text-primary',
    label: 'Reçu',
  },
  transfer: {
    icon: ArrowLeftRight,
    color: 'text-partner-purple',
    label: 'Transfert',
  },
};

const statusConfig = {
  pending: { color: 'bg-urgency-medium', label: 'En cours' },
  success: { color: 'bg-success-green', label: 'Réussi' },
  failed: { color: 'bg-destructive', label: 'Échoué' },
};

export function TransactionItem({ transaction, onViewDetails }: TransactionItemProps) {
  const typeStyle = typeConfig[transaction.type];
  const statusStyle = statusConfig[transaction.status];
  const Icon = typeStyle.icon;

  return (
    <Card className="hover-elevate" data-testid={`transaction-${transaction.id}`}>
      <CardContent className="p-4">
        <div className="flex items-center gap-4">
          <div className={`p-2 rounded-lg bg-card ${typeStyle.color}`}>
            <Icon className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2 mb-1">
              <p className="font-medium truncate">{typeStyle.label}</p>
              <p className="font-semibold whitespace-nowrap">
                {transaction.amount > 0 ? '+' : ''}
                {transaction.amount} {transaction.currency}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span className="truncate">{transaction.counterparty}</span>
              <span>•</span>
              <span className="whitespace-nowrap">
                {format(new Date(transaction.createdAt), 'dd MMM yyyy', { locale: fr })}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge className={statusStyle.color}>
              {statusStyle.label}
            </Badge>
            {transaction.hederaTransactionId && onViewDetails && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => onViewDetails(transaction)}
                aria-label="Voir sur HashScan"
                data-testid="button-view-hashscan"
                className="h-8 w-8"
              >
                <ExternalLink className="h-4 w-4" />
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
