import {Text,View, StyleSheet} from 'react-native'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Entypo } from '@react-native-vector-icons/entypo';
import { HomeScreen } from '../screens/HomeScreen';
import { RefurbishedScreen } from '../screens/RefurbishedScreen';
import { AccessoriesScreen } from '../screens/AccessoriesScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import CoustomAppBar from './coustomAppBar';




const Tab = createBottomTabNavigator();



HomeScreen
RefurbishedScreen
AccessoriesScreen
ProfileScreen

export default function BottomNavBar() {
  return (
    <View style={{flex:1}}>
      <CoustomAppBar title="PhoneCare"/> 
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "blue",
        
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName: string = "";

          switch (route.name) {
            case "Home": iconName = "home"; 
             break;
            case "Refurbished":
              iconName = "tools";
              break;
            case "Accessories":
              iconName = "shop";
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
    </View>
  );
}

const styles = StyleSheet.create({
  appBar: {
    height: 60,
    backgroundColor: 'white',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 4,
  },
  
  appBarTitle: {
    color: "black",
    fontSize: 18,
    fontWeight: "bold",
  },
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  
});