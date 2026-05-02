import {View, Text,TouchableOpacity} from "react-native";
import { Bell } from "lucide-react-native";
import {useRouter} from "expo-router";
import { useNotificationStore } from "@/store/useNotificationStore";


const NotificationBell=()=>{
    const router=useRouter();
    const notifications=useNotificationStore((state)=>state.notifications);
    const unreadCount=notifications.filter(notif=>!notif.read).length;

    return (
        <TouchableOpacity >
            <Bell size={35} color="#081126" />
            {
                unreadCount > 0 && (
                    <View 
          className="absolute top-[-1] right-[-1] bg-red-500 rounded-full flex items-center justify-center"
          style={{ minWidth: 18, height: 18, paddingHorizontal: 4 }}
        >
          <Text className="text-white text-[10px] font-bold text-center">
            {unreadCount > 9 ? "9+" : unreadCount}
          </Text>
        </View>
                )
            }
        </TouchableOpacity>
    )
}

export default NotificationBell;