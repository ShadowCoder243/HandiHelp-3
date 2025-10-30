import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Share2, Trophy } from 'lucide-react';
import type { NFT } from '@shared/schema';

interface NFTBadgeProps {
  nft: NFT;
  onShare?: (nft: NFT) => void;
  onVerify?: (nft: NFT) => void;
}

const rarityConfig = {
  common: {
    gradient: 'from-gray-400 to-gray-500',
    border: 'border-gray-400',
    label: 'Commun',
  },
  rare: {
    gradient: 'from-blue-400 to-blue-600',
    border: 'border-blue-400',
    label: 'Rare',
  },
  epic: {
    gradient: 'from-purple-400 to-purple-600',
    border: 'border-purple-400',
    label: 'Épique',
  },
  legendary: {
    gradient: 'from-yellow-400 via-orange-500 to-red-500',
    border: 'border-yellow-400 shadow-lg shadow-yellow-500/50',
    label: 'Légendaire',
  },
};

export function NFTBadge({ nft, onShare, onVerify }: NFTBadgeProps) {
  const rarityStyle = rarityConfig[nft.rarity];

  return (
    <Card
      className={`overflow-hidden hover-elevate border-2 ${rarityStyle.border}`}
      data-testid={`nft-badge-${nft.id}`}
    >
      <div className={`h-2 bg-gradient-to-r ${rarityStyle.gradient}`} />
      
      <CardContent className="p-4 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h4 className="font-semibold line-clamp-1">{nft.name}</h4>
            <Badge variant="outline" className="mt-1">
              {rarityStyle.label}
            </Badge>
          </div>
          <div className="w-16 h-16 rounded-lg bg-gradient-to-br from-primary/20 to-partner-purple/20 flex items-center justify-center">
            <Trophy className="h-8 w-8 text-primary" />
          </div>
        </div>

        <p className="text-xs text-muted-foreground line-clamp-2">{nft.description}</p>

        {nft.attributes && nft.attributes.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {nft.attributes.slice(0, 3).map((attr, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {attr.trait_type}: {attr.value}
              </Badge>
            ))}
          </div>
        )}

        <div className="flex gap-2 pt-2">
          {onVerify && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onVerify(nft)}
              className="flex-1"
              data-testid="button-verify-nft"
            >
              <ExternalLink className="h-3 w-3 mr-1" />
              Vérifier
            </Button>
          )}
          {onShare && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onShare(nft)}
              data-testid="button-share-nft"
            >
              <Share2 className="h-3 w-3" />
            </Button>
          )}
        </div>

        <p className="text-xs text-muted-foreground">
          Token ID: {nft.tokenId.slice(0, 8)}...
        </p>
      </CardContent>
    </Card>
  );
}
