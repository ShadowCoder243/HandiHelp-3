import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';
import { Handshake } from 'lucide-react';
import type { PartnerType } from '@shared/schema';

export default function PartnerLogin() {
  const [, setLocation] = useLocation();
  const { setUser } = useApp();
  const { toast } = useToast();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [partnerType, setPartnerType] = useState<PartnerType | ''>('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      const user = users.find(
        (u: any) =>
          u.email === email &&
          u.password === password &&
          u.userType === 'partner' &&
          u.partnerType === partnerType
      );

      if (user) {
        setUser(user);
        toast({
          title: 'Connexion réussie',
          description: `Bienvenue ${user.name} !`,
        });
        setLocation('/dashboard/partner');
      } else {
        toast({
          title: 'Erreur de connexion',
          description: 'Identifiants incorrects',
          variant: 'destructive',
        });
      }
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-partner-purple/5 to-background">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <div className="w-12 h-12 rounded-full bg-partner-purple/10 flex items-center justify-center mx-auto mb-2">
            <Handshake className="h-6 w-6 text-partner-purple" />
          </div>
          <CardTitle className="text-2xl font-bold font-[Poppins]">Espace Partenaire</CardTitle>
          <CardDescription>Connectez-vous à votre portail partenaire</CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="partnerType">Type de partenaire</Label>
              <Select value={partnerType} onValueChange={(value) => setPartnerType(value as PartnerType)} required>
                <SelectTrigger id="partnerType" data-testid="select-partner-type">
                  <SelectValue placeholder="Sélectionnez votre profil" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="association">Association</SelectItem>
                  <SelectItem value="entreprise">Entreprise</SelectItem>
                  <SelectItem value="particulier">Particulier bienfaiteur</SelectItem>
                  <SelectItem value="institution">Institution publique</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email professionnel</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@votre-organisation.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                disabled={loading}
                data-testid="input-email"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Mot de passe</Label>
              <Input
                id="password"
                type="password"
                placeholder="Votre mot de passe sécurisé"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
                data-testid="input-password"
              />
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full bg-partner-purple hover:bg-partner-purple/90"
              disabled={loading}
              data-testid="button-login"
            >
              {loading ? 'Connexion...' : "Accéder à l'espace partenaire"}
            </Button>

            <div className="text-sm text-center space-y-2">
              <p className="text-muted-foreground">
                Première visite ?{' '}
                <Link href="/register/partner" className="text-partner-purple hover:underline font-medium">
                  Devenir partenaire
                </Link>
              </p>
              <p className="text-muted-foreground">
                Vous êtes une personne handicapée ?{' '}
                <Link href="/login/handicapped" className="text-primary hover:underline font-medium">
                  Connexion bénéficiaire
                </Link>
              </p>
            </div>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
