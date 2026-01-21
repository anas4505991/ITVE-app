import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, ActivityIndicator } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useFonts, SpaceGrotesk_400Regular } from '@expo-google-fonts/space-grotesk';
import { Ionicons } from '@expo/vector-icons';
import { ToastProvider } from './components/Toast';
import Home from './screens/Home';
import Messages from './screens/Messages';
import Institutes from './screens/Institutes';
import Mentions from './screens/Mentions';
import Profile from './screens/Profile';
import Settings from './screens/Settings';
import LinkedAccounts from './screens/LinkedAccounts';
import EmailPhoneManagement from './screens/EmailPhoneManagement';
import EditProfile from './screens/EditProfile';
import DeactivateDeleteAccount from './screens/DeactivateDeleteAccount';
import ChangePassword from './screens/ChangePassword';
import BlockedAccounts from './screens/BlockedAccounts';
import HelpCenter from './screens/HelpCenter';
import ReportProblem from './screens/ReportProblem';
import PrivacyPolicy from './screens/PrivacyPolicy';
import TermsOfService from './screens/TermsOfService';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

const HomeStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="HomeScreen" component={Home} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="LinkedAccounts" component={LinkedAccounts} />
      <Stack.Screen name="EmailPhoneManagement" component={EmailPhoneManagement} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="DeactivateDeleteAccount" component={DeactivateDeleteAccount} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="BlockedAccounts" component={BlockedAccounts} />
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="ReportProblem" component={ReportProblem} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="TermsOfService" component={TermsOfService} />
    </Stack.Navigator>
  );
};

const ProfileStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="ProfileScreen" component={Profile} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="LinkedAccounts" component={LinkedAccounts} />
      <Stack.Screen name="EmailPhoneManagement" component={EmailPhoneManagement} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="DeactivateDeleteAccount" component={DeactivateDeleteAccount} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="BlockedAccounts" component={BlockedAccounts} />
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="ReportProblem" component={ReportProblem} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="TermsOfService" component={TermsOfService} />
    </Stack.Navigator>
  );
};

const MessagesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MessagesScreen" component={Messages} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="LinkedAccounts" component={LinkedAccounts} />
      <Stack.Screen name="EmailPhoneManagement" component={EmailPhoneManagement} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="DeactivateDeleteAccount" component={DeactivateDeleteAccount} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="BlockedAccounts" component={BlockedAccounts} />
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="ReportProblem" component={ReportProblem} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="TermsOfService" component={TermsOfService} />
    </Stack.Navigator>
  );
};

const InstitutesStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="InstitutesScreen" component={Institutes} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="LinkedAccounts" component={LinkedAccounts} />
      <Stack.Screen name="EmailPhoneManagement" component={EmailPhoneManagement} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="DeactivateDeleteAccount" component={DeactivateDeleteAccount} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="BlockedAccounts" component={BlockedAccounts} />
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="ReportProblem" component={ReportProblem} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="TermsOfService" component={TermsOfService} />
    </Stack.Navigator>
  );
};

const MentionsStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
      }}
    >
      <Stack.Screen name="MentionsScreen" component={Mentions} />
      <Stack.Screen name="Settings" component={Settings} />
      <Stack.Screen name="LinkedAccounts" component={LinkedAccounts} />
      <Stack.Screen name="EmailPhoneManagement" component={EmailPhoneManagement} />
      <Stack.Screen name="EditProfile" component={EditProfile} />
      <Stack.Screen name="DeactivateDeleteAccount" component={DeactivateDeleteAccount} />
      <Stack.Screen name="ChangePassword" component={ChangePassword} />
      <Stack.Screen name="BlockedAccounts" component={BlockedAccounts} />
      <Stack.Screen name="HelpCenter" component={HelpCenter} />
      <Stack.Screen name="ReportProblem" component={ReportProblem} />
      <Stack.Screen name="PrivacyPolicy" component={PrivacyPolicy} />
      <Stack.Screen name="TermsOfService" component={TermsOfService} />
    </Stack.Navigator>
  );
};

const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarLabelStyle: {
          fontFamily: 'SpaceGrotesk_400Regular',
          fontSize: 10,
          marginTop: -4,
        },
        tabBarStyle: {
          backgroundColor: '#5A2626',
          borderTopWidth: 0,
          height: 75,
          paddingBottom: 12,
          paddingTop: 8,
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          position: 'absolute',
          shadowColor: '#000',
          shadowOffset: { width: 0, height: -4 },
          shadowOpacity: 0.3,
          shadowRadius: 8,
          elevation: 10,
        },
        tabBarActiveTintColor: '#FF4444',
        tabBarInactiveTintColor: '#B8A0A0',
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Messages') {
            iconName = focused ? 'chatbubbles' : 'chatbubbles-outline';
          } else if (route.name === 'Institutes') {
            iconName = focused ? 'business' : 'business-outline';
          } else if (route.name === 'Mentions') {
            iconName = focused ? 'at' : 'at-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Ionicons name={iconName} size={24} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeStack} />
      <Tab.Screen name="Messages" component={MessagesStack} />
      <Tab.Screen name="Institutes" component={InstitutesStack} />
      <Tab.Screen name="Mentions" component={MentionsStack} />
      <Tab.Screen name="Profile" component={ProfileStack} />
    </Tab.Navigator>
  );
};

export default function App() {
  let [fontsLoaded] = useFonts({
    SpaceGrotesk_400Regular,
  });

  if (!fontsLoaded) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#6B2E2E' }}>
        <ActivityIndicator size="large" color="#FF0000" />
      </View>
    );
  }

  return (
    <ToastProvider>
      <NavigationContainer>
        <StatusBar style="light" translucent={false} />
        <BottomTabNavigator />
      </NavigationContainer>
    </ToastProvider>
  );
}

const styles = StyleSheet.create({});
