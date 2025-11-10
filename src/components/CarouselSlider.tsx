import React from "react";
import { View, Text, Dimensions, Image } from "react-native";
import Carousel from "react-native-reanimated-carousel";

const { width } = Dimensions.get("window");

const images = [
  {img:"https://mobimist.technopediasoft.com/uploads/1744277421932-t494z2.png"},
  {img:"https://mobimist.technopediasoft.com/uploads/1744277383003-19ktmo.png"},
  {img:"https://mobimist.technopediasoft.com/uploads/1744277403781-19j1kd.png"},
];

export default function CarouselSlider() {
  return (
    <View style={{ alignItems: "center", marginTop: -20 }}>
      <Carousel
        width={width}
        height={200}
        autoPlay={true}
        data={images}
        scrollAnimationDuration={1000}
        autoPlayInterval={3000}
        renderItem={({ item }) => (
          <View style={{ padding: 15,  width: width,  height: 200,
            }}>
            <View style={{
              borderRadius: 15,
              overflow: 'hidden',
              width: '100%',
              height: '100%',
              backgroundColor: '#fff'
            }}>
              <Image
                source={{ uri: item.img }}
                style={{ 
                  width: '100%', 
                  height: '100%',
                }}
                resizeMode="cover"
              />
            </View>
          </View>
        )}
      />
    </View>
  );
}