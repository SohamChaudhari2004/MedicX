import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Activity, ArrowRight, Shield, Users, Zap } from "lucide-react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-background/95">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(0,122,204,0.1),transparent)]" />

      {/* Hero Section */}
      <div className="relative flex items-center justify-center min-h-screen p-4">
        <div className="w-full max-w-md">
          <Card className="border-border/50 shadow-2xl backdrop-blur-sm">
            <CardHeader className="text-center space-y-4">
              <div className="w-16 h-16 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                <Activity className="w-8 h-8 text-primary" />
              </div>
              <CardTitle className="text-3xl font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent animate-fade-in-up">
                Health AI Assistant
              </CardTitle>
              <CardDescription className="text-lg leading-relaxed text-muted-foreground">
                Your intelligent companion for managing prescriptions, tracking
                medical history, and getting personalized health insights
                powered by advanced AI.
              </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
              {/* Feature highlights */}
              <div className="grid gap-3">
                <div className="flex items-center gap-3 text-sm">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">
                    Secure medical data management
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Zap className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">
                    AI-powered health insights
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Users className="w-4 h-4 text-primary" />
                  <span className="text-muted-foreground">
                    Connect with healthcare providers
                  </span>
                </div>
              </div>

              <Link href="/dashboard" className="w-full block">
                <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-medium py-3 rounded-lg transition-all duration-200 hover:shadow-lg hover:scale-[1.02]">
                  Get Started
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>

              <p className="text-xs text-center text-muted-foreground">
                Demo version • No account required
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2">
        <p className="text-xs text-muted-foreground">
          Built with Next.js • Powered by AI
        </p>
      </div>
    </div>
  );
}
