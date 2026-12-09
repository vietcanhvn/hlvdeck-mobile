import { Q } from '@nozbe/watermelondb';
import { Redirect } from 'expo-router';
import { useEffect, useState } from 'react';
import { database } from '@/database';
import { useAccounts } from '@/hooks/useAccounts';
import { simulatorScreen } from '@/utils/simulatorHooks';

async function resolveSimulatorScreen(screen: string): Promise<string> {
  const match = /^(board|card):(.+)$/.exec(screen);
  if (!match) return screen;
  const [, kind, title] = match;
  const table = kind === 'board' ? 'boards' : 'cards';
  for (let attempt = 0; attempt < 20; attempt++) {
    const rows = await database.get(table).query(Q.where('title', title)).fetch();
    if (rows.length > 0) return kind === 'board' ? `/boards/${rows[0].id}` : `/card/${rows[0].id}`;
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  return '/(tabs)/boards';
}

function SimulatorRedirect({ screen }: { screen: string }) {
  const [href, setHref] = useState<string | null>(null);
  useEffect(() => {
    resolveSimulatorScreen(screen).then(setHref);
  }, [screen]);
  return href ? <Redirect href={href as never} /> : null;
}

export default function Index() {
  const accounts = useAccounts();
  const screen = simulatorScreen();
  if (accounts.length > 0 && screen) return <SimulatorRedirect screen={screen} />;
  return <Redirect href={accounts.length > 0 ? '/(tabs)/today' : '/(auth)/setup'} />;
}
