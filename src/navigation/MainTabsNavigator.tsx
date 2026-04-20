import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { CasesScreen } from '@/screens/cases/CasesScreen';
import { HomeScreen } from '@/screens/home/HomeScreen';
import { LaundryScreen } from '@/screens/laundry/LaundryScreen';
import { MessagesScreen } from '@/screens/messages/MessagesScreen';
import { useAppStore } from '@/store/useAppStore';
import { ModuleId } from '@/types/modules';
import { MainTabParamList } from '@/types/navigation';

import { AppHeader } from './AppHeader';
import { FloatingTabBar } from './FloatingTabBar';
import { TabBarIcon } from './TabBarIcon';

const Tab = createBottomTabNavigator<MainTabParamList>();

const MODULE_TAB_CONFIG: Record<ModuleId, {
  name: keyof MainTabParamList;
  component: React.ComponentType;
  title: string;
  icon: keyof typeof Ionicons.glyphMap;
}> = {
  laundry: {
    name: 'Tvattstuga',
    component: LaundryScreen,
    title: 'Tvättstuga',
    icon: 'water-outline',
  },
  cases: {
    name: 'Arenden',
    component: CasesScreen,
    title: 'Ärenden',
    icon: 'construct-outline',
  },
  messages: {
    name: 'Meddelanden',
    component: MessagesScreen,
    title: 'Meddelanden',
    icon: 'mail-outline',
  },
};

const MODULE_ORDER: ModuleId[] = ['laundry', 'cases', 'messages'];

const TAB_TITLES: Record<keyof MainTabParamList, string> = {
  Hem: 'Hem',
  Tvattstuga: 'Tvättstuga',
  Arenden: 'Ärenden',
  Meddelanden: 'Meddelanden',
};

export const MainTabsNavigator = () => {
  const modules = useAppStore((s) => s.modules);
  const enabledModules = MODULE_ORDER.filter((id) => modules[id]);

  return (
    <Tab.Navigator
      tabBar={(props) => <FloatingTabBar {...props} />}
      screenOptions={({ route }) => ({
        header: () => (
          <AppHeader
            title={TAB_TITLES[route.name as keyof MainTabParamList] ?? route.name}
            variant={route.name === 'Hem' ? 'home' : 'stack'}
          />
        ),
        tabBarStyle: { position: 'absolute', borderTopWidth: 0, backgroundColor: 'transparent', elevation: 0 },
      })}
    >
      <Tab.Screen
        name='Hem'
        component={HomeScreen}
        options={{
          title: 'Hem',
          tabBarIcon: ({ focused }) => <TabBarIcon name='home-outline' focused={focused} />,
        }}
      />

      {enabledModules.map((moduleId) => {
        const config = MODULE_TAB_CONFIG[moduleId];
        return (
          <Tab.Screen
            key={config.name}
            name={config.name}
            component={config.component}
            options={{
              title: config.title,
              tabBarIcon: ({ focused }) => <TabBarIcon name={config.icon} focused={focused} />,
            }}
          />
        );
      })}
    </Tab.Navigator>
  );
};
