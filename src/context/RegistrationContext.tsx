import * as React from 'react';
import { createContext, useContext, useState } from 'react';

type Photo = { uri: string; name: string; type: string } | null;

type RegistrationState = {
  roleId: number ;
  firstName: string;
  lastName: string;
  companyName: string;
  designation: string;
  photo: Photo;
};

type RegistrationContextType = RegistrationState & {
  setRoleId: (v: number) => void;
  setFirstName: (v: string) => void;
  setLastName: (v: string) => void;
  setCompanyName: (v: string) => void;
  setDesignation: (v: string) => void;
  setPhoto: (p: Photo) => void;
  reset: () => void;
};

const RegistrationContext = createContext<RegistrationContextType | undefined>(undefined);

const initialState: RegistrationState = {
  roleId: 0,
  firstName: '',
  lastName: '',
  companyName: '',
  designation: '',
  photo: null,
};

export const RegistrationProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const [state, setState] = useState<RegistrationState>(initialState);

  const value: RegistrationContextType = {
    ...state,
    setRoleId: (roleId) => setState((s) => ({ ...s, roleId })),
    setFirstName: (firstName) => setState((s) => ({ ...s, firstName })),
    setLastName: (lastName) => setState((s) => ({ ...s, lastName })),
    setCompanyName: (companyName) => setState((s) => ({ ...s, companyName })),
    setDesignation: (designation) => setState((s) => ({ ...s, designation })),
    setPhoto: (photo) => setState((s) => ({ ...s, photo })),
    reset: () => setState(initialState),
  };

  return <RegistrationContext.Provider value={value}>{children}</RegistrationContext.Provider>;
};

export const useRegistration = () => {
  const ctx = useContext(RegistrationContext);
  if (!ctx) throw new Error('useRegistration must be used inside <RegistrationProvider>');
  return ctx;
};
