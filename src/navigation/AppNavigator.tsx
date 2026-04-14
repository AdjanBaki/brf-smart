import { useEffect } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { DefaultTheme, NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { colors } from '@/constants/theme';
import { LoginScreen } from '@/screens/auth/LoginScreen';
import { CaseDetailScreen } from '@/screens/cases/CaseDetailScreen';
import { NewCaseScreen } from '@/screens/cases/NewCaseScreen';
import { LaundryRulesScreen } from '@/screens/laundry/LaundryRulesScreen';
import { MyBookingsScreen } from '@/screens/laundry/MyBookingsScreen';
import { NewNewsPostScreen } from '@/screens/home/NewNewsPostScreen';
import { NewsDetailScreen } from '@/screens/home/NewsDetailScreen';
import { NewsListScreen } from '@/screens/home/NewsListScreen';
import { InfoPagesScreen } from '@/screens/messages/InfoPagesScreen';
import { MessageDetailScreen } from '@/screens/messages/MessageDetailScreen';
import { NewMessageScreen } from '@/screens/messages/NewMessageScreen';
import { useAppStore } from '@/store/useAppStore';
import { RootStackParamList } from '@/types/navigation';

import { MainTabsNavigator } from './MainTabsNavigator';

const Stack = createNativeStackNavigator<RootStackParamList>();

const navTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: colors.primary,
    background: colors.background,
    card: colors.surface,
    border: colors.border,
    text: colors.textPrimary,
    notification: colors.danger,
  },
};

const LoadingScreen = () => (
  <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.background, gap: 12 }}>
    <ActivityIndicator color={colors.primary} size="large" />
    <Text style={{ color: colors.textSecondary, fontWeight: '600' }}>Laddar BRF Smart...</Text>
  </View>
);

export const AppNavigator = () => {
  const initialized = useAppStore((s) => s.initialized);
  const loading = useAppStore((s) => s.loading);
  const activeProfileId = useAppStore((s) => s.activeProfileId);
  const modules = useAppStore((s) => s.modules);
  const initialize = useAppStore((s) => s.initialize);

  useEffect(() => {
    void initialize();
  }, [initialize]);

  if (!initialized || loading) return <LoadingScreen />;

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.textPrimary,
          contentStyle: { backgroundColor: colors.background },
        }}
      >
        {!activeProfileId ? (
          <Stack.Screen name="DemoLogin" component={LoginScreen} options={{ headerShown: false }} />
        ) : (
          <>
            <Stack.Screen name="MainTabs" component={MainTabsNavigator} options={{ headerShown: false }} />
            {modules.messages && <Stack.Screen name="MessageDetail" component={MessageDetailScreen} options={{ title: 'Meddelande' }} />}
            {modules.cases && <Stack.Screen name="NewCase" component={NewCaseScreen} options={{ title: 'Nytt ärende' }} />}
            {modules.cases && <Stack.Screen name="CaseDetail" component={CaseDetailScreen} options={{ title: 'Ärendedetalj' }} />}
            {modules.laundry && <Stack.Screen name="LaundryRules" component={LaundryRulesScreen} options={{ title: 'Bokningsregler' }} />}
            {modules.laundry && <Stack.Screen name="MyBookings" component={MyBookingsScreen} options={{ title: 'Mina bokningar' }} />}
            <Stack.Screen name="InfoPages" component={InfoPagesScreen} options={{ title: 'Föreningsinfo' }} />
            {modules.messages && <Stack.Screen name="NewMessage" component={NewMessageScreen} options={{ title: 'Nytt meddelande' }} />}
            <Stack.Screen name="NewNewsPost" component={NewNewsPostScreen} options={{ title: 'Ny nyhet' }} />
            <Stack.Screen name="NewsList" component={NewsListScreen} options={{ title: 'Nyheter' }} />
            <Stack.Screen name="NewsDetail" component={NewsDetailScreen} options={{ title: 'Nyhet' }} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
