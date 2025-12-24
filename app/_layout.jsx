import { Slot } from "expo-router";
import SafeScreen from "../components/SafeScreen";
import { ClerkProvider } from "@clerk/clerk-expo";
import { tokenCache } from "@clerk/clerk-expo/token-cache";
import Constants from "expo-constants";

const clerkKey =
  Constants.expoConfig?.extra?.CLERK_PUBLISHABLE_KEY;

export default function RootLayout() {
  // 🔐 Prevent native crash
  if (!clerkKey) {
    return null;
  }

  return (
    <ClerkProvider
      publishableKey={clerkKey}
      tokenCache={tokenCache}
    >
      <SafeScreen>
        <Slot />
      </SafeScreen>
    </ClerkProvider>
  );
}
