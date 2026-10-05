import {
  createContext,
  useCallback,
  useContext,
  useState,
  type PropsWithChildren,
} from "react";

export type User = {
  username: string;
  password: string;
  sentEmails: Email[] | null;
  receivedEmails: Email[] | null;
};

export type Email = {
  title: string;
  body: string;
  from: string;
  to: string;
  id: string;
};

type UserContextValue = {
  users: User[];
  addUser: (user: User) => void;
};

const UsersContext = createContext<UserContextValue | undefined>(undefined);

export function UsersProvider({ children }: PropsWithChildren) {
  const [users, setUsers] = useState<User[]>([]);

  const addUser = useCallback((user: User) => {
    setUsers((currentUsers) => [...currentUsers, user]);
  }, []);

  return (
    <UsersContext.Provider value={{ users, addUser }}>
      {children}
    </UsersContext.Provider>
  );
}

export function useUsers() {
  const context = useContext(UsersContext);

  if (!context) {
    throw new Error("useUsers must be used inside UsersProvider");
  }

  return context;
}
