import { RunProvider } from './RunContext';
import { SensorProvider } from './SensorContext';
import { UserProvider } from './UserContext';

export function AppProviders({ children }) {
  return (
    <UserProvider>
      <SensorProvider>
        <RunProvider>{children}</RunProvider>
      </SensorProvider>
    </UserProvider>
  );
}
