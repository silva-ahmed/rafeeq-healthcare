import { Link, useLocation } from "wouter";
import { 
  Heart, 
  Search, 
  User, 
  MessageCircle, 
  CreditCard, 
  Menu,
  X,
  Stethoscope
} from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Layout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { label: "Specialists", href: "/specialists", icon: Search },
    { label: "For Parents", href: "/parents", icon: Heart },
    { label: "AI Support", href: "/support", icon: MessageCircle },
  ];

  const isActive = (path: string) => location === path;

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans">
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <Link href="/">
            <a className="flex items-center gap-2 group">
              <div className="bg-primary/10 p-2 rounded-xl group-hover:bg-primary/20 transition-colors">
                <Heart className="h-6 w-6 text-primary fill-primary/20" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight text-foreground">Kindred</span>
            </a>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-6">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href}>
                <a className={`text-sm font-medium transition-colors hover:text-primary ${
                  isActive(item.href) ? "text-primary font-semibold" : "text-muted-foreground"
                }`}>
                  {item.label}
                </a>
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" className="font-medium">Log in</Button>
            </Link>
            <Link href="/specialists">
              <Button className="font-medium bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20">
                Find Care
              </Button>
            </Link>
          </div>

          {/* Mobile Nav */}
          <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
            <SheetTrigger asChild className="md:hidden">
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <nav className="flex flex-col gap-4 mt-8">
                {navItems.map((item) => (
                  <Link key={item.href} href={item.href}>
                    <a 
                      onClick={() => setIsMobileOpen(false)}
                      className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                        isActive(item.href) 
                          ? "bg-primary/10 text-primary font-semibold" 
                          : "hover:bg-muted text-muted-foreground"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                      {item.label}
                    </a>
                  </Link>
                ))}
                <div className="border-t my-4" />
                <Link href="/login">
                  <a onClick={() => setIsMobileOpen(false)} className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-lg">
                    <User className="h-5 w-5" />
                    Log in
                  </a>
                </Link>
                <Link href="/payments">
                  <a onClick={() => setIsMobileOpen(false)} className="flex items-center gap-3 px-4 py-3 text-muted-foreground hover:bg-muted rounded-lg">
                    <CreditCard className="h-5 w-5" />
                    Payments
                  </a>
                </Link>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </header>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-white border-t py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="bg-primary/10 p-2 rounded-xl">
                <Heart className="h-5 w-5 text-primary fill-primary/20" />
              </div>
              <span className="font-display font-bold text-lg">Kindred</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Connecting families with world-class child specialists and AI-powered support.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground/80">Platform</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/specialists">Find Specialists</Link></li>
              <li><Link href="/parents">For Parents</Link></li>
              <li><Link href="/support">AI Support</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground/80">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#">About Us</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4 text-sm uppercase tracking-wider text-foreground/80">Legal</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#">Privacy</a></li>
              <li><a href="#">Terms</a></li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}