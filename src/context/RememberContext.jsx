"use client";

import {
  useContext,
  createContext,
  useMemo,
  useSyncExternalStore,
} from "react";

const RememberContext = createContext();
const REMEMBERED_USER_KEY = "rememberedUser";
const REMEMBERED_USER_EVENT = "remembered-user-change";

const subscribeToRememberedUser = (callback) => {
  window.addEventListener("storage", callback);
  window.addEventListener(REMEMBERED_USER_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(REMEMBERED_USER_EVENT, callback);
  };
};

const getRememberedUserSnapshot = () =>
  window.localStorage.getItem(REMEMBERED_USER_KEY);

const getServerSnapshot = () => null;

const parseRememberedUser = (stored) => {
  if (!stored) return null;
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
};

export const notifyRememberedUserChange = () => {
  window.dispatchEvent(new Event(REMEMBERED_USER_EVENT));
};

export const RememberProvider = ({ children }) => {
  const rememberedUserSnapshot = useSyncExternalStore(
    subscribeToRememberedUser,
    getRememberedUserSnapshot,
    getServerSnapshot,
  );
  const rememberUser = useMemo(
    () => parseRememberedUser(rememberedUserSnapshot),
    [rememberedUserSnapshot],
  );

  const forgetUser = () => {
    localStorage.removeItem(REMEMBERED_USER_KEY);
    notifyRememberedUserChange();
  };

  return (
    <RememberContext.Provider
      value={{
        rememberUser,
        hasRememberedUser: Boolean(rememberUser),
        forgetUser,
      }}
    >
      {children}
    </RememberContext.Provider>
  );
};

export const useRemember = () => useContext(RememberContext);
