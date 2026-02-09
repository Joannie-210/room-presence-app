import { Room } from '@/types/websocket';
import { Users, User, Clock } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface RoomDetailsProps {
  room: Room | null;
  currentUsername?: string;
}

export function RoomDetails({ room, currentUsername }: RoomDetailsProps) {
  if (!room) {
    return (
      <div className="glass-card p-6 h-full flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-2xl bg-muted/30 flex items-center justify-center mb-4">
          <Users className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-semibold text-muted-foreground mb-2">No Room Selected</h3>
        <p className="text-sm text-muted-foreground">
          Join a room to see presence details
        </p>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-accent/30 to-primary/30 flex items-center justify-center">
          <Users className="w-7 h-7 text-accent" />
        </div>
        <div>
          <h3 className="text-xl font-semibold">{room.name}</h3>
          <p className="text-sm text-muted-foreground">
            {room.userCount} {room.userCount === 1 ? 'member' : 'members'} in room
          </p>
        </div>
      </div>

      <div className="border-t border-border/50 pt-4">
        <h4 className="text-sm font-medium text-muted-foreground mb-3">Room Members</h4>
        
        {room.users.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-4">
            No users in this room
          </p>
        ) : (
          <ul className="space-y-3">
            {room.users.map((user) => (
              <li
                key={user.id}
                className="flex items-center gap-3 p-3 rounded-xl bg-muted/20 hover:bg-muted/30 transition-colors"
              >
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary/30 to-accent/30 flex items-center justify-center">
                    <User className="w-5 h-5 text-primary" />
                  </div>
                  <span className={`absolute -bottom-0.5 -right-0.5 status-dot ${
                    user.status === 'online' ? 'status-dot-online' :
                    user.status === 'away' ? 'status-dot-away' : 'status-dot-offline'
                  } ring-2 ring-card`} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">
                    {user.username}
                    {user.username === currentUsername && (
                      <span className="ml-2 text-xs text-primary">(you)</span>
                    )}
                  </p>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3 h-3" />
                    <span>
                      Last seen {formatDistanceToNow(new Date(user.lastSeen), { addSuffix: true })}
                    </span>
                  </div>
                </div>

                <span className={`text-xs px-2 py-1 rounded-md font-medium ${
                  user.status === 'online' ? 'bg-status-online/10 text-status-online' :
                  user.status === 'away' ? 'bg-status-away/10 text-status-away' :
                  'bg-muted text-muted-foreground'
                }`}>
                  {user.status}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
