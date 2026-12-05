import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import * as SecureStore from "expo-secure-store";

interface SigaaCredentials {
    login: string;
    senha: string;
}

interface SigaaAuthContextData {
    credentials: SigaaCredentials | null;
    isRestoring: boolean;
    setCredentials: (login: string, senha: string, remember?: boolean) => Promise<void>;
    clearCredentials: () => Promise<void>;
}

const STORAGE_KEY = "sigaa_saved_credentials";

const SigaaAuthContext = createContext<SigaaAuthContextData>({
    credentials: null,
    isRestoring: true,
    setCredentials: async () => {},
    clearCredentials: async () => {},
});

export function SigaaAuthProvider({ children }: { children: ReactNode }) {
    const [credentials, setCredentialsState] = useState<SigaaCredentials | null>(null);
    const [isRestoring, setIsRestoring] = useState(true);

    useEffect(() => {
        let active = true;

        async function loadSavedCredentials() {
            try {
                const raw = await SecureStore.getItemAsync(STORAGE_KEY);
                if (raw && active) {
                    const parsed = JSON.parse(raw) as SigaaCredentials;
                    if (parsed?.login && parsed?.senha) {
                        setCredentialsState(parsed);
                    }
                }
            } catch {
                // Ignora falha de leitura e segue para login manual
            } finally {
                if (active) {
                    setIsRestoring(false);
                }
            }
        }

        loadSavedCredentials();
        return () => {
            active = false;
        };
    }, []);

    async function setCredentials(login: string, senha: string, remember = false) {
        const cleanData: SigaaCredentials = { login: login.trim(), senha };
        setCredentialsState(cleanData);

        if (remember) {
            await SecureStore.setItemAsync(STORAGE_KEY, JSON.stringify(cleanData));
        } else {
            await SecureStore.deleteItemAsync(STORAGE_KEY);
        }
    }

    async function clearCredentials() {
        setCredentialsState(null);
        await SecureStore.deleteItemAsync(STORAGE_KEY);
    }

    return (
        <SigaaAuthContext.Provider
            value={{ credentials, isRestoring, setCredentials, clearCredentials }}
        >
            {children}
        </SigaaAuthContext.Provider>
    );
}

export function useSigaaAuth() {
    return useContext(SigaaAuthContext);
}