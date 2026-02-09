import { useState } from 'react';
import { LogIn, DoorOpen, User, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

interface JoinRoomFormProps {
  onJoin: (username: string, roomId: string) => void;
  isConnected: boolean;
  isJoined: boolean;
  onLeave: () => void;
  currentUsername?: string;
  currentRoom?: string;
}

const SUGGESTED_ROOMS = ['general', 'engineering', 'design', 'random'];

export function JoinRoomForm({
  onJoin,
  isConnected,
  isJoined,
  onLeave,
  currentUsername,
  currentRoom,
}: JoinRoomFormProps) {
  const [username, setUsername] = useState('');
  const [roomId, setRoomId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username.trim() && roomId.trim()) {
      onJoin(username.trim(), roomId.trim());
    }
  };

  const handleQuickJoin = (room: string) => {
    if (username.trim()) {
      onJoin(username.trim(), room);
    } else {
      setRoomId(room);
    }
  };

  if (isJoined) {
    return (
      <div className="glass-card p-6">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
            <User className="w-6 h-6 text-primary" />
          </div>
          <div>
            <p className="font-semibold">{currentUsername}</p>
            <p className="text-sm text-muted-foreground">
              in <span className="text-accent font-medium">{currentRoom}</span>
            </p>
          </div>
          <div className="ml-auto">
            <span className="status-dot status-dot-online" />
          </div>
        </div>
        
        <Button
          variant="outline"
          onClick={onLeave}
          className="w-full border-destructive/30 text-destructive hover:bg-destructive/10 hover:text-destructive"
        >
          Leave Room
        </Button>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-6">
        <LogIn className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold">Join a Room</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="username" className="block text-sm font-medium text-muted-foreground mb-2">
            Your Name
          </label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="username"
              type="text"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="pl-10 bg-muted/50 border-border/50 focus:border-primary"
            />
          </div>
        </div>

        <div>
          <label htmlFor="roomId" className="block text-sm font-medium text-muted-foreground mb-2">
            Room Name
          </label>
          <div className="relative">
            <DoorOpen className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="roomId"
              type="text"
              placeholder="Enter room name"
              value={roomId}
              onChange={(e) => setRoomId(e.target.value)}
              className="pl-10 bg-muted/50 border-border/50 focus:border-primary"
            />
          </div>
        </div>

        <div>
          <p className="text-xs text-muted-foreground mb-2">Quick join:</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTED_ROOMS.map((room) => (
              <button
                key={room}
                type="button"
                onClick={() => handleQuickJoin(room)}
                className="text-xs px-3 py-1.5 rounded-md bg-muted/50 text-muted-foreground hover:bg-accent/20 hover:text-accent transition-colors"
              >
                #{room}
              </button>
            ))}
          </div>
        </div>

        <Button
          type="submit"
          disabled={!username.trim() || !roomId.trim() || !isConnected}
          className="w-full bg-gradient-to-r from-primary to-accent text-primary-foreground font-medium"
        >
          Join Room
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>

        {!isConnected && (
          <p className="text-xs text-center text-muted-foreground">
            Connect to the server first to join a room
          </p>
        )}
      </form>
    </div>
  );
}
