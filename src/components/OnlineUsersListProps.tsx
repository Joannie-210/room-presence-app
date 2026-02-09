import { User } from '@/types/websocket';
import { Users } from 'lucide-react';

interface OnlineUsersListProps {
  users: User[];
  currentUsername?: string;
}

export function OnlineUsersList({ users, currentUsername }: OnlineUsersListProps) {
  const getStatusDotClass = (status: User['status']) => {
    switch (status) {
      case 'online':
        return 'status-dot-online';
      case 'away':
        return 'status-dot-away';
      case 'offline':
        return 'status-dot-offline';
    }
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Users className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold">Online Users</h2>
        <span className="ml-auto text-sm font-mono bg-primary/10 text-primary px-2 py-0.5 rounded-md">
          {users.length}
        </span>
      </div>

      {users.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-sm">No users online</p>
        </div>
      ) : (
        <ul className="space-y-2 max-h-[300px] overflow-y-auto">
          {users.map((user) => (
            <li
              key={user.id}
              className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors user-enter"
            >
              <span className={`status-dot ${getStatusDotClass(user.status)}`} />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium truncate">
                  {user.username}
                  {user.username === currentUsername && (
                    <span className="ml-2 text-xs text-primary">(you)</span>
                  )}
                </p>
                {user.roomId && (
                  <p className="text-xs text-muted-foreground truncate">
                    in {user.roomId}
                  </p>
                )}
              </div>
              <span className="text-xs text-muted-foreground capitalize">{user.status}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
