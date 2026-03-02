import { useEffect, useState, useCallback } from "react";
import { useToast } from "./use-toast";

// Extend the Window interface so TypeScript knows about ethereum.
declare global {
    interface Window {
        ethereum?: {
            isMetaMask?: boolean;
            request: (args: { method: string; params?: any[] }) => Promise<any>;
            on?: (event: string, handler: (...args: any[]) => void) => void;
            removeListener?: (event: string, handler: (...args: any[]) => void) => void;
        };
    }
}

export function useWallet() {
    const [account, setAccount] = useState<string | null>(null);
    const { toast } = useToast();

    const connect = useCallback(async () => {
        if (!window.ethereum) {
            alert("MetaMask (or a Web3 wallet) is not installed.");
            return;
        }

        try {
            const accounts: string[] = await window.ethereum.request({
                method: "eth_requestAccounts",
            });
            if (accounts && accounts.length > 0) {
                setAccount(accounts[0]);
                toast({
                    title: "Wallet Connected",
                    description: accounts[0],
                });
            }
        } catch (err) {
            console.error("Wallet connection failed", err);
            toast({
                title: "Connection Error",
                description: String(err),
                variant: "destructive",
            });
        }
    }, []);

    const disconnect = useCallback(() => {
        setAccount(null);
        toast({
            title: "Wallet Disconnected",
        });
    }, [toast]);

    useEffect(() => {
        if (!window.ethereum) return;

        const handleAccountsChanged = (accounts: string[]) => {
            if (accounts.length === 0) {
                setAccount(null);
            } else {
                setAccount(accounts[0]);
            }
        };

        window.ethereum.on?.("accountsChanged", handleAccountsChanged);

        // cleanup
        return () => {
            window.ethereum.removeListener?.("accountsChanged", handleAccountsChanged);
        };
    }, []);

    return { account, connect, disconnect };
}
