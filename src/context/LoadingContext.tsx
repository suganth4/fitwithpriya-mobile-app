import {
    createContext,
    ReactNode,
    useContext,
    useState,
} from "react";

import { StyleSheet, View } from "react-native";
import AppLoader from "../components/ui/AppLoader";

type LoadingContextType = {
  showLoader: () => void;
  hideLoader: () => void;
};

const LoadingContext =
  createContext<LoadingContextType | null>(null);

export function LoadingProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [loading, setLoading] = useState(false);

  return (
    <LoadingContext.Provider
      value={{
        showLoader: () => setLoading(true),
        hideLoader: () => setLoading(false),
      }}
    >
      <View style={{ flex: 1 }}>
        {children}

        {loading && (
          <View style={styles.overlay}>
            <AppLoader />
          </View>
        )}
      </View>
    </LoadingContext.Provider>
  );
}

export function useLoader() {
  const context = useContext(LoadingContext);

  if (!context) {
    throw new Error(
      "useLoader must be used inside LoadingProvider"
    );
  }

  return context;
}

const styles = StyleSheet.create({
  overlay: {
    ...StyleSheet.absoluteFill,
    zIndex: 999,
    elevation: 999,
    backgroundColor: "#F7FAF6",
  },
});