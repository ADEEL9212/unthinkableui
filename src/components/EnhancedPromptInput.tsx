import { useState, useRef } from "react";
import { Code, Paperclip, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";

interface EnhancedPromptInputProps {
  onSend: (message: string) => void;
  placeholder?: string;
}

const EnhancedPromptInput = ({ onSend, placeholder = "Type / for commands, @ to cite documents..." }: EnhancedPromptInputProps) => {
  const [message, setMessage] = useState("");
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const handleSend = () => {
    const trimmedMessage = message.trim();
    if (trimmedMessage) {
      onSend(trimmedMessage);
      setMessage("");
      
      // Reset textarea height if needed
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestions = [
    "Summarize key findings",
    "Compare with previous data",
    "Extract main metrics"
  ];

  return (
    <div className="bg-card border-t border-border p-4">
      <div className="border border-input rounded-lg bg-background shadow-sm">
        {/* Formatting toolbar */}
        <div className="flex items-center px-3 py-2 border-b border-border">
          <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground">
            <Code className="h-4 w-4" />
          </Button>
          <div className="h-4 border-l border-border mx-2"></div>
          <Button variant="ghost" size="sm" className="h-7 w-7 p-0 text-muted-foreground hover:text-foreground">
            <Paperclip className="h-4 w-4" />
          </Button>
          <div className="flex-1"></div>
          <span className="text-xs text-muted-foreground">{message.length}/4000</span>
        </div>
        
        {/* Input area */}
        <div className="px-3 py-2 min-h-[80px]">
          <Textarea
            ref={textareaRef}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            className="w-full resize-none border-0 focus-visible:ring-0 focus-visible:ring-offset-0 p-0 min-h-[60px]"
            placeholder={placeholder}
          />
        </div>
        
        {/* Suggested prompts */}
        {message.length === 0 && (
          <div className="px-3 py-2 border-t border-border bg-muted/30">
            <p className="text-xs text-muted-foreground font-medium mb-2">SUGGESTED PROMPTS</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, i) => (
                <Button
                  key={i}
                  variant="outline"
                  size="sm"
                  className="h-7 text-xs"
                  onClick={() => setMessage(suggestion)}
                >
                  {suggestion}
                </Button>
              ))}
            </div>
          </div>
        )}
        
        {/* Send button */}
        <div className="px-3 py-2 flex justify-between items-center border-t border-border">
          <div className="text-xs text-muted-foreground">Press ⌘+Enter to send</div>
          <Button 
            onClick={handleSend}
            disabled={!message.trim()}
            className="bg-gradient-primary hover:opacity-90"
          >
            <span>Send</span>
            <Send className="ml-1 h-3 w-3" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default EnhancedPromptInput;
