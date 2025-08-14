"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Breadcrumb } from "@/components/Breadcrumb";
import { ChatInterface } from "@/components/ChatInterface";
import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Bot,
  MessageSquare,
  Lightbulb,
  Shield,
  Zap,
  HelpCircle,
} from "lucide-react";

const suggestedQuestions = [
  "What are the side effects of my current medications?",
  "Can I take my medications with food?",
  "What should I do if I miss a dose?",
  "Are there any drug interactions I should know about?",
  "How can I manage medication side effects?",
  "When should I contact my doctor?",
];

/**
 * AI Chat Page
 * Full-screen chat interface with AI health assistant
 * Includes suggested questions and safety information
 */
export default function AIChat() {
  const [suggested, setSuggested] = useState<string | undefined>(undefined);
  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 h-full">
      <Breadcrumb />

      {/* Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-3">
          <Bot className="w-8 h-8 text-primary" />
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold">
              AI Health Assistant
            </h1>
            <p className="text-muted-foreground">
              Get personalized health insights and medication guidance powered
              by AI.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary" className="gap-1">
            <Zap className="w-3 h-3" />
            AI-Powered
          </Badge>
          <Badge variant="outline" className="gap-1">
            <Shield className="w-3 h-3" />
            HIPAA Compliant
          </Badge>
          <Badge variant="outline" className="gap-1">
            <MessageSquare className="w-3 h-3" />
            24/7 Available
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)]">
        {/* Sidebar - Suggestions & Info */}
        <div className="lg:col-span-1 space-y-4 lg:h-full">
          {/* Suggested Questions */}
          <Card className="h-fit">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Lightbulb className="w-5 h-5" />
                Suggested Questions
              </CardTitle>
              <CardDescription className="text-sm">
                Common questions to get you started
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
              {suggestedQuestions.map((question, index) => (
                <Button
                  key={index}
                  variant="ghost"
                  size="sm"
                  className="w-full text-left justify-start h-auto p-3 text-wrap"
                  onClick={() => setSuggested(question)}
                >
                  <HelpCircle className="w-4 h-4 mr-2 flex-shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{question}</span>
                </Button>
              ))}
            </CardContent>
          </Card>

          {/* Safety Information */}
          <Card className="h-fit">
            <CardHeader className="pb-3">
              <CardTitle className="flex items-center gap-2 text-lg">
                <Shield className="w-5 h-5" />
                Important Notice
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm">
              <div className="p-3 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
                <p className="text-yellow-600 dark:text-yellow-400 font-medium mb-1">
                  Medical Disclaimer
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  This AI provides general information only. Always consult your
                  healthcare provider for medical advice, diagnosis, or
                  treatment decisions.
                </p>
              </div>

              <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                <p className="text-red-600 dark:text-red-400 font-medium mb-1">
                  Emergency Situations
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  For medical emergencies, call 911 immediately. Do not rely on
                  AI for urgent medical situations.
                </p>
              </div>

              <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <p className="text-blue-600 dark:text-blue-400 font-medium mb-1">
                  Privacy & Security
                </p>
                <p className="text-muted-foreground text-xs leading-relaxed">
                  Your conversations are encrypted and secure. We follow HIPAA
                  guidelines to protect your health information.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Chat Interface */}
        <div className="lg:col-span-3 h-full">
          <ChatInterface initialMessage={suggested} />
        </div>
      </div>
    </div>
  );
}
