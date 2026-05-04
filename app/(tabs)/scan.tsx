import { View, Text, Dimensions } from 'react-native';
import { useEffect, useState } from "react"
import * as MediaLibrary from "expo-media-library"
import { useRouter } from 'expo-router';
import { getCircleProps } from "@/constants/data"
import Svg, { Circle } from 'react-native-svg';
import { ScanLine } from 'lucide-react-native';




const { width } = Dimensions.get("window")
const redius = 80

const Scan = () => {
  const router = useRouter();
  const [progress, SetProgress] = useState(0)
  const [fileScanned, SetFileScanned] = useState(0)
  const [stats, SetStats] = useState<Stats>({ duplicates: 0, space: "0" })

  useEffect(() => {
    StartScanFile()
  }, [])

  const StartScanFile = async () => {
    //check for permission
    const { status } = await MediaLibrary.requestPermissionsAsync()
    if (status !== "granted") {
      router.back()
      return;
    }
    //fetching all photo and video
    const media = await MediaLibrary.getAssetsAsync({
      mediaType: ["photo", "video"],
      first: 1000,
    })

    const totalFiles = media.assets.length
    let duplicateCount = 0
    let totalSizeInBytes = 0

    //Hash map duplicates check karne ke liye (Simple logic: Same Size + Same Filename)
    const fileMap = new Map()

    // iterate all files
    for (let i = 0; i < totalFiles; i++) {
      const asset = media.assets[i]
      const info = await MediaLibrary.getAssetInfoAsync(asset)
      const FileSize = (info as any).size || 0

      // duplicate logic
      if (fileMap.has(FileSize)) {
        duplicateCount++
        totalSizeInBytes += FileSize
      } else {
        fileMap.set(FileSize, asset.filename)
      }

      SetFileScanned(i + 1)
      SetProgress(((i + 1) / totalFiles) * 100)
      SetStats({
        duplicates: duplicateCount,
        space: (totalSizeInBytes / (1024 * 1024 * 1024)).toFixed(2)
      })
    }
    
    setTimeout(() => {
      router.push("/")
    }, 1500)
  }

  const { circumference, strokeDashoffset } = getCircleProps(redius, progress);

  return (
    <View className="scan-container">
      <View className="scan-circle-wrapper">
        <Svg
          width="256"
          height="256"
          viewBox="0 0 256 256"
          style={{ transform: [{ rotate: '-90deg' }] }}
        >
          <Circle
            cx="128"
            cy="128"
            r={redius}
            stroke="#F7F1E3"
            strokeWidth="12"
            fill="none"
          />
          <Circle
            cx="128"
            cy="128"
            r={redius}
            stroke="#EA7A53"
            strokeWidth="12"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
          />
        </Svg>

        <View className="scan-circle-inner">
          <ScanLine className="scan-icon-style" color="#EA7A53" size={46} />
          <Text className="scan-progress-text">{Math.round(progress)}%</Text>
        </View>
      </View>

      <Text className="scan-title">Scaning Your Device</Text>
      <Text className="scan-subtitle">
        Analyzing Photos and Videos...
      </Text>

      <View className="scan-stats-card">
        <View className="scan-stats-row">
          <Text className="scan-stats-label"> File Scanned</Text>
          <Text className="scan-stats-value-yellow">{fileScanned}</Text>
        </View>
        
        <View className="scan-stats-row">
          <Text className="scan-stats-label">Duplicates Found</Text>
          <Text className="scan-stats-value-terracotta">{stats.duplicates}</Text>
        </View>
        
        <View className="scan-stats-row">
          <Text className="scan-stats-label-extrabold">Space Saved</Text>
          <Text className="scan-stats-value-green">{stats.space} GB</Text>
        </View>
      </View>
    </View>
  );
};

export default Scan;