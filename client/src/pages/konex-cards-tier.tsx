import { useState } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
import { tierDetails } from "@/components/konex/konex-data";

export default function KonexCardsTierPage({ tierId }: { tierId: string }) {
  const tier = tierDetails[tierId];
  const [variantIdx, setVariantIdx] = useState(0);

  if (!tier) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold" data-testid="text-tier-not-found">Tier not found</h1>
          <Link href="/konex-cards">
            <Button variant="outline" data-testid="button-back-all-cards">Back to all cards</Button>
          </Link>
        </div>
      </div>
    );
  }

  const activeVariant = tier.variants[variantIdx] ?? tier.variants[0];
  const activeSku = activeVariant?.sku ?? `KONEX-${tierId.toUpperCase()}`;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <SiteHeader />

      <main id="kx-main" className="flex-1">
        <section className="relative pt-20 pb-24 px-4 overflow-hidden">
          <div className={`absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] ${tier.gradientFrom} via-background to-background`} />

          <div className="max-w-4xl mx-auto text-center space-y-8">
            <Link href="/konex-cards">
              <Button variant="ghost" size="sm" className="text-muted-foreground mb-4" data-testid="link-back-all-cards">
                <ArrowLeft className="h-4 w-4 mr-1" />
                All KONEX Cards
              </Button>
            </Link>

            <img
              src={activeVariant.image}
              alt={`${tier.name} — ${activeVariant.label}`}
              className="w-full max-w-md mx-auto rounded-2xl shadow-2xl transition-opacity duration-200"
              style={{ boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
              data-testid="img-tier-hero-card"
            />

            {tier.variants.length > 1 && (
              <div className="flex items-center justify-center gap-3">
                {tier.variants.map((v, i) => (
                  <button
                    key={v.sku}
                    onClick={() => setVariantIdx(i)}
                    data-testid={`variant-btn-${i}`}
                    className="flex flex-col items-center gap-1.5 group"
                  >
                    <span
                      style={{
                        display: "block",
                        width: 28,
                        height: 28,
                        borderRadius: "50%",
                        background: v.swatch,
                        border: i === variantIdx ? "2px solid hsl(var(--primary))" : "2px solid transparent",
                        outline: i === variantIdx ? "2px solid hsl(var(--primary) / 0.4)" : "2px solid hsl(var(--border))",
                        transition: "all 0.15s",
                        cursor: "pointer",
                      }}
                    />
                    <span className={`text-xs font-medium transition-colors ${i === variantIdx ? "text-foreground" : "text-muted-foreground"}`}>
                      {v.label}
                    </span>
                  </button>
                ))}
              </div>
            )}

            <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight" data-testid="text-tier-hero-name">
              {tier.name}
            </h1>
            <p className={`text-xl font-medium ${tier.accent}`} data-testid="text-tier-tagline">{tier.tagline}</p>

            <div className="flex items-baseline justify-center gap-2" data-testid="text-tier-price">
              <span className="text-5xl md:text-6xl font-display font-bold">{tier.price}</span>
              <span className="text-lg text-muted-foreground" data-testid="text-tier-price-note">{tier.priceNote}</span>
            </div>
            {tier.preOrder && (
              <p className="text-sm font-medium text-muted-foreground" data-testid="text-tier-delivery">
                Free delivery
              </p>
            )}

            <p className="text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto" data-testid="text-tier-description">
              {tier.heroDescription}
            </p>

            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link href={`/checkout?sku=${activeSku}`}>
                <Button size="lg" className="h-14 px-8 rounded-full text-lg font-semibold shadow-xl shadow-primary/20" data-testid="button-tier-order">
                  {tier.ctaVerb} — {tier.price}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/konex-cards">
                <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-lg" data-testid="button-tier-compare">
                  Compare all cards
                </Button>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-24 px-4 bg-muted/30 border-y border-border/50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4" data-testid="text-features-heading">
                What's included
              </h2>
              <p className="text-muted-foreground text-lg">
                Everything that comes with your {tier.name}.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {tier.features.map((feature, i) => {
                const FIcon = feature.icon;
                return (
                  <Card key={i} className="border-border/50" data-testid={`card-feature-${i}`}>
                    <CardContent className="p-6 space-y-3">
                      <div className={`h-10 w-10 rounded-xl ${tier.accentBg} flex items-center justify-center`}>
                        <FIcon className={`h-5 w-5 ${tier.accent}`} />
                      </div>
                      <h3 className="text-lg font-bold">{feature.title}</h3>
                      <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-24 px-4 bg-background">
          <div className="max-w-2xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4" data-testid="text-specs-heading">
                Specifications
              </h2>
            </div>
            <div className="space-y-3">
              {tier.specs.map((spec, i) => (
                <div key={i} className="flex items-center gap-3 py-3 border-b border-border/50" data-testid={`spec-${i}`}>
                  <Check className={`h-5 w-5 ${tier.accent} shrink-0`} />
                  <span className="text-sm font-medium">{spec}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative py-32 px-4 overflow-hidden">
          <div className={`absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] ${tier.gradientFrom} via-background to-background`} />

          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tight" data-testid="text-tier-final-cta">
              Ready for {tier.name}?
            </h2>
            <p className="text-xl text-muted-foreground max-w-xl mx-auto">
              Start making unforgettable first impressions today.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
              <Link href={`/checkout?sku=${activeSku}`}>
                <Button size="lg" className="h-14 px-10 rounded-full text-lg font-semibold shadow-xl shadow-primary/20" data-testid="button-tier-final-order">
                  {tier.ctaVerb} — {tier.price}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/konex-cards">
                <Button variant="outline" size="lg" className="h-14 px-8 rounded-full text-lg" data-testid="button-compare-tiers">
                  Compare all cards
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
