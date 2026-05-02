import { create } from "zustand";
import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Notifications from "expo-notifications";
import Constants, { AppOwnership } from 'expo-constants';
import { NotificationData } from "@/constants/data";

const storageKey = "@notification_permissions";

// Bypass check: Kya app Expo Go mein chal rahi hai?
const isExpoGo = Constants.appOwnership === AppOwnership.Expo;

export const useNotificationStore = create<NotificationState>((set) => ({
  notifications: NotificationData,
  permissionGranted: false,

  // Logic to check storage or request permission on app load
  initialize: async () => {
    try {
      // 1. Pehle AsyncStorage check karein (Yeh har jagah kaam karta hai)
      const storedPermission = await AsyncStorage.getItem(storageKey);
      
      if (storedPermission) {
        set({ permissionGranted: storedPermission === "granted" });
        return;
      }

      // 2. Agar Expo Go hai, toh native permissions mangne se crash hoga
      // Isliye yahan bypass kar rahe hain
      if (isExpoGo) {
        console.warn("[Notification Bypass]: Expo Go mein native prompt skip kiya gaya.");
        set({ permissionGranted: false });
        return;
      }

      // 3. Agar Dev Build ya Real App hai, tabhi native call karein
      const { status } = await Notifications.getPermissionsAsync();
      set({ permissionGranted: status === "granted" });
    } catch (error) {
      console.error("Initialization error:", error);
    }
  },

  addNotification: (notification) => {
    const newNotification: AppNotification = {
      ...notification,
      id: Date.now().toString(),
      timestamp: new Date(),
      read: false,
    };

    set((state) => ({
      notifications: [newNotification, ...state.notifications],
    }));
  },

  markAsRead: (id) => {
    set((state) => ({
      notifications: state.notifications.map((notif) =>
        notif.id === id ? { ...notif, read: true } : notif
      ),
    }));
  },

  markAllAsRead: () => {
    set((state) => ({
      notifications: state.notifications.map((notif) => ({
        ...notif,
        read: true,
      })),
    }));
  },

  clearAll: () => {
    set({ notifications: [] });
  },

  requestPermission: async () => {
    // 4. Manual request mein bhi bypass zaroori hai
    if (isExpoGo) {
      alert("Note: Expo Go mein native notifications disabled hain. Dev Build use karein.");
      // Testing ke liye hum dummy true set kar dete hain
      await AsyncStorage.setItem(storageKey, "granted");
      set({ permissionGranted: true });
      return;
    }

    try {
      const { status } = await Notifications.requestPermissionsAsync();
      await AsyncStorage.setItem(storageKey, status);
      set({ permissionGranted: status === "granted" });
    } catch (error) {
      console.error("Permission request error:", error);
    }
  }, 
}));