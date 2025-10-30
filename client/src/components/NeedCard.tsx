import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Edit, Trash2, Heart, MapPin } from 'lucide-react';
import type { Need, UserType } from '@shared/schema';

interface NeedCardProps {
  need: Need;
  userType: UserType;
  onEdit?: (need: Need) => void;
  onDelete?: (need: Need) => void;
  onSupport?: (need: Need) => void;
  onFavorite?: (need: Need) => void;
}

const urgencyConfig = {
  low: { color: 'bg-urgency-low text-white', label: 'Faible' },
  medium: { color: 'bg-urgency-medium text-white', label: 'Moyen' },
  high: { color: 'bg-urgency-high text-white', label: 'Élevé' },
  critical: { color: 'bg-urgency-critical text-white animate-pulse', label: 'Critique' },
};

const statusConfig = {
  pending: { color: 'bg-muted text-muted-foreground', label: 'En attente' },
  in_progress: { color: 'bg-urgency-medium text-white', label: 'En cours' },
  fulfilled: { color: 'bg-success-green text-white', label: 'Satisfait' },
};

export function NeedCard({ need, userType, onEdit, onDelete, onSupport, onFavorite }: NeedCardProps) {
  const progress = (need.amountRaised / need.amountNeeded) * 100;
  const urgencyStyle = urgencyConfig[need.urgency];
  const statusStyle = statusConfig[need.status];

  return (
    <Card className="hover-elevate" data-testid={`need-card-${need.id}`}>
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="text-lg line-clamp-2">{need.title}</CardTitle>
          <Badge className={urgencyStyle.color} data-testid="badge-urgency">
            {urgencyStyle.label}
          </Badge>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{need.location}</span>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-muted-foreground line-clamp-3">{need.description}</p>

        <div className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium">
              {need.amountRaised}€ / {need.amountNeeded}€
            </span>
            <Badge variant="outline" className={statusStyle.color}>
              {statusStyle.label}
            </Badge>
          </div>
          <Progress value={progress} className="h-2" data-testid="progress-need" />
          <p className="text-xs text-muted-foreground text-right">{progress.toFixed(0)}% collecté</p>
        </div>
      </CardContent>

      <CardFooter className="flex gap-2">
        {userType === 'handicapped' ? (
          <>
            {onEdit && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(need)}
                className="flex-1"
                data-testid="button-edit-need"
              >
                <Edit className="h-4 w-4 mr-2" />
                Modifier
              </Button>
            )}
            {onDelete && (
              <Button
                variant="destructive"
                size="sm"
                onClick={() => onDelete(need)}
                data-testid="button-delete-need"
              >
                <Trash2 className="h-4 w-4" />
              </Button>
            )}
          </>
        ) : (
          <>
            {onSupport && (
              <Button
                size="sm"
                onClick={() => onSupport(need)}
                className="flex-1 bg-partner-purple text-white border-partner-purple"
                data-testid="button-support-need"
                disabled={need.status === 'fulfilled'}
              >
                Soutenir
              </Button>
            )}
            {onFavorite && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onFavorite(need)}
                data-testid="button-favorite-need"
              >
                <Heart className="h-4 w-4" />
              </Button>
            )}
          </>
        )}
      </CardFooter>
    </Card>
  );
}
