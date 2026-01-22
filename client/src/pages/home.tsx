import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowRight, Star, Shield, Clock, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import heroImage from "@/assets/hero-family.png";

export default function Home() {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-secondary/30 pt-16 pb-24 lg:pt-32 lg:pb-40">
        <div className="container px-4 mx-auto">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <div className="flex-1 space-y-8 text-center lg:text-left">
              <Badge variant="outline" className="px-4 py-1.5 text-sm border-primary/20 bg-primary/5 text-primary rounded-full">
                New: 24/7 AI Support Now Available
              </Badge>
              <h1 className="font-display font-bold text-4xl lg:text-6xl tracking-tight text-foreground leading-[1.1]">
                Expert care for your <span className="text-primary">little ones</span>, simplified.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Connect with top-tier child specialists, manage appointments, and get instant answers to your parenting questions with our advanced AI.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Link href="/specialists">
                  <Button size="lg" className="h-14 px-8 text-lg rounded-2xl bg-primary hover:bg-primary/90 shadow-xl shadow-primary/20">
                    Find a Specialist
                  </Button>
                </Link>
                <Link href="/support">
                  <Button size="lg" variant="outline" className="h-14 px-8 text-lg rounded-2xl bg-white hover:bg-gray-50 border-2">
                    Try AI Support
                  </Button>
                </Link>
              </div>
              <div className="flex items-center justify-center lg:justify-start gap-8 pt-4">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-gray-200 overflow-hidden">
                      <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i}`} alt="Avatar" className="w-full h-full" />
                    </div>
                  ))}
                </div>
                <div className="text-sm">
                  <div className="flex items-center text-yellow-500 gap-1">
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                    <Star className="fill-current w-4 h-4" />
                  </div>
                  <span className="text-muted-foreground font-medium">Trusted by 10,000+ parents</span>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full max-w-2xl lg:max-w-none relative">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full transform rotate-3 scale-90 opacity-40"></div>
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl ring-1 ring-white/50">
                <img 
                  src={heroImage} 
                  alt="Family with doctor" 
                  className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container px-4 mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="font-display font-bold text-3xl md:text-4xl">Complete care ecosystem</h2>
            <p className="text-lg text-muted-foreground">Everything you need to manage your family's health journey in one place.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-secondary/20 overflow-hidden group">
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-primary shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <Shield className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl">Verified Specialists</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Every specialist is vetted and verified. View detailed profiles, credentials, and parent reviews.
                </p>
                <div className="pt-4">
                  <Link href="/specialists">
                    <a className="inline-flex items-center text-primary font-semibold hover:gap-2 transition-all">
                      Browse Directory <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-blue-50/50 overflow-hidden group">
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-blue-600 shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl">24/7 AI Support</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Get instant answers to health and development questions anytime with our compassionate AI assistant.
                </p>
                <div className="pt-4">
                  <Link href="/support">
                    <a className="inline-flex items-center text-blue-600 font-semibold hover:gap-2 transition-all">
                      Start Chatting <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Link>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-purple-50/50 overflow-hidden group">
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-purple-600 shadow-sm mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="w-7 h-7" />
                </div>
                <h3 className="font-display font-bold text-xl">Easy Scheduling</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Book appointments instantly. Manage your family's health calendar with zero friction.
                </p>
                <div className="pt-4">
                  <Link href="/parents">
                    <a className="inline-flex items-center text-purple-600 font-semibold hover:gap-2 transition-all">
                      Parent Dashboard <ArrowRight className="w-4 h-4 ml-1" />
                    </a>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
}