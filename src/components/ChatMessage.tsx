import { Sparkles, ThumbsUp, ThumbsDown, Copy, CornerDownRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Citation {
  number: number;
  text: string;
  source: string;
}

interface ChatMessageProps {
  role: 'user' | 'assistant';
  content: string;
  citations?: Citation[];
  timestamp?: string;
}

const ChatMessage = ({ role, content, citations, timestamp }: ChatMessageProps) => {
  if (!content) {
    return null;
  }

  if (role === 'user') {
    return (
      <div className="flex justify-end animate-fade-in">
        <div className="max-w-3xl bg-primary/10 rounded-lg p-4 text-foreground border border-primary/20">
          <p>{content}</p>
          {timestamp && (
            <div className="flex justify-end mt-1">
              <span className="text-xs text-muted-foreground">{timestamp}</span>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="flex animate-fade-in">
      <div className="flex-shrink-0 mr-3">
        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center">
          <Sparkles className="h-4 w-4 text-primary" />
        </div>
      </div>
      
      <div className="flex-1 max-w-3xl bg-card rounded-lg shadow-soft p-4 border border-border">
        <div className="prose prose-sm max-w-none text-foreground">
          <p>{content}</p>
        </div>
        
        {citations && citations.length > 0 && (
          <div className="mt-4 pt-3 border-t border-border">
            <p className="text-xs font-medium text-muted-foreground mb-1">SOURCES</p>
            <div className="space-y-1">
              {citations.map((citation) => (
                <div key={citation.number} className="text-xs text-muted-foreground flex">
                  <span className="text-primary font-medium mr-1">[{citation.number}]</span>
                  <span>{citation.text} - <span className="text-foreground">{citation.source}</span></span>
                </div>
              ))}
            </div>
          </div>
        )}
        
        {/* Actions */}
        <div className="mt-3 flex items-center gap-2 text-xs">
          <Button variant="ghost" size="sm" className="h-7 text-muted-foreground hover:text-foreground">
            <ThumbsUp className="h-3 w-3 mr-1" />
            <span>Helpful</span>
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-muted-foreground hover:text-foreground">
            <ThumbsDown className="h-3 w-3 mr-1" />
            <span>Not helpful</span>
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-muted-foreground hover:text-foreground">
            <Copy className="h-3 w-3 mr-1" />
            <span>Copy</span>
          </Button>
          <Button variant="ghost" size="sm" className="h-7 text-muted-foreground hover:text-foreground">
            <CornerDownRight className="h-3 w-3 mr-1" />
            <span>Continue</span>
          </Button>
        </div>

        {timestamp && (
          <div className="flex justify-end mt-1">
            <span className="text-xs text-muted-foreground">{timestamp}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatMessage;
