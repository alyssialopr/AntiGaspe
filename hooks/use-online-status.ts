import { useEffect, useState } from 'react';

import { onlineManager } from '@/lib/online-manager';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(onlineManager.getOnline());

  useEffect(() => onlineManager.subscribe(setIsOnline), []);

  return isOnline;
}
