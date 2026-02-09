import { Room } from '@/types/websocket';
import { DoorOpen, Users } from 'lucide-react';

interface RoomListProps {
  rooms: Room[];
  currentRoomId?: string;
  onRoomClick: (roomId: string) => void;
}

export function RoomList({ rooms, currentRoomId, onRoomClick }: RoomListProps) {
  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <DoorOpen className="w-5 h-5 text-accent" />
        <h2 className="text-lg font-semibold">Active Rooms</h2>
        <span className="ml-auto text-sm font-mono bg-accent/10 text-accent px-2 py-0.5 rounded-md">
          {rooms.length}
        </span>
      </div>

      {rooms.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-sm">No active rooms</p>
        </div>
      ) : (
        <ul className="space-y-2 max-h-[300px] overflow-y-auto">
          {rooms.map((room) => (
            <li key={room.id}>
              <button
                onClick={() => onRoomClick(room.id)}
                className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all text-left ${
                  currentRoomId === room.id
                    ? 'bg-accent/20 border border-accent/30'
                    : 'bg-muted/30 hover:bg-muted/50 border border-transparent'
                }`}
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center">
                  <DoorOpen className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{room.name}</p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Users className="w-3 h-3" />
                    <span>{room.userCount} {room.userCount === 1 ? 'user' : 'users'}</span>
                  </div>
                </div>
                {currentRoomId === room.id && (
                  <span className="text-xs text-accent font-medium">Active</span>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
