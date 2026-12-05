import { Stack } from "expo-router";
import { SigaaAuthProvider } from "@/contexts/SigaaAuthContext";

export default function RootLayout() {
    return (
        <SigaaAuthProvider>
            <Stack screenOptions={{ headerShown: false }} />
        </SigaaAuthProvider>
    );
}