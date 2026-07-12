import { useAuth } from '@clerk/expo';
import { Redirect, router } from 'expo-router';
import { Alert, Pressable, Text, View } from 'react-native';

export default function Index() {
  const { isSignedIn, isLoaded, signOut } = useAuth();

  if (!isLoaded) return null;
  if (!isSignedIn) return <Redirect href="/(auth)/sign-in" />;

  const handleSignOut = async () => {
    try {
      await signOut();
      router.replace('/(auth)/sign-in');
    } catch {
      Alert.alert('Sign out failed', 'Please try again.');
    }
  };

  return (
    <View className="flex-1 items-center justify-center bg-slate-950">
      <Text className="text-2xl font-bold text-white">Welcome to Travly</Text>
      <Text className="mt-2 text-base text-white/60">Your AI trip planner</Text>
      <Pressable
        onPress={handleSignOut}
        className="mt-12 h-[50px] w-[200px] items-center justify-center rounded-[25px] border border-white/20 active:opacity-70"
      >
        <Text className="text-base font-semibold text-white/80">Sign out</Text>
      </Pressable>
    </View>
  );
}
