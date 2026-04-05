import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { colors } from '@/constants/theme';
import { CasesScreen } from '@/screens/cases/CasesScreen';
import { HomeScreen } from '@/screens/home/HomeScreen';
import { LaundryScreen } from '@/screens/laundry/LaundryScreen';
import { MessagesScreen } from '@/screens/messages/MessagesScreen';
import { ProfileScreen } from '@/screens/profile/ProfileScreen';
import { MainTabParamList } from '@/types/navigation';

import { TabBarIcon } from './TabBarIcon';

const Tab = createBottomTabNavigator<MainTabParamList>();

const iconByRoute: Record<keyof MainTabParamList, keyof typeof Ionicons.glyphMap> = {
  Hem: 'home-outline',
  Tvattstuga: 'water-outline',
  Arenden: 'construct-outline',
  Meddelanden: 'mail-outline',
  Profil: 'person-outline'
};

export const MainTabsNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true,
        headerStyle: { backgroundColor: colors.surface },
        headerTintColor: colors.textPrimary,
        tabBarStyle: {
          borderTopColor: colors.border,
          backgroundColor: colors.surface,
          height: 64,
          paddingTop: 6
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600'
        },
        tabBarIcon: ({ focused }) => <TabBarIcon name={iconByRoute[route.name]} focused={focused} />
      })}
    >
      <Tab.Screen name='Hem' component={HomeScreen} options={{ title: 'Hem' }} />
      <Tab.Screen name='Tvattstuga' component={LaundryScreen} options={{ title: 'Tvättstuga' }} />
      <Tab.Screen name='Arenden' component={CasesScreen} options={{ title: 'Ärenden' }} />
      <Tab.Screen name='Meddelanden' component={MessagesScreen} options={{ title: 'Meddelanden' }} />
      <Tab.Screen name='Profil' component={ProfileScreen} options={{ title: 'Profil' }} />
    </Tab.Navigator>
  );
};
