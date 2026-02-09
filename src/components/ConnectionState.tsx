import { ConnectionState } from '@/types/websocket';
import { Wifi, WifiOff, Loader2, AlertCircle } from 'lucide-react';

interface ConnectionStatusProps {
  state: ConnectionState;
  onConnect: () => void;
  onDisconnect: () => void;
}

export function ConnectionStatus({ state, onConnect, onDisconnect }: ConnectionStatusProps) {
  const getStatusConfig = () => {
    switch (state) {
      case 'connected':
        return {
          icon: Wifi,
          label: 'Connected',
          dotClass: 'status-dot-online',
          textClass: 'text-status-online',
        };
      case 'connecting':
        return {
          icon: Loader2,
          label: 'Connecting...',
          dotClass: 'status-dot-connecting',
          textClass: 'text-status-connecting',
        };
      case 'disconnected':
        return {
          icon: WifiOff,
          label: 'Disconnected',
          dotClass: 'status-dot-offline',
          textClass: 'text-muted-foreground',
        };
      case 'error':
        return {
          icon: AlertCircle,
          label: 'Connection Error',
          dotClass: 'status-dot-offline',
          textClass: 'text-destructive',
        };
    }
  };

  const config = getStatusConfig();
  const Icon = config.icon;

  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <span className={`status-dot ${config.dotClass}`} />
        <Icon className={`w-4 h-4 ${config.textClass} ${state === 'connecting' ? 'animate-spin' : ''}`} />
        <span className={`text-sm font-medium ${config.textClass}`}>{config.label}</span>
      </div>
      
      {state === 'disconnected' || state === 'error' ? (
        <button
          onClick={onConnect}
          className="text-xs px-3 py-1.5 rounded-md bg-primary/10 text-primary hover:bg-primary/20 transition-colors font-medium"
        >
          Connect
        </button>
      ) : state === 'connected' ? (
        <button
          onClick={onDisconnect}
          className="text-xs px-3 py-1.5 rounded-md bg-muted text-muted-foreground hover:bg-muted/80 transition-colors font-medium"
        >
          Disconnect
        </button>
      ) : null}
    </div>
  );
}
