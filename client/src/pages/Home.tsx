import { Link } from 'wouter';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Users, Heart, TrendingUp, CheckCircle, Shield, Zap } from 'lucide-react';

export default function Home() {
  const stats = {
    usersHelped: 250,
    donationsAmount: 50000,
    fulfillmentRate: 89,
    activeNeeds: 42,
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary via-primary/90 to-partner-purple py-20 md:py-32">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyem0wLTRoLTJ2LTJoMnYyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-20" />
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold text-white font-[Poppins]" data-testid="hero-title">
              Chaque aide tracée,<br />chaque geste valorisé
            </h1>
            <p className="text-xl text-white/90 leading-relaxed">
              La plateforme blockchain qui connecte les personnes en situation de handicap avec des partenaires solidaires. Transparence totale, impact vérifiable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Link href="/login/handicapped">
                <Button
                  size="lg"
                  className="bg-white text-primary hover:bg-white/90 px-8"
                  data-testid="button-cta-handicapped"
                >
                  <Users className="mr-2 h-5 w-5" />
                  Je suis une personne handicapée
                </Button>
              </Link>
              <Link href="/login/partner">
                <Button
                  size="lg"
                  variant="outline"
                  className="bg-partner-purple text-white border-white/20 hover:bg-partner-purple/90 px-8"
                  data-testid="button-cta-partner"
                >
                  <Heart className="mr-2 h-5 w-5" />
                  Je suis un partenaire
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card>
              <CardContent className="p-6 text-center">
                <Users className="h-10 w-10 text-primary mx-auto mb-3" />
                <p className="text-3xl font-bold text-foreground font-[Poppins]" data-testid="stat-users-helped">
                  {stats.usersHelped}+
                </p>
                <p className="text-sm text-muted-foreground">Personnes aidées</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <TrendingUp className="h-10 w-10 text-success-green mx-auto mb-3" />
                <p className="text-3xl font-bold text-foreground font-[Poppins]" data-testid="stat-donations">
                  {stats.donationsAmount.toLocaleString()}€
                </p>
                <p className="text-sm text-muted-foreground">Dons tracés</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <CheckCircle className="h-10 w-10 text-partner-purple mx-auto mb-3" />
                <p className="text-3xl font-bold text-foreground font-[Poppins]" data-testid="stat-fulfillment">
                  {stats.fulfillmentRate}%
                </p>
                <p className="text-sm text-muted-foreground">Besoins satisfaits</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6 text-center">
                <Heart className="h-10 w-10 text-destructive mx-auto mb-3" />
                <p className="text-3xl font-bold text-foreground font-[Poppins]" data-testid="stat-active-needs">
                  {stats.activeNeeds}
                </p>
                <p className="text-sm text-muted-foreground">Besoins actifs</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-[Poppins]">
            Comment ça marche ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="text-center hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-primary font-[Poppins]">1</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Exprimer un besoin</h3>
                <p className="text-muted-foreground">
                  Décrivez votre besoin en quelques clics. Financier, matériel ou bénévolat.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-success-green/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-success-green font-[Poppins]">2</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Recevoir des aides</h3>
                <p className="text-muted-foreground">
                  Les partenaires vous aident directement. Chaque don est traçable.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center hover-elevate">
              <CardContent className="p-8">
                <div className="w-16 h-16 rounded-full bg-partner-purple/10 flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl font-bold text-partner-purple font-[Poppins]">3</span>
                </div>
                <h3 className="text-xl font-semibold mb-3">Tout est tracé</h3>
                <p className="text-muted-foreground">
                  Chaque transaction est vérifiable sur la blockchain Hedera.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 font-[Poppins]">
            Pourquoi HederaSoutien ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="flex gap-4">
              <Shield className="h-8 w-8 text-primary flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Transparence totale</h3>
                <p className="text-sm text-muted-foreground">
                  Chaque don est enregistré sur la blockchain Hedera. Aucun intermédiaire, aucune opacité.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Zap className="h-8 w-8 text-success-green flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Rapidité</h3>
                <p className="text-sm text-muted-foreground">
                  Les transactions sont instantanées. Recevez l'aide dont vous avez besoin sans délai.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Heart className="h-8 w-8 text-partner-purple flex-shrink-0" />
              <div>
                <h3 className="font-semibold mb-2">Impact vérifiable</h3>
                <p className="text-sm text-muted-foreground">
                  Les partenaires peuvent voir l'impact réel de leurs contributions avec des preuves blockchain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <Card className="bg-gradient-to-br from-primary to-partner-purple border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-[Poppins]">
                Rejoignez la communauté
              </h2>
              <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
                Que vous ayez besoin d'aide ou que vous souhaitiez soutenir, HederaSoutien vous connecte avec authenticité et transparence.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href="/register/handicapped">
                  <Button size="lg" className="bg-white text-primary hover:bg-white/90" data-testid="button-register-handicapped">
                    S'inscrire comme bénéficiaire
                  </Button>
                </Link>
                <Link href="/register/partner">
                  <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" data-testid="button-register-partner">
                    Devenir partenaire
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
