type Listener = (isOnline: boolean) => void;

class OnlineManager {
  private online = true;
  private listeners = new Set<Listener>();

  setOnline(online: boolean) {
    if (this.online === online) return;
    this.online = online;
    this.listeners.forEach((listener) => listener(online));
  }

  getOnline() {
    return this.online;
  }

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export const onlineManager = new OnlineManager();
