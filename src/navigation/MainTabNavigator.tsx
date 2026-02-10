import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home, PawPrint, MapPin, Settings } from 'lucide-react-native';
import { View, Text, StyleSheet, Platform } from 'react-native';

const Tab = createBottomTabNavigator();

const TAB_CONFIG: Record<string, { icon: any; label: string }> = {
  Home: { icon: Home, label: 'Home' },
  Nearby: { icon: MapPin, label: 'Nearby' },
  Pets: { icon: PawPrint, label: 'Pets' },
  Settings: { icon: Settings, label: 'Settings' },
};

export default function MainTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => {
        const config = TAB_CONFIG[route.name];
        const IconComponent = config.icon;

        return {
          headerShown: false,
          tabBarShowLabel: false,
          tabBarStyle: styles.tabBar,
          tabBarItemStyle: styles.tabBarItem,
          tabBarIcon: ({ focused }) => (
            <View
              style={[
                styles.iconWrapper,
                focused && styles.activeIconWrapper,
              ]}
            >
              <IconComponent
                size={focused ? 22 : 24}
                color={focused ? '#FFFFFF' : '#9CA3AF'}
                strokeWidth={focused ? 2.2 : 1.6}
              />
            </View>
          ),
        };
      }}
    >
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    position: 'absolute',
    bottom: Platform.OS === 'ios' ? 28 : 18,
    left: 20,
    right: 20,
    height: 74,
    borderRadius: 32,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderTopWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.12,
    shadowRadius: 30,
    elevation: 20,
    paddingHorizontal: 16,
    paddingVertical: 0,
  },
  tabBarItem: {
    paddingVertical: 16,
  },
  iconWrapper: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 54,
    height: 54,
    borderRadius: 27,
  },
  activeIconWrapper: {
    backgroundColor: '#F472B6',
    shadowColor: '#F472B6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 10,
    elevation: 6,
  },
  activeLabel: {
    marginTop: 2,
    fontSize: 9,
    fontWeight: '800',
    color: '#FFFFFF',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
});
