import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Header } from "@/components/header"
import { Sparkles, MessageSquare, Palette, Save, Leaf, Crown } from "lucide-react"

export default function LandingPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      {/* Hero Section */}
      <section className="flex-1 flex items-center justify-center px-4 py-20 bg-gradient-to-b from-background to-muted/20">
        <div className="container max-w-6xl">
          <div className="text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/20 text-secondary-foreground text-sm font-medium">
              <Sparkles className="h-4 w-4" />
              AI-Powered Interior Design
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance text-foreground">
              Transform Your Space with <span className="text-primary">Personalized Design</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Get expert interior design recommendations tailored to your style, budget, and space. Chat with our AI
              stylist and bring your vision to life.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button asChild size="lg" className="bg-cta text-cta-foreground hover:bg-cta/90 text-lg px-8">
                <Link href="/auth/signup">Start Designing Free</Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                <Link href="/quiz">Take Style Quiz</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-card">
        <div className="container max-w-6xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">How MyHomeStylist Works</h2>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">Chat with AI Stylist</h3>
                <p className="text-muted-foreground">
                  Describe your space, upload photos, and chat naturally with our AI design expert to explore ideas and
                  get instant recommendations.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-secondary/10 flex items-center justify-center">
                  <Palette className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">Personalized Recommendations</h3>
                <p className="text-muted-foreground">
                  Receive curated furniture and decor suggestions that match your style preferences, budget, and room
                  dimensions.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardContent className="pt-6 space-y-4">
                <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                  <Save className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground">Save & Shop</h3>
                <p className="text-muted-foreground">
                  Save your favorite designs, create mood boards, and shop recommended products directly through our
                  affiliate partners.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">Design Made Simple & Sustainable</h2>
              <p className="text-lg text-muted-foreground">
                Whether you're refreshing a single room or redesigning your entire home, MyHomeStylist makes
                professional interior design accessible to everyone.
              </p>

              <div className="space-y-4">
                <div className="flex gap-3">
                  <Leaf className="h-6 w-6 text-secondary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Eco-Friendly Options</h4>
                    <p className="text-muted-foreground">Discover sustainable furniture with our green badges</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Crown className="h-6 w-6 text-primary shrink-0 mt-1" />
                  <div>
                    <h4 className="font-semibold text-foreground">Premium Features</h4>
                    <p className="text-muted-foreground">Unlock 3D visualizations and unlimited consultations</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative h-[400px] rounded-lg overflow-hidden bg-muted">
              <img
                src="/modern-scandinavian-living-room-interior.jpg"
                alt="Beautiful interior design"
                className="object-cover w-full h-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-cta text-cta-foreground">
        <div className="container max-w-4xl text-center space-y-6">
          <h2 className="text-3xl md:text-4xl font-bold text-balance">Ready to Transform Your Space?</h2>
          <p className="text-lg opacity-90 text-pretty">
            Join thousands of homeowners creating beautiful, personalized spaces with AI-powered design guidance.
          </p>
          <Button asChild size="lg" variant="secondary" className="text-lg px-8">
            <Link href="/auth/signup">Get Started for Free</Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-border">
        <div className="container max-w-6xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              <span className="font-semibold text-foreground">MyHomeStylist</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 MyHomeStylist. AI-powered interior design for everyone.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
