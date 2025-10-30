import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';
import { useNeeds } from '@/hooks/useNeeds';
import { StatCard } from '@/components/StatCard';
import { NeedCard } from '@/components/NeedCard';
import { NFTBadge } from '@/components/NFTBadge';
import { TransactionItem } from '@/components/TransactionItem';
import { Plus, LogOut, Wallet, Package, MessageSquare, Trophy } from 'lucide-react';
import type { Need, NFT, Transaction, NeedType, Urgency } from '@shared/schema';

export default function HandicappedDashboard() {
  const [, setLocation] = useLocation();
  const { user, logout } = useApp();
  const { toast } = useToast();
  const { needs, createNeed, deleteNeed } = useNeeds(user?.id);
  const [nfts, setNFTs] = useState<NFT[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newNeed, setNewNeed] = useState({
    title: '',
    description: '',
    needType: 'financial' as NeedType,
    amountNeeded: 0,
    urgency: 'medium' as Urgency,
    location: user?.location || '',
  });

  useEffect(() => {
    if (!user || user.userType !== 'handicapped') {
      setLocation('/login/handicapped');
      return;
    }
    
    loadUserData();
  }, [user]);

  const loadUserData = () => {
    const storedNFTs = JSON.parse(localStorage.getItem('nfts') || '[]');
    const userNFTs = storedNFTs.filter((nft: NFT) => nft.ownerId === user?.id);
    setNFTs(userNFTs);

    const storedTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const userTransactions = storedTransactions.filter((t: Transaction) => t.userId === user?.id);
    setTransactions(userTransactions.slice(0, 10));
  };

  const handleCreateNeed = () => {
    if (!user) return;

    const need: Need = {
      id: Date.now().toString(),
      userId: user.id,
      title: newNeed.title,
      description: newNeed.description,
      needType: newNeed.needType,
      amountNeeded: newNeed.amountNeeded,
      amountRaised: 0,
      currency: 'EUR',
      status: 'pending',
      urgency: newNeed.urgency,
      location: newNeed.location,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    createNeed(need);
    setIsCreateDialogOpen(false);
    setNewNeed({
      title: '',
      description: '',
      needType: 'financial',
      amountNeeded: 0,
      urgency: 'medium',
      location: user.location || '',
    });

    toast({
      title: 'Besoin créé',
      description: 'Votre besoin a été publié avec succès',
    });
  };

  const handleDeleteNeed = (need: Need) => {
    deleteNeed(need.id);
    toast({
      title: 'Besoin supprimé',
      description: 'Le besoin a été supprimé',
    });
  };

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const totalRaised = needs.reduce((sum, need) => sum + need.amountRaised, 0);
  const activeNeeds = needs.filter((n) => n.status !== 'fulfilled').length;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold font-[Poppins]">Mon Tableau de Bord</h1>
              <p className="text-sm text-muted-foreground">Bienvenue {user.name}</p>
            </div>
            <div className="flex items-center gap-3">
              <Link href="/">
                <Button variant="outline" size="sm">Accueil</Button>
              </Link>
              <Button variant="outline" size="sm" onClick={handleLogout} data-testid="button-logout">
                <LogOut className="h-4 w-4 mr-2" />
                Déconnexion
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-8">
          <StatCard
            title="Besoins actifs"
            value={activeNeeds}
            icon={Package}
            description={`${needs.length} total`}
          />
          <StatCard
            title="Montant collecté"
            value={`${totalRaised}€`}
            icon={Wallet}
            description="Sur tous vos besoins"
          />
          <StatCard
            title="Badges NFT"
            value={nfts.length}
            icon={Trophy}
            description="Récompenses obtenues"
          />
          <StatCard
            title="Score de confiance"
            value={`${user.trustScore}/100`}
            description="Vérifications actives"
          />
        </div>

        <Tabs defaultValue="needs" className="space-y-6">
          <TabsList>
            <TabsTrigger value="needs" data-testid="tab-needs">Mes Besoins</TabsTrigger>
            <TabsTrigger value="wallet" data-testid="tab-wallet">Portefeuille</TabsTrigger>
            <TabsTrigger value="nfts" data-testid="tab-nfts">Badges NFT</TabsTrigger>
            <TabsTrigger value="messages" data-testid="tab-messages">Messages</TabsTrigger>
          </TabsList>

          <TabsContent value="needs" className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold">Gestion des Besoins</h2>
              <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
                <DialogTrigger asChild>
                  <Button data-testid="button-create-need">
                    <Plus className="h-4 w-4 mr-2" />
                    Exprimer un besoin
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-2xl">
                  <DialogHeader>
                    <DialogTitle>Nouveau Besoin</DialogTitle>
                    <DialogDescription>
                      Décrivez votre besoin en détail pour recevoir l'aide adaptée
                    </DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid gap-2">
                      <Label htmlFor="title">Titre du besoin</Label>
                      <Input
                        id="title"
                        placeholder="Ex: Fauteuil roulant électrique"
                        value={newNeed.title}
                        onChange={(e) => setNewNeed({ ...newNeed, title: e.target.value })}
                        data-testid="input-need-title"
                      />
                    </div>
                    <div className="grid gap-2">
                      <Label htmlFor="description">Description</Label>
                      <Textarea
                        id="description"
                        placeholder="Décrivez votre besoin en détail..."
                        rows={4}
                        value={newNeed.description}
                        onChange={(e) => setNewNeed({ ...newNeed, description: e.target.value })}
                        data-testid="input-need-description"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="needType">Type de besoin</Label>
                        <Select
                          value={newNeed.needType}
                          onValueChange={(value) => setNewNeed({ ...newNeed, needType: value as NeedType })}
                        >
                          <SelectTrigger id="needType" data-testid="select-need-type">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="financial">Financier</SelectItem>
                            <SelectItem value="material">Matériel</SelectItem>
                            <SelectItem value="volunteer">Bénévolat</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="urgency">Urgence</Label>
                        <Select
                          value={newNeed.urgency}
                          onValueChange={(value) => setNewNeed({ ...newNeed, urgency: value as Urgency })}
                        >
                          <SelectTrigger id="urgency" data-testid="select-urgency">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="low">Faible</SelectItem>
                            <SelectItem value="medium">Moyen</SelectItem>
                            <SelectItem value="high">Élevé</SelectItem>
                            <SelectItem value="critical">Critique</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="grid gap-2">
                        <Label htmlFor="amount">Montant nécessaire (€)</Label>
                        <Input
                          id="amount"
                          type="number"
                          min="1"
                          value={newNeed.amountNeeded || ''}
                          onChange={(e) => setNewNeed({ ...newNeed, amountNeeded: Number(e.target.value) })}
                          data-testid="input-amount"
                        />
                      </div>
                      <div className="grid gap-2">
                        <Label htmlFor="location">Localisation</Label>
                        <Input
                          id="location"
                          value={newNeed.location}
                          onChange={(e) => setNewNeed({ ...newNeed, location: e.target.value })}
                          data-testid="input-location"
                        />
                      </div>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                      Annuler
                    </Button>
                    <Button onClick={handleCreateNeed} data-testid="button-submit-need">Publier le besoin</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>

            {needs.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Package className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Aucun besoin pour le moment</h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Commencez par exprimer votre premier besoin
                  </p>
                  <Button onClick={() => setIsCreateDialogOpen(true)} data-testid="button-first-need">
                    <Plus className="h-4 w-4 mr-2" />
                    Créer un besoin
                  </Button>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {needs.map((need) => (
                  <NeedCard
                    key={need.id}
                    need={need}
                    userType="handicapped"
                    onDelete={handleDeleteNeed}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="wallet" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Solde HBAR</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-4xl font-bold font-[Poppins]">{user.hbarBalance} HBAR</p>
                <p className="text-sm text-muted-foreground mt-2">≈ {(user.hbarBalance * 0.05).toFixed(2)} EUR</p>
              </CardContent>
            </Card>

            <h3 className="text-lg font-semibold">Historique des transactions</h3>
            {transactions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Wallet className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-sm text-muted-foreground">Aucune transaction pour le moment</p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {transactions.map((transaction) => (
                  <TransactionItem key={transaction.id} transaction={transaction} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="nfts" className="space-y-4">
            <h2 className="text-xl font-semibold">Mes Badges NFT</h2>
            {nfts.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Trophy className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Aucun badge pour le moment</h3>
                  <p className="text-sm text-muted-foreground">
                    Recevez des badges NFT en reconnaissance des dons reçus
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {nfts.map((nft) => (
                  <NFTBadge key={nft.id} nft={nft} />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="messages" className="space-y-4">
            <h2 className="text-xl font-semibold">Messagerie</h2>
            <Card>
              <CardContent className="py-12 text-center">
                <MessageSquare className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="font-semibold mb-2">Messagerie</h3>
                <p className="text-sm text-muted-foreground">
                  La messagerie sera disponible prochainement
                </p>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
