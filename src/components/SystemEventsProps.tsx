import { SystemEvent } from '@/types/websocket';
import { Activity, LogIn, LogOut, Info } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

interface SystemEventsProps {
  events: SystemEvent[];
}

export function SystemEvents({ events }: SystemEventsProps) {
  const getEventIcon = (eventType: SystemEvent['eventType']) => {
    switch (eventType) {
      case 'join':
        return LogIn;
      case 'leave':
        return LogOut;
      case 'system':
        return Info;
    }
  };

  const getEventColor = (eventType: SystemEvent['eventType']) => {
    switch (eventType) {
      case 'join':
        return 'text-status-online';
      case 'leave':
        return 'text-status-away';
      case 'system':
        return 'text-accent';
    }
  };

  return (
    <div className="glass-card p-5">
      <div className="flex items-center gap-2 mb-4">
        <Activity className="w-5 h-5 text-primary" />
        <h2 className="text-lg font-semibold">System Events</h2>
      </div>

      {events.length === 0 ? (
        <div className="text-center py-8 text-muted-foreground">
          <p className="text-sm">No events yet</p>
        </div>
      ) : (
        <ul className="space-y-2 max-h-[400px] overflow-y-auto">
          {events.map((event) => {
            const Icon = getEventIcon(event.eventType);
            const colorClass = getEventColor(event.eventType);
            
            return (
              <li
                key={event.id}
                className="flex items-start gap-3 p-3 rounded-lg bg-muted/20 event-enter"
              >
                <Icon className={`w-4 h-4 mt-0.5 ${colorClass} shrink-0`} />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground/90">{event.message}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-xs text-muted-foreground">
                      {formatDistanceToNow(new Date(event.timestamp), { addSuffix: true })}
                    </span>
                    {event.roomId && (
                      <span className="text-xs text-muted-foreground">
                        • {event.roomId}
                      </span>
                    )}
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
