import { Search, FileText, Settings, Brain } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navigation = () => {
  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold bg-gradient-primary bg-clip-text text-transparent">
              KnowledgeRAG
            </span>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#" className="flex items-center gap-2 text-sm font-medium text-foreground hover:text-primary transition-colors">
              <Search className="w-4 h-4" />
              Search
            </a>
            <a href="#documents" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <FileText className="w-4 h-4" />
              Documents
            </a>
            <a href="#settings" className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <Settings className="w-4 h-4" />
              Settings
            </a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <Button variant="outline" size="sm">
            Sign In
          </Button>
          <Button size="sm" className="bg-gradient-primary hover:opacity-90">
            Get Started
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Navigation;
