import { Bell, Search, User } from 'lucide-react';

export function Topbar() {
  return (
    <header className="h-16 border-b border-card-border bg-background/50 backdrop-blur-md flex items-center justify-between px-6 sticky top-0 z-10">
      <div className="flex items-center gap-4 bg-card-bg border border-card-border rounded-full px-4 py-2 w-96 text-sm">
        <Search className="w-4 h-4 text-muted" />
        <input 
          type="text" 
          placeholder="Search candidates, resumes, skills..." 
          className="bg-transparent border-none outline-none text-foreground flex-1 placeholder:text-muted"
        />
      </div>
      <div className="flex items-center gap-4">
        <button className="p-2 rounded-full hover:bg-card-bg text-muted hover:text-foreground transition-colors relative">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
        </button>
        <div className="w-8 h-8 rounded-full bg-primary/20 border border-primary/30 flex items-center justify-center text-primary">
          <User className="w-4 h-4" />
        </div>
      </div>
    </header>
  );
}
