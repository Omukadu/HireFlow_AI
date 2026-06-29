import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext.jsx";
import { settingsApi } from "../api/settings.api.js";

const NotifCtx = createContext(null);
export const useNotifications = () => useContext(NotifCtx);

export function NotificationProvider({ children }) {
  const { user } = useAuth();
  const [items, setItems] = useState([]);

  const refresh = useCallback(async () => {
    if (!user) return;
    try {
      const data = await settingsApi.notifications();
      setItems(data.items || []);
    } catch {}
  }, [user]);

  useEffect(() => { refresh(); }, [refresh]);

  const markRead = async (id) => { await settingsApi.markRead(id); refresh(); };
  const markAllRead = async () => { await settingsApi.markAllRead(); refresh(); };

  const unread = items.filter((n) => !n.read).length;
  return (
    <NotifCtx.Provider value={{ items, unread, refresh, markRead, markAllRead }}>
      {children}
    </NotifCtx.Provider>
  );
}
