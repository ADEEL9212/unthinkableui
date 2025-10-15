import { useState } from "react";
import { Menu, Share2, Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import ChatSidebar from "@/components/ChatSidebar";
import ChatMessage from "@/components/ChatMessage";
import EnhancedPromptInput from "@/components/EnhancedPromptInput";
import DocumentPanel from "@/components/DocumentPanel";

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  citations?: Array<{ number: number; text: string; source: string }>;
  timestamp?: string;
}

const Index = () => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [documentPanelOpen, setDocumentPanelOpen] = useState(true);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'assistant',
      content: "I'll help you analyze the financial reports you've uploaded. Ask me anything about the data.",
      timestamp: '2:30 PM'
    },
    {
      id: '2',
      role: 'user',
      content: 'Summarize the key findings from the Q3 financial report and compare with our projections.',
      timestamp: '2:31 PM'
    },
    {
      id: '3',
      role: 'assistant',
      content: 'Based on the Q3 financial report, here are the key findings compared to projections:\n\n• Revenue: $14.3M, which is 8.2% higher than projected ($13.2M)\n• Operating Expenses: $10.8M, which is 2.9% higher than projected ($10.5M)\n• Profit Margin: 24.1%, exceeding projections by 1.1 percentage points (23.0%)\n\nThe North American market outperformed expectations with 15% growth versus the projected 10%, which was the primary driver for exceeding revenue targets.',
      citations: [
        { number: 1, text: 'Q3_Financial_Report.pdf, page 4', source: 'Revenue growth data' },
        { number: 2, text: 'Q3_Financial_Report.pdf, page 7', source: 'Operational costs breakdown' },
        { number: 3, text: 'Annual_Projections.xlsx, Sheet 2', source: 'Q4 targets and forecasts' },
        { number: 4, text: 'Q3_Financial_Report.pdf, page 12', source: 'Regional performance analysis' }
      ],
      timestamp: '2:32 PM'
    }
  ]);

  const handleNewChat = () => {
    setMessages([{
      id: crypto.randomUUID(),
      role: 'assistant',
      content: "I'll help you analyze your documents. What would you like to know?",
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    }]);
  };

  const handleSelectChat = (chatId: string) => {
    console.log('Selected chat:', chatId);
    // In a real app, load messages for this chat
  };

  const handleSendMessage = (content: string) => {
    const userMessage: Message = {
      id: crypto.randomUUID(),
      role: 'user',
      content,
      timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: crypto.randomUUID(),
        role: 'assistant',
        content: `I'm analyzing your question: "${content}". This is a simulated response. In production, this would connect to your RAG backend to provide real answers based on your documents.`,
        timestamp: new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })
      };
      setMessages(prev => [...prev, aiMessage]);
    }, 1000);
  };

  return (
    <div className="h-screen flex overflow-hidden bg-background">
      {/* Left Sidebar - Chat List */}
      {sidebarOpen && (
        <ChatSidebar 
          onNewChat={handleNewChat}
          onSelectChat={handleSelectChat}
          onClose={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Chat Header */}
        <header className="bg-card border-b border-border flex items-center justify-between py-3 px-4">
          <div className="flex items-center gap-3">
            {!sidebarOpen && (
              <Button 
                variant="ghost" 
                size="sm"
                onClick={() => setSidebarOpen(true)}
              >
                <Menu className="h-5 w-5" />
              </Button>
            )}
            <h1 className="text-lg font-medium text-foreground">Financial Report Analysis</h1>
          </div>
          
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm">
              <Share2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="sm">
              <Download className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              onClick={() => setDocumentPanelOpen(!documentPanelOpen)}
            >
              <FileText className="h-4 w-4" />
            </Button>
          </div>
        </header>

        {/* Main Chat Area */}
        <ScrollArea className="flex-1 px-4 py-4">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* System Message */}
            <div className="bg-muted/50 border border-border rounded-lg p-4 text-center">
              <p className="text-sm text-muted-foreground">
                I'll help you analyze the financial reports you've uploaded. Ask me anything about the data.
              </p>
            </div>

            {/* Messages */}
            {messages.map((message) => (
              <ChatMessage
                key={message.id}
                role={message.role}
                content={message.content}
                citations={message.citations}
                timestamp={message.timestamp}
              />
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <EnhancedPromptInput onSend={handleSendMessage} />
      </div>

      {/* Document Panel - Right Sidebar */}
      {documentPanelOpen && (
        <DocumentPanel onClose={() => setDocumentPanelOpen(false)} />
      )}
    </div>
  );
};

export default Index;
