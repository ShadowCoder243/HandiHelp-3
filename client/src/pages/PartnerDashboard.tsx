import { useState, useEffect } from 'react';
import { useLocation, Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useApp } from '@/contexts/AppContext';
import { useToast } from '@/hooks/use-toast';
import { StatCard } from '@/components/StatCard';
import { NeedCard } from '@/components/NeedCard';
import { NFTBadge } from '@/components/NFTBadge';
import { TransactionItem } from '@/components/TransactionItem';
import { Search, LogOut, TrendingUp, Users, Trophy, Heart } from 'lucide-react';
import type { Need, NFT, Transaction, Donation, Urgency } from '@shared/schema';

export default function PartnerDashboard() {
  const [, setLocation] = useLocation();
  const { user, logout } = useApp();
  const { toast } = useToast();
  const [allNeeds, setAllNeeds] = useState<Need[]>([]);
  const [filteredNeeds, setFilteredNeeds] = useState<Need[]>([]);
  const [myDonations, setMyDonations] = useState<Donation[]>([]);
  const [nfts, setNFTs] = useState<NFT[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [urgencyFilter, setUrgencyFilter] = useState<Urgency | 'all'>('all');
  const [selectedNeed, setSelectedNeed] = useState<Need | null>(null);
  const [donationAmount, setDonationAmount] = useState<number>(0);
  const [isDonationDialogOpen, setIsDonationDialogOpen] = useState(false);

  useEffect(() => {
    if (!user || user.userType !== 'partner') {
      setLocation('/login/partner');
      return;
    }
    
    loadData();
  }, [user]);

  useEffect(() => {
    filterNeeds();
  }, [searchTerm, urgencyFilter, allNeeds]);

  const loadData = () => {
    const storedNeeds = JSON.parse(localStorage.getItem('needs') || '[]');
    setAllNeeds(storedNeeds.filter((n: Need) => n.status !== 'fulfilled'));

    const storedDonations = JSON.parse(localStorage.getItem('donations') || '[]');
    const userDonations = storedDonations.filter((d: Donation) => d.fromUserId === user?.id);
    setMyDonations(userDonations);

    const storedNFTs = JSON.parse(localStorage.getItem('nfts') || '[]');
    const userNFTs = storedNFTs.filter((nft: NFT) => nft.ownerId === user?.id);
    setNFTs(userNFTs);

    const storedTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    const userTransactions = storedTransactions.filter((t: Transaction) => t.userId === user?.id);
    setTransactions(userTransactions.slice(0, 10));
  };

  const filterNeeds = () => {
    let filtered = [...allNeeds];

    if (searchTerm) {
      filtered = filtered.filter(
        (need) =>
          need.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          need.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
          need.location.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    if (urgencyFilter !== 'all') {
      filtered = filtered.filter((need) => need.urgency === urgencyFilter);
    }

    setFilteredNeeds(filtered);
  };

  const handleSupportNeed = (need: Need) => {
    setSelectedNeed(need);
    setDonationAmount(Math.min(100, need.amountNeeded - need.amountRaised));
    setIsDonationDialogOpen(true);
  };

  const handleSubmitDonation = () => {
    if (!user || !selectedNeed || donationAmount <= 0) return;

    const donation: Donation = {
      id: Date.now().toString(),
      fromUserId: user.id,
      toUserId: selectedNeed.userId,
      needId: selectedNeed.id,
      amount: donationAmount,
      currency: 'EUR',
      message: `Don de ${user.name}`,
      transactionId: `TX${Date.now()}`,
      status: 'success',
      createdAt: new Date().toISOString(),
    };

    const transaction: Transaction = {
      id: Date.now().toString(),
      userId: user.id,
      type: 'donation',
      amount: -donationAmount,
      currency: 'EUR',
      counterparty: selectedNeed.userId,
      status: 'success',
      hederaTransactionId: `0.0.${Date.now()}`,
      createdAt: new Date().toISOString(),
    };

    const storedDonations = JSON.parse(localStorage.getItem('donations') || '[]');
    storedDonations.push(donation);
    localStorage.setItem('donations', JSON.stringify(storedDonations));

    const storedTransactions = JSON.parse(localStorage.getItem('transactions') || '[]');
    storedTransactions.push(transaction);
    localStorage.setItem('transactions', JSON.stringify(storedTransactions));

    const storedNeeds = JSON.parse(localStorage.getItem('needs') || '[]');
    const needIndex = storedNeeds.findIndex((n: Need) => n.id === selectedNeed.id);
    if (needIndex !== -1) {
      storedNeeds[needIndex].amountRaised += donationAmount;
      if (storedNeeds[needIndex].amountRaised >= storedNeeds[needIndex].amountNeeded) {
        storedNeeds[needIndex].status = 'fulfilled';
      } else {
        storedNeeds[needIndex].status = 'in_progress';
      }
      localStorage.setItem('needs', JSON.stringify(storedNeeds));
    }

    if (myDonations.length % 3 === 0) {
      const nft: NFT = {
        id: Date.now().toString(),
        tokenId: `NFT${Date.now()}`,
        ownerId: user.id,
        name: `Partenaire Généreux`,
        description: `Badge pour ${myDonations.length + 1} dons effectués`,
        image: 'trophy',
        rarity: myDonations.length < 10 ? 'common' : myDonations.length < 25 ? 'rare' : 'epic',
        attributes: [
          { trait_type: 'Dons', value: myDonations.length + 1 },
          { trait_type: 'Montant total', value: myDonations.reduce((sum, d) => sum + d.amount, 0) + donationAmount },
        ],
        mintedAt: new Date().toISOString(),
      };

      const storedNFTs = JSON.parse(localStorage.getItem('nfts') || '[]');
      storedNFTs.push(nft);
      localStorage.setItem('nfts', JSON.stringify(storedNFTs));
    }

    loadData();
    setIsDonationDialogOpen(false);
    setSelectedNeed(null);
    setDonationAmount(0);

    toast({
      title: 'Don effectué',
      description: `Votre don de ${donationAmount}€ a été enregistré sur la blockchain`,
    });
  };

  const handleLogout = () => {
    logout();
    setLocation('/');
  };

  const totalDonated = myDonations.reduce((sum, d) => sum + d.amount, 0);
  const peopleHelped = new Set(myDonations.map((d) => d.toUserId)).size;

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold font-[Poppins] text-partner-purple">Espace Partenaire</h1>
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
            title="Montant donné"
            value={`${totalDonated}€`}
            icon={Heart}
            description="Total de vos contributions"
          />
          <StatCard
            title="Personnes aidées"
            value={peopleHelped}
            icon={Users}
            description={`${myDonations.length} dons effectués`}
          />
          <StatCard
            title="Badges obtenus"
            value={nfts.length}
            icon={Trophy}
            description="Récompenses blockchain"
          />
          <StatCard
            title="Score de confiance"
            value={`${user.trustScore}/100`}
            icon={TrendingUp}
            description="Impact communautaire"
          />
        </div>

        <Tabs defaultValue="discover" className="space-y-6">
          <TabsList>
            <TabsTrigger value="discover" data-testid="tab-discover">Découvrir</TabsTrigger>
            <TabsTrigger value="contributions" data-testid="tab-contributions">Mes Contributions</TabsTrigger>
            <TabsTrigger value="nfts" data-testid="tab-nfts">Badges NFT</TabsTrigger>
            <TabsTrigger value="impact" data-testid="tab-impact">Impact</TabsTrigger>
          </TabsList>

          <TabsContent value="discover" className="space-y-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Rechercher un besoin..."
                  className="pl-10"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-search"
                />
              </div>
              <Select value={urgencyFilter} onValueChange={(value) => setUrgencyFilter(value as Urgency | 'all')}>
                <SelectTrigger className="w-full md:w-48" data-testid="select-urgency-filter">
                  <SelectValue placeholder="Urgence" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Toutes les urgences</SelectItem>
                  <SelectItem value="critical">Critique</SelectItem>
                  <SelectItem value="high">Élevé</SelectItem>
                  <SelectItem value="medium">Moyen</SelectItem>
                  <SelectItem value="low">Faible</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {filteredNeeds.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Aucun besoin trouvé</h3>
                  <p className="text-sm text-muted-foreground">
                    {searchTerm || urgencyFilter !== 'all'
                      ? 'Essayez de modifier vos filtres'
                      : 'Aucun besoin actif pour le moment'}
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredNeeds.map((need) => (
                  <NeedCard
                    key={need.id}
                    need={need}
                    userType="partner"
                    onSupport={handleSupportNeed}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="contributions" className="space-y-4">
            <h2 className="text-xl font-semibold">Historique de mes dons</h2>
            {transactions.length === 0 ? (
              <Card>
                <CardContent className="py-12 text-center">
                  <Heart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <h3 className="font-semibold mb-2">Aucune contribution pour le moment</h3>
                  <p className="text-sm text-muted-foreground">
                    Commencez à soutenir des personnes dans le besoin
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="space-y-2">
                {transactions.map((transaction) => (
                  <TransactionItem
                    key={transaction.id}
                    transaction={transaction}
                    onViewDetails={(t) => {
                      window.open(`https://hashscan.io/testnet/transaction/${t.hederaTransactionId}`, '_blank');
                    }}
                  />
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
                    Recevez des badges NFT en reconnaissance de vos contributions
                  </p>
                </CardContent>
              </Card>
            ) : (
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {nfts.map((nft) => (
                  <NFTBadge
                    key={nft.id}
                    nft={nft}
                    onVerify={(nft) => {
                      window.open(`https://hashscan.io/testnet/token/${nft.tokenId}`, '_blank');
                    }}
                  />
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="impact" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle>Votre Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Montant total donné</h4>
                  <p className="text-3xl font-bold font-[Poppins] text-partner-purple">{totalDonated}€</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Personnes aidées</h4>
                  <p className="text-3xl font-bold font-[Poppins]">{peopleHelped}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Nombre de dons</h4>
                  <p className="text-3xl font-bold font-[Poppins]">{myDonations.length}</p>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-muted-foreground mb-2">Score de confiance</h4>
                  <p className="text-3xl font-bold font-[Poppins]">{user.trustScore}/100</p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>

      <Dialog open={isDonationDialogOpen} onOpenChange={setIsDonationDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Effectuer un don</DialogTitle>
            <DialogDescription>
              Soutenez {selectedNeed?.title}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Besoin</Label>
              <p className="text-sm">{selectedNeed?.description}</p>
            </div>
            <div className="space-y-2">
              <Label>Progression actuelle</Label>
              <p className="text-sm text-muted-foreground">
                {selectedNeed?.amountRaised}€ / {selectedNeed?.amountNeeded}€
              </p>
            </div>
            <div className="space-y-2">
              <Label htmlFor="donationAmount">Montant à donner (€)</Label>
              <Input
                id="donationAmount"
                type="number"
                min="1"
                max={selectedNeed ? selectedNeed.amountNeeded - selectedNeed.amountRaised : 0}
                value={donationAmount}
                onChange={(e) => setDonationAmount(Number(e.target.value))}
                data-testid="input-donation-amount"
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDonationDialogOpen(false)}>
              Annuler
            </Button>
            <Button
              onClick={handleSubmitDonation}
              disabled={donationAmount <= 0}
              className="bg-partner-purple hover:bg-partner-purple/90"
              data-testid="button-confirm-donation"
            >
              Confirmer le don
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
