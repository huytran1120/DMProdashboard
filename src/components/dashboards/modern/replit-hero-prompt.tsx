import React, { useState } from "react";
import {
  Sparkles,
  ArrowRight,
  TrendingUp,
  PackageCheck,
  Target,
  Users,
  Truck,
  DollarSign,
  Paperclip,
  Bot,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const BUSINESS_PROMPT_TAGS = [
  { label: "Sales Forecast", icon: TrendingUp, prompt: "Forecast next month's sales trends and identify expected revenue peaks" },
  { label: "Inventory Alerts", icon: PackageCheck, prompt: "Audit current warehouse inventory and highlight low-stock SKUs" },
  { label: "Ad Spend ROI", icon: Target, prompt: "Analyze Facebook & Google Ads conversion rate and calculate ROAS" },
  { label: "Customer Churn", icon: Users, prompt: "Analyze 30-day customer retention cohorts and identify churn risks" },
  { label: "Fulfillment Speed", icon: Truck, prompt: "Review order processing times and courier delivery performance" },
  { label: "Profit Breakdown", icon: DollarSign, prompt: "Generate net profit margin report factoring COGS and shipping fees" },
];

export const ReplitHeroPrompt: React.FC = () => {
  const [prompt, setPrompt] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedMessage, setSubmittedMessage] = useState<string | null>(null);

  const handleSelectTag = (tagPrompt: string) => {
    setPrompt(tagPrompt);
  };

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmittedMessage(`✨ AI Commerce Analyst is generating business report for: "${prompt.slice(0, 55)}..."`);
      setTimeout(() => setSubmittedMessage(null), 5000);
    }, 800);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-b from-card via-card to-card/90 p-6 md:p-8 shadow-xl shadow-primary/5">
      {/* Background ambient glow */}
      <div className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-primary/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
        {/* Header badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/25">
          <Sparkles className="w-3.5 h-3.5 animate-pulse" />
          <span>AI Commerce Intelligence & Automation</span>
        </div>

        {/* Main Title */}
        <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground font-sans">
          What business insights do you need today?
        </h1>
        <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto">
          Ask your AI commerce copilot to generate sales forecasts, analyze customer retention, or audit advertising ROI in seconds.
        </p>

        {/* Interactive Prompt Input Box */}
        <form onSubmit={handleStart} className="mt-6 text-left">
          <div className="relative rounded-xl border border-border bg-background/90 backdrop-blur shadow-lg focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/20 transition-all p-3">
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              rows={3}
              placeholder="Ask anything: 'Analyze Q3 revenue trends and suggest marketing budget allocation'..."
              className="w-full bg-transparent resize-none outline-none text-sm md:text-base text-foreground placeholder:text-muted-foreground"
            />

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-border/50">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-muted-foreground hover:text-foreground rounded-md hover:bg-muted transition-colors cursor-pointer"
                  title="Attach sales report or invoice CSV"
                >
                  <Paperclip className="w-3.5 h-3.5" />
                  <span>Attach Data / CSV</span>
                </button>
                <div className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-muted/60 text-foreground rounded-md border border-border/50">
                  <Bot className="w-3.5 h-3.5 text-primary" />
                  <span>Commerce AI Model · Real-time</span>
                </div>
              </div>

              <Button
                type="submit"
                disabled={!prompt.trim() || isSubmitting}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-4 py-2 text-sm shadow-md shadow-primary/25 rounded-lg flex items-center gap-2 cursor-pointer transition-all"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                    <span>Analyzing...</span>
                  </>
                ) : (
                  <>
                    <span>Generate Insights</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </form>

        {submittedMessage && (
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs md:text-sm rounded-lg animate-in fade-in slide-in-from-top-1 text-center font-medium">
            {submittedMessage}
          </div>
        )}

        {/* Quick Tag Pills */}
        <div className="pt-2">
          <p className="text-xs text-muted-foreground mb-2 text-center uppercase tracking-wider font-semibold">
            Or select a quick analytical report:
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {BUSINESS_PROMPT_TAGS.map((tag) => {
              const Icon = tag.icon;
              return (
                <button
                  key={tag.label}
                  type="button"
                  onClick={() => handleSelectTag(tag.prompt)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-card/80 hover:bg-primary/15 hover:text-primary hover:border-primary/40 border border-border transition-all text-muted-foreground shadow-sm cursor-pointer"
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tag.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReplitHeroPrompt;
