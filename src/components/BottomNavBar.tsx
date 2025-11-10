import {View, StatusBar} from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Entypo } from '@react-native-vector-icons/entypo';
import { HomeScreen } from '../screens/HomeScreen';
import { RefurbishedScreen } from '../screens/RefurbishedScreen';
import { AccessoriesScreen } from '../screens/AccessoriesScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import CoustomAppBar from './coustomAppBar';
import { SafeAreaView } from 'react-native-safe-area-context';




const Tab = createBottomTabNavigator();



HomeScreen
RefurbishedScreen
AccessoriesScreen
ProfileScreen

export default function BottomNavBar() {
  return (
    <>
    <StatusBar hidden={true} />
     <SafeAreaView style={{flex:1, backgroundColor: 'white'}}>
      <CoustomAppBar title="PhoneCare"/> 
      <Tab.Navigator
         screenOptions={({ route }) => ({
         headerShown: false,
         tabBarActiveTintColor: "#04CEF7",
        
         tabBarInactiveTintColor: "gray",
         tabBarIcon: ({ color, size }) => {
          let iconName: string = "";

          switch (route.name) {
            case "Home": iconName = "home"; 
             break;
            case "Refurbished":
              iconName = "mobile";
              break;
            case "Accessories":
              iconName = "tools";
              break;
            case "Profile":
              iconName = "user";
              break;
          }

          return <Entypo name={iconName as any} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Refurbished" component={RefurbishedScreen} />
      <Tab.Screen name="Accessories" component={AccessoriesScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
    </SafeAreaView>
     </>
  );
}

