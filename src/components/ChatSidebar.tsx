import { useState } from "react";
import { Plus, MessageSquare, Folder, Settings, User, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface Chat {
  id: string;
  name: string;
  preview: string;
  time: string;
  active?: boolean;
}

interface ChatFolder {
  name: string;
  count: number;
}

interface ChatSidebarProps {
  onNewChat: () => void;
  onSelectChat: (chatId: string) => void;
  onClose?: () => void;
}

const ChatSidebar = ({ onNewChat, onSelectChat, onClose }: ChatSidebarProps) => {
  const [chats] = useState<Chat[]>([
    { id: '1', name: 'Financial Report Analysis', preview: 'Based on Q3 earnings...', time: '2d ago', active: true },
    { id: '2', name: 'Marketing Strategy', preview: 'The campaign targeting...', time: '3d ago' },
    { id: '3', name: 'Product Requirements', preview: 'Feature specifications for...', time: '1w ago' }
  ]);

  const [folders] = useState<ChatFolder[]>([
    { name: 'Finance', count: 5 },
    { name: 'Marketing', count: 3 },
    { name: 'Research', count: 7 }
  ]);

  return (
    <div className="w-64 bg-card border-r border-border flex flex-col h-full">
      {/* Header */}
      <div className="p-4 flex items-center justify-between border-b border-border">
        <div className="flex items-center">
          <div className="h-8 w-8 rounded-md bg-gradient-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold">K</span>
          </div>
          <span className="ml-2 font-medium text-foreground">KnowledgeRAG</span>
        </div>
        {onClose && (
          <Button variant="ghost" size="sm" className="md:hidden" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        )}
      </div>

      {/* New Chat Button */}
      <div className="p-4">
        <Button 
          onClick={onNewChat}
          className="w-full bg-primary/10 text-primary hover:bg-primary/20 border border-primary/20"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Chat
        </Button>
      </div>

      {/* Chat List */}
      <ScrollArea className="flex-1">
        <div className="px-2">
          <div className="px-2 mb-2">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Recent Chats</h2>
          </div>
          
          <div className="space-y-1">
            {chats.length > 0 ? (
              chats.map((chat) => (
                <div
                  key={chat.id}
                  onClick={() => onSelectChat(chat.id)}
                  className={`flex items-center px-2 py-2 rounded-md cursor-pointer transition-all hover-scale ${
                    chat.active 
                      ? 'bg-primary/10 border border-primary/20' 
                      : 'hover:bg-accent'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    chat.active ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                  }`}>
                    <MessageSquare className="h-4 w-4" />
                  </div>
                  
                  <div className="ml-3 flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p className={`text-sm font-medium truncate ${
                        chat.active ? 'text-primary' : 'text-foreground'
                      }`}>{chat.name}</p>
                      <p className="text-xs text-muted-foreground">{chat.time}</p>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{chat.preview}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                No chats yet. Start a new conversation!
              </div>
            )}
          </div>

          {/* Folders */}
          <div className="mt-6 px-2 mb-2">
            <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">Folders</h2>
          </div>
          
          <div className="space-y-1">
            {folders.length > 0 ? (
              folders.map((folder, index) => (
                <div key={`folder-${index}`} className="flex items-center px-2 py-2 rounded-md hover:bg-accent cursor-pointer transition-all">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                    <Folder className="h-4 w-4" />
                  </div>
                  <div className="ml-3 flex-1">
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-medium text-foreground">{folder.name}</p>
                      <p className="text-xs text-muted-foreground">{folder.count}</p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                No folders available
              </div>
            )}
          </div>
        </div>
      </ScrollArea>

      {/* User Profile */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
            <User className="h-4 w-4 text-muted-foreground" />
          </div>
          <div className="ml-3 flex-1">
            <p className="text-sm font-medium text-foreground">User</p>
            <p className="text-xs text-muted-foreground">Pro Plan</p>
          </div>
          <Button variant="ghost" size="sm">
            <Settings className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatSidebar;
