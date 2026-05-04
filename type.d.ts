import { LucideIcon } from "lucide-react-native"

declare global {
    interface AppTab {
        name: string;
        title: string;
        icon: LucideIcon;
    }
    interface TabIconProps {
        focused: boolean;
        icon: LucideIcon;
    }

    interface HomeDetails {
        name: string;
        tagLine: string
    }
    interface AppNotification {
        id: string;
        title: string;
        message: string;
        type: "duplicate" | "screenshot" | "blur" | "large";
        timestamp: Date;
        read: boolean;
    }
    interface NotificationState {
        notifications: AppNotification[];
        permissionGranted: boolean;

        // Actions
        initialize: () => Promise<void>;
        addNotification: (notification: Omit<AppNotification, "id" | "timestamp" | "read">) => void;
        markAsRead: (id: string) => void;
        markAllAsRead: () => void;
        clearAll: () => void;
        requestPermission: () => Promise<void>;
    }
    interface Stats{
      duplicates:number,
      space:string
    }
}

export { };