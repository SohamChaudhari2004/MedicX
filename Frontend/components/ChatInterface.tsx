"use client";

import { useState, useRef, useEffect } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Send, Bot, User, Loader2 } from "lucide-react";

interface ChatMessage {
  id: string;
  type: "user" | "ai";
  content: string;
  timestamp: Date;
}

/**
 * ChatInterface Component
 * Provides AI-powered chat functionality for health-related queries
 * Includes auto-scroll, typing indicators, and mock AI responses
 */
export function ChatInterface({
  initialMessage,
}: {
  initialMessage?: string | undefined;
}) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "1",
      type: "ai",
      content:
        "Hello! I'm your Health AI Assistant. I can help you understand your prescriptions, answer health-related questions, and provide general medical guidance. How can I assist you today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  // Mock AI responses for demonstration
  const mockAIResponses = [
    "Based on your prescription data, I can see you're taking Lisinopril for blood pressure management. This medication is typically taken once daily, preferably at the same time each day.",
    "I'd be happy to help explain your medication. However, please remember that I'm an AI assistant and any medical decisions should always be discussed with your healthcare provider.",
    "Your current medications appear to be well-coordinated. Make sure to take Metformin with meals to reduce stomach upset, and Atorvastatin is best taken at bedtime.",
    "I notice you have questions about your medication schedule. It's important to maintain consistent timing with your doses. Would you like me to help you create a medication reminder schedule?",
    "For any side effects or concerns about your medications, please contact your healthcare provider immediately. I can provide general information, but cannot replace professional medical advice.",
  ];

  /**
   * Scrolls to the bottom of the chat area
   */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Auto-fill input when suggested question is provided
  useEffect(() => {
    if (!initialMessage) return;
    setInputValue(initialMessage);
    // focus input after next tick
    setTimeout(() => inputRef.current?.focus(), 50);
  }, [initialMessage]);

  /**
   * Simulates AI response with realistic typing delay
   */
  const simulateAIResponse = async (userMessage: string) => {
    setIsTyping(true);

    // Simulate AI processing time
    await new Promise((resolve) =>
      setTimeout(resolve, 1000 + Math.random() * 2000)
    );

    // Select a relevant response or generate based on user input
    let aiResponse =
      mockAIResponses[Math.floor(Math.random() * mockAIResponses.length)];

    // Simple keyword-based responses for demo
    const lowerMessage = userMessage.toLowerCase();
    if (
      lowerMessage.includes("medication") ||
      lowerMessage.includes("prescription")
    ) {
      aiResponse =
        "Based on your current prescription, I can help explain your medications. " +
        mockAIResponses[0];
    } else if (
      lowerMessage.includes("side effect") ||
      lowerMessage.includes("problem")
    ) {
      aiResponse = mockAIResponses[4];
    } else if (
      lowerMessage.includes("schedule") ||
      lowerMessage.includes("time")
    ) {
      aiResponse = mockAIResponses[3];
    }

    setIsTyping(false);

    const aiMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "ai",
      content: aiResponse,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, aiMessage]);
  };

  /**
   * Handles sending a new message
   */
  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // TODO: Replace with actual API call to AI service
    await simulateAIResponse(userMessage.content);
  };

  /**
   * Handles Enter key press for sending messages
   */
  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  /**
   * Formats timestamp for display
   */
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <Card className="h-full flex flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex items-center gap-2">
          <Bot className="w-5 h-5 text-primary" />
          AI Health Assistant
        </CardTitle>
        <CardDescription>
          Ask questions about your medications, get health insights, or discuss
          your medical concerns
        </CardDescription>
        <div className="flex gap-2">
          <Badge variant="secondary" className="text-xs">
            AI-Powered
          </Badge>
          <Badge variant="outline" className="text-xs">
            General Guidance Only
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="flex-1 flex flex-col p-0">
        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4 custom-scrollbar" ref={scrollAreaRef}>
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.type === "user" ? "flex-row-reverse" : "flex-row"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    message.type === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {message.type === "user" ? (
                    <User className="w-4 h-4" />
                  ) : (
                    <Bot className="w-4 h-4" />
                  )}
                </div>

                {/* Message Content */}
                <div
                  className={`max-w-[80%] ${
                    message.type === "user" ? "text-right" : "text-left"
                  }`}
                >
                  <div
                    className={`inline-block p-3 rounded-lg ${
                      message.type === "user" ? "message-user" : "message-ai"
                    }`}
                  >
                    <p className="text-sm leading-relaxed whitespace-pre-wrap">
                      {message.content}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatTime(message.timestamp)}
                  </p>
                </div>
              </div>
            ))}

            {/* Typing Indicator */}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <div className="bg-card p-3 rounded-lg border">
                  <div className="flex items-center gap-2">
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span className="text-sm text-muted-foreground">
                      AI is typing...
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="border-t border-border p-4">
          <div className="flex items-center gap-2">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask about your medications, symptoms, or health concerns..."
              className="flex-1"
              disabled={isTyping}
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              size="sm"
              className="px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>

          <p className="text-xs text-muted-foreground mt-2">
            ⚠️ This AI provides general information only. Always consult your
            healthcare provider for medical advice.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
