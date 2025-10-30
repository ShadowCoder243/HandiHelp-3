import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';
import { Building2 } from 'lucide-react';
import type { User, PartnerType } from '@shared/schema';

export default function PartnerRegister() {
  const [, setLocation] = useLocation();
  const { setUser } = useApp();
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    partnerType: '' as PartnerType | '',
    location: '',
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: 'Erreur',
        description: 'Les mots de passe ne correspondent pas',
        variant: 'destructive',
      });
      setLoading(false);
      return;
    }

    try {
      const users = JSON.parse(localStorage.getItem('users') || '[]');
      
      if (users.find((u: any) => u.email === formData.email)) {
        toast({
          title: 'Erreur',
          description: 'Un compte existe déjà avec cet email',
          variant: 'destructive',
        });
        setLoading(false);
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        email: formData.email,
        password: formData.password,
        userType: 'partner',
        partnerType: formData.partnerType as PartnerType,
        name: formData.name,
        location: formData.location,
        hbarBalance: 500,
        trustScore: 50,
        createdAt: new Date().toISOString(),
      };

      users.push(newUser);
      localStorage.setItem('users', JSON.stringify(users));
      setUser(newUser);

      toast({
        title: 'Inscription réussie',
        description: `Bienvenue ${newUser.name} !`,
      });
      setLocation('/dashboard/partner');
    } catch (error) {
      toast({
        title: 'Erreur',
        description: 'Une erreur est survenue lors de l\'inscription',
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
            <Building2 className="h-6 w-6 text-partner-purple" />
          </div>
          <CardTitle className="text-2xl font-bold font-[Poppins]">Devenir partenaire</CardTitle>
          <CardDescription>Rejoignez notre réseau de solidarité</CardDescription>
        </CardHeader>

        <form onSubmit={handleSubmit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="partnerType">Type de partenaire</Label>
              <Select
                value={formData.partnerType}
                onValueChange={(value) => setFormData({ ...formData, partnerType: value as PartnerType })}
                required
              >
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
              <Label htmlFor="name">Nom de l'organisation / Nom complet</Label>
              <Input
                id="name"
                placeholder="Association Solidarité"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                disabled={loading}
                data-testid="input-name"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email professionnel</Label>
              <Input
                id="email"
                type="email"
                placeholder="contact@organisation.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                disabled={loading}
                data-testid="input-email"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="password">Mot de passe</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  required
                  minLength={6}
                  disabled={loading}
                  data-testid="input-password"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirmer</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                  required
                  minLength={6}
                  disabled={loading}
                  data-testid="input-confirm-password"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="location">Ville / Région</Label>
              <Input
                id="location"
                placeholder="Lyon, France"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                required
                disabled={loading}
                data-testid="input-location"
              />
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <Button
              type="submit"
              className="w-full bg-partner-purple hover:bg-partner-purple/90"
              disabled={loading}
              data-testid="button-register"
            >
              {loading ? 'Inscription...' : 'Créer mon compte partenaire'}
            </Button>

            <p className="text-sm text-center text-muted-foreground">
              Déjà inscrit ?{' '}
              <Link href="/login/partner" className="text-partner-purple hover:underline font-medium">
                Se connecter
              </Link>
            </p>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
