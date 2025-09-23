"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
  SheetFooter,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, Send, MessageSquareDashed } from "lucide-react";
import { useForm, type SubmitHandler } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { culturalChatbot } from "@/ai/flows/cultural-chatbot";
import { useToast } from "@/hooks/use-toast";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const formSchema = z.object({
  query: z.string().min(1, "Please enter a question."),
});
type FormValues = z.infer<typeof formSchema>;

type Message = {
  sender: "user" | "ai";
  text: string;
};

const defaultMessages: Message[] = [
  {
    sender: "ai",
    text: "Hello! I am your cultural assistant. Ask me anything about the monuments of India.",
  },
];

export default function CulturalChatbot({
  monumentName = "any monument",
}: {
  monumentName?: string;
}) {
  const { toast } = useToast();
  const [isOpen, setOpen] = React.useState(false);
  const [messages, setMessages] = React.useState<Message[]>(defaultMessages);
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollAreaRef = React.useRef<HTMLDivElement>(null);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: { query: "" },
  });

  const scrollToBottom = () => {
    setTimeout(() => {
        const scrollableView = scrollAreaRef.current?.querySelector('div[data-radix-scroll-area-viewport]');
        if (scrollableView) {
            scrollableView.scrollTo({ top: scrollableView.scrollHeight, behavior: 'smooth' });
        }
    }, 100);
  };

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    const newMessages: Message[] = [
      ...messages,
      { sender: "user", text: data.query },
    ];
    setMessages(newMessages);
    form.reset();
    scrollToBottom();

    try {
      const result = await culturalChatbot({
        query: data.query,
        monumentName: monumentName,
      });
      setMessages([
        ...newMessages,
        { sender: "ai", text: result.answer },
      ]);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "Could not get a response from the AI chatbot.",
      });
      setMessages(newMessages); // Revert to previous state on error
    } finally {
      setIsLoading(false);
      scrollToBottom();
    }
  };

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (!open) {
      setMessages(defaultMessages);
    }
  }

  const placeholderText = monumentName === "any monument" 
    ? "Ask about any monument..."
    : `Ask me anything about the ${monumentName}...`

  return (
    <>
      <Button
        className="fixed bottom-6 right-6 h-16 w-16 rounded-full shadow-lg"
        size="icon"
        onClick={() => handleOpenChange(true)}
      >
        <Bot className="h-8 w-8" />
      </Button>
      <Sheet open={isOpen} onOpenChange={handleOpenChange}>
        <SheetContent className="flex flex-col">
          <SheetHeader>
            <SheetTitle>Cultural Chatbot</SheetTitle>
            <SheetDescription>
              Your AI assistant for Indian cultural heritage.
            </SheetDescription>
          </SheetHeader>
          <ScrollArea className="flex-1 pr-4 -mr-6" ref={scrollAreaRef}>
            <div className="space-y-4 py-4">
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
                    className={`rounded-lg px-3 py-2 max-w-xs ${
                      message.sender === "user"
                        ? "bg-primary text-primary-foreground"
                        : "bg-muted"
                    }`}
                  >
                    <p className="text-sm">{message.text}</p>
                  </div>
                </div>
              ))}
               {isLoading && (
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
          <SheetFooter>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-full items-start space-x-2"
              >
                <FormField
                  control={form.control}
                  name="query"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormControl>
                        <Input
                          placeholder={placeholderText}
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
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </>
  );
}
