import { useState, useRef } from "react";
import { Upload, FileText, X, CheckCircle, Search, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useToast } from "@/hooks/use-toast";

interface UploadedFile {
  id: string;
  name: string;
  size: string;
  date: string;
  status: 'uploading' | 'processing' | 'complete';
  progress: number;
  type: string;
}

interface DocumentPanelProps {
  onClose?: () => void;
}

const DocumentPanel = ({ onClose }: DocumentPanelProps) => {
  const [files, setFiles] = useState<UploadedFile[]>([
    { id: '1', name: 'Q3_Financial_Report.pdf', size: '2.4 MB', date: 'Oct 12', status: 'complete', progress: 100, type: 'pdf' },
    { id: '2', name: 'Annual_Projections.xlsx', size: '1.8 MB', date: 'Oct 10', status: 'complete', progress: 100, type: 'xlsx' }
  ]);
  const [activeTab, setActiveTab] = useState<'uploaded' | 'results'>('uploaded');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  const simulateUpload = (fileId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += 10;
      setFiles(prev => prev.map(f => 
        f.id === fileId 
          ? { ...f, progress, status: progress < 100 ? 'uploading' : 'processing' as const }
          : f
      ));

      if (progress >= 100) {
        clearInterval(interval);
        setTimeout(() => {
          setFiles(prev => prev.map(f => 
            f.id === fileId ? { ...f, status: 'complete' } : f
          ));
          toast({
            title: "Upload complete",
            description: "File processed successfully",
          });
        }, 1000);
      }
    }, 300);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    
    selectedFiles.forEach(file => {
      // Validate size (50MB limit)
      if (file.size > 50 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: `${file.name} exceeds 50MB limit`,
          variant: "destructive",
        });
        return;
      }

      const fileExtension = file.name.split('.').pop()?.toLowerCase() || 'unknown';
      const newFile: UploadedFile = {
        id: crypto.randomUUID(),
        name: file.name,
        size: formatFileSize(file.size),
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
        status: 'uploading',
        progress: 0,
        type: fileExtension
      };

      setFiles(prev => [newFile, ...prev]);
      simulateUpload(newFile.id);
    });

    // Reset input
    if (e.target) e.target.value = '';
  };

  const handleRemoveFile = (fileId: string) => {
    setFiles(prev => prev.filter(f => f.id !== fileId));
    toast({
      title: "File removed",
      description: "Document has been deleted",
    });
  };

  const getFileIcon = (type: string) => {
    const iconClass = "h-5 w-5";
    switch (type) {
      case 'pdf':
        return <FileText className={`${iconClass} text-red-500`} />;
      case 'xlsx':
      case 'xls':
        return <FileText className={`${iconClass} text-green-500`} />;
      case 'docx':
      case 'doc':
        return <FileText className={`${iconClass} text-blue-500`} />;
      default:
        return <FileText className={`${iconClass} text-muted-foreground`} />;
    }
  };

  return (
    <div className="w-72 bg-card border-l border-border flex flex-col h-full">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".pdf,.docx,.doc,.txt,.md,.xlsx,.xls"
        onChange={handleFileSelect}
        className="hidden"
      />

      {/* Header */}
      <div className="p-4 border-b border-border flex items-center justify-between">
        <h2 className="font-medium text-foreground">Documents</h2>
        <div className="flex items-center gap-2">
          <Button 
            variant="ghost" 
            size="sm"
            onClick={() => fileInputRef.current?.click()}
          >
            <Upload className="h-4 w-4" />
          </Button>
          {onClose && (
            <Button variant="ghost" size="sm" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {/* Search */}
      <div className="p-4 border-b border-border">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            className="pl-10"
            placeholder="Search documents..."
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-border">
        <button
          onClick={() => setActiveTab('uploaded')}
          className={`flex-1 py-2 px-4 text-sm text-center border-b-2 transition-colors ${
            activeTab === 'uploaded'
              ? 'border-primary text-primary font-medium'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Uploaded
        </button>
        <button
          onClick={() => setActiveTab('results')}
          className={`flex-1 py-2 px-4 text-sm text-center border-b-2 transition-colors ${
            activeTab === 'results'
              ? 'border-primary text-primary font-medium'
              : 'border-transparent text-muted-foreground hover:text-foreground'
          }`}
        >
          Results
        </button>
      </div>

      {/* Document List */}
      <ScrollArea className="flex-1">
        <div className="p-2 space-y-2">
          {files.map((file) => (
            <div key={file.id} className="group p-2 hover:bg-accent rounded-md cursor-pointer transition-all">
              <div className="flex items-start">
                {/* Document icon */}
                <div className="w-10 h-12 bg-muted rounded border border-border flex items-center justify-center shrink-0">
                  {getFileIcon(file.type)}
                </div>
                
                {/* Document info */}
                <div className="ml-3 flex-1 min-w-0">
                  <p className="text-sm font-medium text-foreground truncate">{file.name}</p>
                  <div className="flex items-center mt-1">
                    <span className="text-xs text-muted-foreground">{file.size}</span>
                    <span className="mx-1 text-muted-foreground">•</span>
                    <span className="text-xs text-muted-foreground">{file.date}</span>
                  </div>

                  {/* Progress bar for uploading files */}
                  {file.status !== 'complete' && (
                    <div className="mt-2">
                      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gradient-primary transition-all"
                          style={{ width: `${file.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-muted-foreground mt-1">{file.progress}%</span>
                    </div>
                  )}
                </div>
                
                {/* Actions */}
                <div className="ml-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  {file.status === 'complete' && (
                    <Button variant="ghost" size="sm" className="h-7 w-7 p-0">
                      <Eye className="h-3 w-3" />
                    </Button>
                  )}
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    className="h-7 w-7 p-0"
                    onClick={() => handleRemoveFile(file.id)}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
};

export default DocumentPanel;
