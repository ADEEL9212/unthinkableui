import { useState, FormEvent } from "react";
import { Search, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SearchBarProps {
  onSearch?: (query: string) => void;
  documentCount?: number;
}

const SearchBar = ({ onSearch, documentCount = 42 }: SearchBarProps) => {
  const [query, setQuery] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (query.trim() && onSearch) {
      onSearch(query);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto">
      <form onSubmit={handleSubmit} className="relative animate-fade-in">
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-muted-foreground group-focus-within:text-primary transition-colors" />
          </div>
          
          <input
            type="text"
            className="block w-full pl-12 pr-32 py-5 border border-input rounded-xl 
                      focus:ring-2 focus:ring-ring focus:border-primary
                      bg-card shadow-soft text-foreground placeholder-muted-foreground
                      transition-all duration-300 text-base
                      hover:shadow-elegant focus:shadow-elegant"
            placeholder="Ask anything about your documents..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          
          <Button
            type="submit"
            className="absolute inset-y-2 right-2 bg-gradient-primary hover:opacity-90 transition-opacity"
            size="sm"
          >
            <Sparkles className="w-4 h-4 mr-2" />
            Search
          </Button>
        </div>
        
        <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
          <div className="flex items-center">
            <FileText className="h-4 w-4 mr-1.5" />
            <span>Searching across {documentCount} documents</span>
          </div>
          <button 
            type="button"
            className="text-primary hover:underline font-medium"
          >
            Advanced filters
          </button>
        </div>
      </form>

      {/* Quick suggestions */}
      <div className="mt-6 flex flex-wrap gap-2">
        <span className="text-xs text-muted-foreground font-medium">Try asking:</span>
        {[
          "Summarize key findings",
          "Compare approaches",
          "Show examples"
        ].map((suggestion, i) => (
          <button
            key={i}
            onClick={() => setQuery(suggestion)}
            className="text-xs px-3 py-1.5 rounded-full bg-muted text-muted-foreground hover:bg-primary hover:text-primary-foreground transition-colors"
          >
            {suggestion}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SearchBar;
