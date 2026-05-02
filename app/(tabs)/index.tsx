import {SafeAreaView as RNSafeAreaView} from "react-native-safe-area-context";
import { View, Text, TouchableOpacity } from 'react-native';
import NotificationBell from "@/components/NotificationBell";
import {Database, ScanLine} from "lucide-react-native";
import { styled } from "nativewind";
import { useRouter } from "expo-router"
import { cleanupCards } from "@/constants/data";
import { ScrollView } from "react-native";
const SafeAreaView=styled(RNSafeAreaView)
const Index = () => {

  const router=useRouter()
  return (
    <SafeAreaView 
      className="flex-1 bg-background p-5">
      <ScrollView showsVerticalScrollIndicator={false}
      contentContainerClassName="pb-15"
       >
        {/* profile header */}
     <View className="profile-header">
        <View>
            <Text className="profile-name">Hii, Alex</Text>
            <Text className="profile-discription">Let's clean up your gallery!</Text>
        </View>
        <View className="notification-bell">
            <NotificationBell />
        </View>

     </View>
    {/* storage saved card */}
     <View className="storage-saved-card">
     <View className="storage-saved-card-header">
     <Database className="h-6 w-6" color="white"/>
     <Text className="storage-saved-card-header-text">Storage Saved</Text>
     </View>
     <View className="mb-2">
      <Text className="storage-saved-card-storage">5.3 GB</Text>
      </View>
      <Text className="storage-saved-card-description">784 Junk Files Removed</Text>
     </View>

     {/* quick actions */}

     <View className="quick-actions-header">
      <Text className="quick-actions-header-Text">Quick Actions</Text>
     </View>
      {/* button */}
     <View className="quick-action-button">
  <TouchableOpacity
   onPress={() => router.push("/scan") }
    className="quick-action-button-action"
  >
    <ScanLine className="w-5 h-5 " color="white" />
    <Text className="quick-action-button-action-text">
      Start Quick Scan
    </Text>
  </TouchableOpacity>
</View>
  
  
     <Text className="cleanup-categories-header-text">Cleanup Categories</Text>
     
       <View className="cleanup-categories">

        {
          cleanupCards.map((card)=>{
            const Icon=card.icon
            return (
              <TouchableOpacity
               key={card.path}
              //  onPress={() => router.push(card.path) }
              className="cleanup-category-card"
              >
                <View className={`${card.color} cleanup-category-card-icon`}>
                  <Icon size={24} color="white"/>
                </View>
                <Text className="cleanup-category-card-title">{card.title}</Text>
            <Text className="cleanup-card-subtitle">{card.count}</Text>
            <Text className="cleanup-card-size">{card.size}</Text>

              </TouchableOpacity>
            )
          })
        }

       </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Index;