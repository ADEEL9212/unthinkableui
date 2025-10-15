import { FileText, ExternalLink, ThumbsUp, ThumbsDown, RefreshCw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface SearchResult {
  id: string;
  title: string;
  snippet: string;
  source: string;
  date: string;
  highlightText?: string;
}

interface Citation {
  text: string;
  source: string;
}

interface SynthesizedAnswer {
  text: string;
  citations: Citation[];
}

interface SearchResultsProps {
  results: SearchResult[];
  synthesizedAnswer: SynthesizedAnswer;
  isLoading?: boolean;
}

const SearchResults = ({ results, synthesizedAnswer, isLoading = false }: SearchResultsProps) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 mt-8 animate-fade-in">
      {/* Search Results Column */}
      <div className="lg:col-span-2 space-y-4">
        <h2 className="text-lg font-semibold text-foreground flex items-center">
          <FileText className="h-5 w-5 mr-2 text-primary" />
          Document Matches
        </h2>
        
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <Card key={i} className="animate-pulse p-4">
              <div className="h-4 bg-muted rounded w-3/4 mb-3"></div>
              <div className="h-3 bg-muted rounded w-1/2 mb-3"></div>
              <div className="h-20 bg-muted rounded w-full"></div>
            </Card>
          ))
        ) : (
          results.map((result) => (
            <Card 
              key={result.id} 
              className="p-4 border-l-4 border-l-primary hover:shadow-elegant transition-shadow cursor-pointer"
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-foreground line-clamp-1">{result.title}</h3>
                <span className="text-xs text-muted-foreground whitespace-nowrap ml-2">{result.source}</span>
              </div>
              
              <p className="text-sm text-muted-foreground mt-2 line-clamp-3">
                {result.snippet}
              </p>
              
              <div className="mt-4 flex justify-between items-center text-xs">
                <span className="text-muted-foreground">{result.date}</span>
                <button className="text-primary hover:underline flex items-center gap-1 font-medium">
                  View document
                  <ExternalLink className="h-3 w-3" />
                </button>
              </div>
            </Card>
          ))
        )}
      </div>
      
      {/* AI Synthesis Column */}
      <div className="lg:col-span-3">
        <Card className="p-6 shadow-elegant">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <span className="text-white text-sm font-bold">AI</span>
            </div>
            <h2 className="text-lg font-semibold text-foreground">Synthesized Answer</h2>
          </div>
          
          {isLoading ? (
            <div className="animate-pulse space-y-3">
              <div className="h-4 bg-muted rounded w-full"></div>
              <div className="h-4 bg-muted rounded w-5/6"></div>
              <div className="h-4 bg-muted rounded w-4/6"></div>
              <div className="h-4 bg-muted rounded w-full"></div>
            </div>
          ) : (
            <>
              <div className="prose prose-sm max-w-none">
                <p className="text-foreground leading-relaxed">{synthesizedAnswer.text}</p>
              </div>
              
              {/* Citations */}
              <div className="mt-6 pt-6 border-t">
                <h3 className="text-sm font-semibold text-foreground mb-3">Sources</h3>
                <div className="space-y-2">
                  {synthesizedAnswer.citations.map((citation, i) => (
                    <div key={i} className="text-xs bg-muted/50 rounded-lg p-3 flex items-start gap-2">
                      <span className="text-primary font-semibold shrink-0">[{i+1}]</span>
                      <span className="text-muted-foreground">
                        {citation.text} - <button className="text-primary hover:underline font-medium">{citation.source}</button>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Feedback & Actions */}
              <div className="mt-6 pt-6 border-t flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-muted-foreground">Was this helpful?</span>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ThumbsUp className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                    <ThumbsDown className="h-4 w-4" />
                  </Button>
                </div>
                <Button variant="outline" size="sm">
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Regenerate
                </Button>
              </div>
            </>
          )}
          
          {/* Follow-up Questions */}
          {!isLoading && (
            <div className="mt-6 pt-6 border-t">
              <h3 className="text-sm font-semibold text-foreground mb-3">Follow-up questions</h3>
              <div className="flex flex-wrap gap-2">
                {[
                  "How does this compare to X?",
                  "Show more examples",
                  "Explain in simpler terms"
                ].map((q, i) => (
                  <button
                    key={i}
                    className="text-xs bg-primary/10 text-primary py-2 px-3 rounded-full hover:bg-primary/20 transition-colors font-medium"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default SearchResults;
