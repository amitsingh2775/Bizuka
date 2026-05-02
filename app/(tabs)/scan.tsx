
import { View, Text,Dimensions } from 'react-native';
import {useEffect, useState} from "react"
import {ScanLine}  from "lucide-react-native"
import * as MediaLibrary from "expo-media-library"


const {width}=Dimensions.get("window")


const Scan = () => {

  const [progress,SetProgress]=useState(0)
  return (
    <View>
      <Text>Scan</Text>
    </View>
  );
};

export default Scan;