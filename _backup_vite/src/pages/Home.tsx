import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Activity, Lock, EyeOff, ArrowRight, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Home = () => {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      {/* Navbar */}
      <header className="border-b sticky top-0 bg-background/95 backdrop-blur z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShieldCheck className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold tracking-tight">HomePulse</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <a href="#features" className="hover:text-primary transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-primary transition-colors">How it Works</a>
            <a href="#mission" className="hover:text-primary transition-colors">Mission</a>
          </nav>
          <Link to="/dashboard">
            <Button>
              Launch Dashboard <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/20 via-background to-background"></div>
        <div className="container mx-auto px-4 text-center">
          <div className="inline-flex items-center rounded-full border px-3 py-1 text-sm text-muted-foreground mb-8 bg-background/50 backdrop-blur">
            <span className="flex h-2 w-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span>
            System Online & Monitoring
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-emerald-600">
            Safety Without Surveillance
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed">
            Detect abnormal situations in your home by learning electricity usage patterns. 
            No cameras. No wearables. Just pure, privacy-first intelligence.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/dashboard">
              <Button size="lg" className="h-12 px-8 text-lg">
                Get Started
              </Button>
            </Link>
            <Button variant="outline" size="lg" className="h-12 px-8 text-lg">
              View Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Problem/Quotes Section */}
      <section id="mission" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Why HomePulse?</h2>
              <div className="space-y-8">
                <blockquote className="border-l-4 border-primary pl-4 italic text-lg text-muted-foreground">
                  "Arguing that you don't care about the right to privacy because you have nothing to hide is no different than saying you don't care about free speech because you have nothing to say."
                  <footer className="text-sm font-medium mt-2 not-italic text-foreground">— Edward Snowden</footer>
                </blockquote>
                <blockquote className="border-l-4 border-emerald-500 pl-4 italic text-lg text-muted-foreground">
                  "We believe your home should be your sanctuary, not a surveillance state. True safety respects your boundaries."
                  <footer className="text-sm font-medium mt-2 not-italic text-foreground">— The HomePulse Philosophy</footer>
                </blockquote>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <EyeOff className="h-10 w-10 text-rose-500 mb-4" />
                <h3 className="font-semibold mb-2">No Cameras</h3>
                <p className="text-sm text-muted-foreground">We don't need to see you to know you're safe.</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <Lock className="h-10 w-10 text-emerald-500 mb-4" />
                <h3 className="font-semibold mb-2">Private by Design</h3>
                <p className="text-sm text-muted-foreground">Data stays local or encrypted. Your habits are yours.</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <Zap className="h-10 w-10 text-amber-500 mb-4" />
                <h3 className="font-semibold mb-2">Smart Detection</h3>
                <p className="text-sm text-muted-foreground">Advanced ML learns your unique energy fingerprint.</p>
              </div>
              <div className="bg-card p-6 rounded-xl border shadow-sm">
                <Activity className="h-10 w-10 text-blue-500 mb-4" />
                <h3 className="font-semibold mb-2">Real-time Alerts</h3>
                <p className="text-sm text-muted-foreground">Instant notifications for genuine anomalies only.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t mt-auto">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} HomePulse. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
