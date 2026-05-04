import { Home, ScanLine, History, Settings, FileImage, Camera, Cloudy, Copy } from "lucide-react-native";


export const AppTabs: AppTab[] = [
  { name: "index", title: "Home", icon: Home },
  { name: "scan", title: "Scan", icon: ScanLine },
  { name: "history", title: "History", icon: History },
  { name: "settings", title: "Settings", icon: Settings },
];

export const HomeDetails:HomeDetails={
   name:"Amit",
    tagLine:"Let's clean up your gallery!"
}

export const NotificationData: AppNotification[] = [
  {
    id: "1",
    title: "New Notification",
    message: "You have a new notification.",
    type: "duplicate",
    timestamp: new Date(),
    read: false
  }

]

export const cleanupCards = [
    {
      icon: Copy,
      title: "Duplicate Photos",
      count: "342 duplicates",
      size: "1.2 GB",
      color: "bg-accent",
      path: "/duplicates",
    },
    {
      icon: Camera,
      title: "Screenshots",
      count: "128 screenshots",
      size: "456 MB",
      color: "bg-halfgreen",
      path: "/screenshots",
    },
    {
      icon: Cloudy,
      title: "Blurry Photos",
      count: "89 blurry",
      size: "234 MB",
      color: "bg-halfpurple",
      path: "/blur",
    },
    {
      icon: FileImage,
      title: "Large Files",
      count: "45 large files",
      size: "3.4 GB",
      color: "bg-yellow",
      path: "/large-files",
    },
  ];
  
export const getCircleProps = (radius: number, progress: number) => {
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return {
    circumference,
    strokeDashoffset,
  };
};