"use client";

import { useState } from "react";
import {
  Zap,
  Hash,
  Mic,
  TrendingUp,
  Clock,
  ListOrdered,
  Twitter,
  Github,
  Check,
  Copy,
  Menu,
  X,
  Sparkles,
  ArrowRight,
  BarChart3,
  Users,
  Star,
  ChevronRight,
} from "lucide-react";

// NavBar Component
function NavBar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <Twitter className="w-5 h-5 text-white fill-white" />
          </div>
          <span className="text-lg font-bold text-secondary">TweetGenAI</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-muted hover:text-secondary transition-colors text-sm font-medium">
            Features
          </a>
          <a href="#pricing" className="text-muted hover:text-secondary transition-colors text-sm font-medium">
            Pricing
          </a>
          <a href="#" className="text-muted hover:text-secondary transition-colors text-sm font-medium">
            For Brands
          </a>
        </div>

        {/* Desktop CTAs */}
        <div className="hidden md:flex items-center gap-3">
          <button className="px-5 py-2 text-sm font-medium text-secondary border border-border rounded-full hover:bg-surface hover:border-muted transition-all">
            Login
          </button>
          <button className="px-5 py-2 text-sm font-semibold text-white bg-primary rounded-full hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all">
            Try Free
          </button>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-muted hover:text-secondary transition-colors"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4">
          <a href="#features" className="text-muted hover:text-secondary text-sm font-medium">
            Features
          </a>
          <a href="#pricing" className="text-muted hover:text-secondary text-sm font-medium">
            Pricing
          </a>
          <a href="#" className="text-muted hover:text-secondary text-sm font-medium">
            For Brands
          </a>
          <div className="flex flex-col gap-2 pt-2">
            <button className="w-full px-5 py-2 text-sm font-medium text-secondary border border-border rounded-full hover:bg-surface">
              Login
            </button>
            <button className="w-full px-5 py-2 text-sm font-semibold text-white bg-primary rounded-full">
              Try Free
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

// Hero Section
function HeroSection() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-16 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />
      
      <div className="relative z-10 max-w-3xl">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-surface mb-8">
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-sm text-muted">Powered by advanced AI</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-secondary leading-tight tracking-tight mb-6">
          Tweets that travel.
          <br />
          <span className="text-primary">Every day.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted max-w-xl mx-auto mb-10 leading-relaxed">
          Generate viral tweet drafts, threads, and hashtag bundles from any topic — in seconds. Built for creators who post daily without burning out.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button className="w-full sm:w-auto px-8 py-4 text-base font-semibold text-white bg-primary rounded-full hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
            Start Creating Free
            <ArrowRight className="w-4 h-4" />
          </button>
          <a
            href="#how-it-works"
            className="w-full sm:w-auto px-8 py-4 text-base font-medium text-secondary border border-border rounded-full hover:bg-surface hover:border-muted transition-all"
          >
            See How It Works
          </a>
        </div>

        {/* Social proof */}
        <p className="text-sm text-muted mt-8">
          Trusted by <span className="text-secondary font-semibold">50,000+</span> creators
        </p>
      </div>
    </section>
  );
}

// Tweet Preview Section
function TweetPreviewSection() {
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [tweets, setTweets] = useState<Array<{ text: string; chars: number; engagement: number }>>([]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const mockTweets = [
    {
      text: "The best time to post on Twitter isn't what you think. After analyzing 10M tweets, here's what the data actually says:",
      chars: 118,
      engagement: 87,
    },
    {
      text: "Your first 90 days on Twitter determine everything. Thread on what top 1% creators do differently (1/)\n\n[Thread continues...]",
      chars: 142,
      engagement: 92,
    },
    {
      text: "Hot take: most viral tweets aren't clever. They're specific. Specificity is the hidden virality engine.",
      chars: 108,
      engagement: 78,
    },
  ];

  const handleGenerate = () => {
    if (!input.trim()) return;
    setLoading(true);
    setTweets([]);
    setTimeout(() => {
      setTweets(mockTweets);
      setLoading(false);
    }, 2000);
  };

  const handleCopy = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Try it yourself
          </h2>
          <p className="text-muted text-lg max-w-lg mx-auto">
            Enter any topic and watch AI generate engagement-optimized tweets in seconds
          </p>
        </div>

        {/* Input Area */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
              placeholder="Enter a topic, URL, or brand description..."
              className="flex-1 px-6 py-4 bg-surface border border-border rounded-full text-secondary placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !input.trim()}
              className="px-8 py-4 bg-primary text-white font-semibold rounded-full hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
            >
              {loading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Generating
                </>
              ) : (
                <>
                  <Zap className="w-4 h-4" />
                  Generate
                </>
              )}
            </button>
          </div>
        </div>

        {/* Tweet Cards */}
        {(loading || tweets.length > 0) && (
          <div className="max-w-2xl mx-auto space-y-4">
            {loading ? (
              /* Skeleton loading state */
              Array.from({ length: 3 }).map((_, i) => (
                <div
                  key={i}
                  className="p-6 bg-surface border border-border rounded-xl animate-fade-in"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  <div className="h-4 bg-border rounded animate-pulse-skeleton mb-3 w-full" />
                  <div className="h-4 bg-border rounded animate-pulse-skeleton mb-3 w-3/4" />
                  <div className="h-4 bg-border rounded animate-pulse-skeleton w-1/2" />
                </div>
              ))
            ) : (
              tweets.map((tweet, i) => (
                <div
                  key={i}
                  className="p-6 bg-surface border border-border rounded-xl hover:border-muted transition-all animate-fade-in"
                  style={{ animationDelay: `${i * 100}ms` }}
                >
                  {/* Tweet header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-border" />
                      <div>
                        <div className="h-3 w-24 bg-border rounded animate-pulse-skeleton" />
                        <div className="h-3 w-16 bg-border rounded animate-pulse-skeleton mt-1" />
                      </div>
                    </div>
                    <Twitter className="w-5 h-5 text-primary fill-primary" />
                  </div>

                  {/* Tweet text */}
                  <p className="text-secondary leading-relaxed mb-4">{tweet.text}</p>

                  {/* Tweet meta */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted">
                      {tweet.chars} chars
                    </span>
                    <div className="flex items-center gap-4">
                      {/* Engagement bar */}
                      <div className="flex items-center gap-2">
                        <div className="w-20 h-2 bg-border rounded-full overflow-hidden">
                          <div
                            className="h-full bg-success rounded-full"
                            style={{ width: `${tweet.engagement}%` }}
                          />
                        </div>
                        <span className="text-xs text-success font-medium">
                          {tweet.engagement}% predicted
                        </span>
                      </div>

                      {/* Copy button */}
                      <button
                        onClick={() => handleCopy(tweet.text, i)}
                        className="p-2 text-muted hover:text-secondary hover:bg-border rounded-lg transition-all"
                        title="Copy tweet"
                      >
                        {copiedIndex === i ? (
                          <Check className="w-4 h-4 text-success" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </section>
  );
}

// Features Grid
function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Viral Tweet Generator",
      description: "AI writes tweets optimized for maximum engagement using proven viral patterns.",
    },
    {
      icon: ListOrdered,
      title: "Thread Formats",
      description: "Multi-tweet thread structures that keep readers scrolling and hitting follow.",
    },
    {
      icon: Mic,
      title: "Brand Voice Training",
      description: "Learn your brand's tone and style — generate content that sounds authentically you.",
    },
    {
      icon: Hash,
      title: "Hashtag Bundles",
      description: "Relevant, high-reach hashtag combinations tailored to each tweet.",
    },
    {
      icon: TrendingUp,
      title: "Engagement Prediction",
      description: "Predict likes, retweets, and replies before you post — no more guessing.",
    },
    {
      icon: Clock,
      title: "Scheduled Queue",
      description: "Queue tweets for automatic posting — stay consistent even when you're busy.",
    },
  ];

  return (
    <section id="features" className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 block">
            Features
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Everything you need to go viral
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            From idea to published tweet in under 30 seconds
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div
              key={i}
              className="p-6 bg-background border border-border rounded-xl hover:border-muted hover:-translate-y-1 transition-all group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-bold text-secondary mb-2">{feature.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// How It Works
function HowItWorksSection() {
  const steps = [
    {
      number: "01",
      title: "Enter Topic/Link",
      description: "Type a topic, paste a URL, or describe your brand — the AI handles the rest.",
    },
    {
      number: "02",
      title: "AI Generates Tweets",
      description: "Our model creates optimized drafts trained on viral tweet patterns.",
    },
    {
      number: "03",
      title: "Review & Post",
      description: "Edit, copy, or schedule instantly. You're in full control.",
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 block">
            How It Works
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Three steps to viral
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="text-center relative">
              {/* Connector line */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-border" />
              )}
              
              <div className="inline-flex items-center justify-center w-24 h-24 rounded-full bg-surface border border-border mb-6 relative z-10">
                <span className="text-3xl font-bold text-primary">{step.number}</span>
              </div>
              
              <h3 className="text-xl font-bold text-secondary mb-3">{step.title}</h3>
              <p className="text-muted leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Stats Bar
function StatsBar() {
  const stats = [
    { value: "2.4M+", label: "Tweets Generated", icon: BarChart3 },
    { value: "50K+", label: "Creators", icon: Users },
    { value: "340%", label: "Avg Engagement Lift", icon: TrendingUp },
  ];

  return (
    <section className="py-16 px-6 bg-surface border-y border-border">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stats.map((stat, i) => (
            <div key={i} className="text-center">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 mb-4">
                <stat.icon className="w-6 h-6 text-primary" />
              </div>
              <div className="text-4xl font-bold text-secondary mb-2">{stat.value}</div>
              <div className="text-muted text-sm">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Testimonials
function TestimonialsSection() {
  const testimonials = [
    {
      name: "Sarah Chen",
      handle: "@sarahchendev",
      avatar: null,
      followers: "125K",
      growth: "+42% this month",
      quote: "TweetGenAI cut my content planning time by 80%. I'm posting 3x more and actually seeing better engagement.",
    },
    {
      name: "Marcus Williams",
      handle: "@marcusw_ux",
      avatar: null,
      followers: "89K",
      growth: "+38% this month",
      quote: "The brand voice training is incredible. My tweets finally sound like me, not a corporate robot.",
    },
    {
      name: "Priya Sharma",
      handle: "@priyabuilds",
      avatar: null,
      followers: "203K",
      growth: "+55% this month",
      quote: "I went from posting 2x a week to daily. The thread formats alone are worth it — they actually convert.",
    },
  ];

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 block">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Creators who got results
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              className="p-6 bg-surface border border-border rounded-2xl"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 text-primary fill-primary" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-secondary leading-relaxed mb-6 text-sm">"{t.quote}"</p>

              {/* User */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center">
                    <span className="text-sm font-bold text-muted">
                      {t.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-secondary">{t.name}</div>
                    <div className="text-xs text-muted">{t.handle}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-success font-medium">{t.growth}</div>
                  <div className="text-xs text-muted">{t.followers}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Pricing Section
function PricingSection() {
  const tiers = [
    {
      name: "Starter",
      price: "$0",
      period: "/mo",
      description: "Perfect for trying out the basics",
      features: [
        "20 tweets per month",
        "Basic tweet generator",
        "Hashtag bundles",
      ],
      cta: "Get Started",
      featured: false,
    },
    {
      name: "Growth",
      price: "$15",
      period: "/mo",
      description: "For creators serious about growth",
      features: [
        "100 tweets per month",
        "Brand voice training",
        "Thread formats",
        "Priority generation",
      ],
      cta: "Start Growth",
      featured: true,
    },
    {
      name: "Pro",
      price: "$39",
      period: "/mo",
      description: "Full power for prolific posters",
      features: [
        "Unlimited tweets",
        "Brand voice training",
        "Thread formats",
        "Scheduled queue",
        "Analytics dashboard",
        "API access",
      ],
      cta: "Go Pro",
      featured: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6 bg-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-primary text-sm font-semibold uppercase tracking-wider mb-4 block">
            Pricing
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-4">
            Simple pricing, no surprises
          </h2>
          <p className="text-muted text-lg max-w-xl mx-auto">
            Start free, upgrade when you're ready
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tiers.map((tier, i) => (
            <div
              key={i}
              className={`p-8 rounded-2xl border ${
                tier.featured
                  ? "border-primary bg-primary/5 relative"
                  : "border-border bg-background"
              }`}
            >
              {tier.featured && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-xs font-semibold rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-lg font-bold text-secondary mb-2">{tier.name}</h3>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold text-secondary">{tier.price}</span>
                  <span className="text-muted">{tier.period}</span>
                </div>
                <p className="text-muted text-sm mt-2">{tier.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3 text-sm">
                    <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                    <span className="text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-all ${
                  tier.featured
                    ? "bg-primary text-white hover:brightness-110"
                    : "border border-border text-secondary hover:bg-border"
                }`}
              >
                {tier.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// CTA Section
function CTASection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/20 via-transparent to-transparent opacity-30" />
      
      <div className="max-w-3xl mx-auto text-center relative z-10">
        <h2 className="text-4xl md:text-5xl font-bold text-secondary mb-6">
          Ready to post 7 days a week?
        </h2>
        <p className="text-muted text-lg mb-10 max-w-xl mx-auto">
          Join thousands of creators who never run out of content.
        </p>
        <button className="px-10 py-4 bg-primary text-white text-lg font-semibold rounded-full hover:brightness-110 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center gap-2 mx-auto">
          Start for Free
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </section>
  );
}

// Footer
function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Twitter className="w-5 h-5 text-white fill-white" />
            </div>
            <span className="text-lg font-bold text-secondary">TweetGenAI</span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-8">
            <a href="#features" className="text-muted hover:text-secondary text-sm transition-colors">
              Features
            </a>
            <a href="#pricing" className="text-muted hover:text-secondary text-sm transition-colors">
              Pricing
            </a>
            <a href="#" className="text-muted hover:text-secondary text-sm transition-colors">
              Blog
            </a>
            <a href="#" className="text-muted hover:text-secondary text-sm transition-colors">
              Privacy
            </a>
            <a href="#" className="text-muted hover:text-secondary text-sm transition-colors">
              Terms
            </a>
          </div>

          {/* Socials */}
          <div className="flex items-center gap-4">
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-muted hover:text-secondary hover:border-muted transition-all"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="w-10 h-10 rounded-lg bg-surface border border-border flex items-center justify-center text-muted hover:text-secondary hover:border-muted transition-all"
            >
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border text-center">
          <p className="text-muted text-sm">
            2026 TweetGenAI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

// Main Page
export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <NavBar />
      <HeroSection />
      <TweetPreviewSection />
      <FeaturesSection />
      <HowItWorksSection />
      <StatsBar />
      <TestimonialsSection />
      <PricingSection />
      <CTASection />
      <Footer />
    </main>
  );
}