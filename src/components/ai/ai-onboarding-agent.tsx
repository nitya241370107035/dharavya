
"use client";

import React, from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Bot, Send } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { aiAgentOnboarding } from "@/ai/flows/ai-agent-onboarding";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "../ui/avatar";

const formSchema = z.object({
  userQuery: z.string().min(1, "Please enter a question."),
});

type FormValues = z.infer<typeof formSchema>;

type Message = {
  sender: "user" | "ai";
  text: string;
};

const appFeatures = [
  "Explore interactive 3D models of monuments",
  "Experience monuments in Augmented Reality (AR), including immersive 360° views",
  "Listen to AI-generated audio guides for each monument",
  "Play the 'Place the Monument' map game to test your geography skills",
  "Use the AI Trip Planner to create customized itineraries",
  "Get AI-powered directions to any monument",
  "Read and leave reviews and ratings for monuments",
  "Ask the AI Cultural Chatbot questions about any monument",
  "Switch between English and Hindi languages",
];

export default function AIOnboardingAgent({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const { toast } = useToast();
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [isLoading, setIsLoading] = React.useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { userQuery: "" },
  });

  const handleInitialMessage = React.useCallback(async () => {
    setIsLoading(true);
    setMessages([]);
    try {
      const result = await aiAgentOnboarding({
        userQuery: "Welcome message",
        appFeatures,
      });
      setMessages([{ sender: "ai", text: result.response }]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not connect to the AI agent.",
      });
    } finally {
      setIsLoading(false);
    }
  }, [toast]);

  React.useEffect(() => {
    if (open) {
      handleInitialMessage();
    }
  }, [open, handleInitialMessage]);

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    const newMessages: Message[] = [...messages, { sender: "user", text: data.userQuery }];
    setMessages(newMessages);
    form.reset();

    try {
      const result = await aiAgentOnboarding({
        userQuery: data.userQuery,
        appFeatures,
      });
      setMessages([...newMessages, { sender: "ai", text: result.response }]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not get a response from the AI agent.",
      });
      setMessages(newMessages); // Revert to previous state on error
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px] grid-rows-[auto,1fr,auto]">
        <DialogHeader>
          <DialogTitle>AI Virtual Guide</DialogTitle>
          <DialogDescription>
            I'm here to help you get started. Ask me anything about the app!
          </DialogDescription>
        </DialogHeader>
        <ScrollArea className="h-64 pr-4">
          <div className="space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex items-start gap-3 ${
                  message.sender === "user" ? "justify-end" : ""
                }`}
              >
                {message.sender === "ai" && (
                  <Avatar>
                    <AvatarFallback>
                      <Bot />
                    </AvatarFallback>
                  </Avatar>
                )}
                <div
                  className={`rounded-lg px-3 py-2 ${
                    message.sender === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
             {isLoading && messages.length > 0 && messages[messages.length-1].sender === 'user' && (
                <div className="flex items-start gap-3">
                  <Avatar>
                    <AvatarFallback>
                      <Bot />
                    </AvatarFallback>
                  </Avatar>
                  <div className="rounded-lg px-3 py-2 bg-muted">
                    <div className="flex items-center space-x-2">
                        <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.3s]"></span>
                        <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse [animation-delay:-0.15s]"></span>
                        <span className="h-2 w-2 bg-foreground/50 rounded-full animate-pulse"></span>
                    </div>
                  </div>
                </div>
            )}
          </div>
        </ScrollArea>
        <DialogFooter>
          <Form {...form}>
            <form
              onSubmit={form.handleSubmit(onSubmit)}
              className="flex w-full items-start space-x-2"
            >
              <FormField
                control={form.control}
                name="userQuery"
                render={({ field }) => (
                  <FormItem className="flex-1">
                    <FormControl>
                      <Input
                        placeholder="e.g., How do I play the game?"
                        {...field}
                        disabled={isLoading}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" size="icon" disabled={isLoading}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </Form>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
