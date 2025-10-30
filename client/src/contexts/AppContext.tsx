import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { User, Need, Donation, NFT, Transaction, Message } from '@shared/schema';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  logout: () => void;
  needs: Need[];
  setNeeds: (needs: Need[]) => void;
  donations: Donation[];
  setDonations: (donations: Donation[]) => void;
  nfts: NFT[];
  setNFTs: (nfts: NFT[]) => void;
  transactions: Transaction[];
  setTransactions: (transactions: Transaction[]) => void;
  messages: Message[];
  setMessages: (messages: Message[]) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUserState] = useState<User | null>(null);
  const [needs, setNeeds] = useState<Need[]>([]);
  const [donations, setDonations] = useState<Donation[]>([]);
  const [nfts, setNFTs] = useState<NFT[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setUserState(JSON.parse(storedUser));
    }
  }, []);

  const setUser = (user: User | null) => {
    setUserState(user);
    if (user) {
      localStorage.setItem('currentUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('currentUser');
    }
  };

  const logout = () => {
    setUser(null);
    setNeeds([]);
    setDonations([]);
    setNFTs([]);
    setTransactions([]);
    setMessages([]);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        setUser,
        logout,
        needs,
        setNeeds,
        donations,
        setDonations,
        nfts,
        setNFTs,
        transactions,
        setTransactions,
        messages,
        setMessages,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}
