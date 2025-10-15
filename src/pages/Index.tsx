import { useState } from "react";
import Navigation from "@/components/Navigation";
import SearchBar from "@/components/SearchBar";
import SearchResults from "@/components/SearchResults";
import DocumentUpload from "@/components/DocumentUpload";
import { ArrowRight, Zap, Shield, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Index = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showResults, setShowResults] = useState(false);

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setShowResults(true);
  };

  // Mock data for results
  const mockResults = [
    {
      id: '1',
      title: 'Understanding RAG Architecture',
      snippet: 'Retrieval-Augmented Generation (RAG) combines the benefits of retrieval-based and generation-based approaches. It retrieves relevant documents and uses them as context for generating accurate, grounded responses.',
      source: 'technical-docs.pdf',
      date: '2024-01-15',
    },
    {
      id: '2',
      title: 'Implementation Best Practices',
      snippet: 'When implementing a RAG system, consider chunking strategies, embedding models, and vector database selection. Proper document preprocessing is crucial for optimal retrieval quality.',
      source: 'best-practices.md',
      date: '2024-02-20',
    },
    {
      id: '3',
      title: 'Performance Optimization Guide',
      snippet: 'Optimize your RAG pipeline by fine-tuning retrieval parameters, using hybrid search approaches, and implementing caching strategies. Monitor latency and accuracy metrics continuously.',
      source: 'optimization.pdf',
      date: '2024-03-10',
    },
  ];

  const mockAnswer = {
    text: 'RAG (Retrieval-Augmented Generation) is an AI architecture that enhances language models by incorporating external knowledge retrieval. It works by first retrieving relevant documents from a knowledge base, then using those documents as context for the language model to generate accurate, grounded responses. This approach significantly reduces hallucinations and enables the model to provide up-to-date information beyond its training data.',
    citations: [
      { text: 'RAG combines retrieval and generation for accurate responses', source: 'technical-docs.pdf' },
      { text: 'Proper implementation requires careful consideration of chunking and embedding strategies', source: 'best-practices.md' },
    ],
  };

  return (
    <div className="min-h-screen bg-gradient-subtle">
      <Navigation />
      
      <main className="container mx-auto px-4 py-12">
        {!showResults ? (
          <>
            {/* Hero Section */}
            <section className="max-w-5xl mx-auto text-center py-20">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                AI-Powered Knowledge Search
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
                Search Your Documents
                <br />
                Like Never Before
              </h1>
              
              <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto">
                Upload your knowledge base and get instant, AI-synthesized answers with source citations. 
                Built with RAG technology for accurate, grounded responses.
              </p>

              <div className="mb-16">
                <SearchBar onSearch={handleSearch} documentCount={42} />
              </div>

              {/* Feature Cards */}
              <div className="grid md:grid-cols-3 gap-6 mt-20">
                <Card className="p-6 text-left hover:shadow-elegant transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                    <Zap className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Lightning Fast</h3>
                  <p className="text-sm text-muted-foreground">
                    Get instant answers from your entire document library in milliseconds
                  </p>
                </Card>

                <Card className="p-6 text-left hover:shadow-elegant transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                    <Shield className="w-6 h-6 text-secondary" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">Accurate & Cited</h3>
                  <p className="text-sm text-muted-foreground">
                    Every answer includes source citations so you can verify the information
                  </p>
                </Card>

                <Card className="p-6 text-left hover:shadow-elegant transition-shadow">
                  <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                    <Sparkles className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-lg font-semibold mb-2">AI-Synthesized</h3>
                  <p className="text-sm text-muted-foreground">
                    Get comprehensive answers synthesized from multiple sources
                  </p>
                </Card>
              </div>
            </section>

            {/* Document Upload Section */}
            <section id="documents" className="max-w-4xl mx-auto mt-20">
              <DocumentUpload />
            </section>

            {/* CTA Section */}
            <section className="max-w-3xl mx-auto text-center py-20 mt-20">
              <div className="rounded-2xl bg-gradient-hero p-12 border">
                <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-muted-foreground mb-8">
                  Upload your first document and experience the power of AI-driven search
                </p>
                <Button size="lg" className="bg-gradient-primary hover:opacity-90">
                  Start Searching
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </div>
            </section>
          </>
        ) : (
          <div className="max-w-7xl mx-auto">
            <div className="mb-8">
              <Button 
                variant="ghost" 
                onClick={() => setShowResults(false)}
                className="mb-4"
              >
                ← Back to Home
              </Button>
              <SearchBar onSearch={handleSearch} documentCount={42} />
            </div>
            
            <SearchResults 
              results={mockResults}
              synthesizedAnswer={mockAnswer}
              isLoading={false}
            />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
