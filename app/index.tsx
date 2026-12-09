import { Redirect } from 'expo-router';
import { useAccounts } from '@/hooks/useAccounts';
import { simulatorScreen } from '@/utils/simulatorHooks';

export default function Index() {
  const accounts = useAccounts();
  const screen = simulatorScreen();
  if (accounts.length > 0 && screen) return <Redirect href={screen as never} />;
  return <Redirect href={accounts.length > 0 ? '/(tabs)/today' : '/(auth)/setup'} />;
}
