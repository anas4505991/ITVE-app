import React, { createContext, useContext, useState, useCallback, useRef } from 'react';
import { Animated, Text, View, StyleSheet, TouchableOpacity } from 'react-native';

const ToastContext = createContext(null);

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState(null);
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(16)).current;
  const timeoutRef = useRef(null);

  const hide = useCallback(() => {
    Animated.parallel([
      Animated.timing(opacity, { toValue: 0, duration: 200, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 16, duration: 200, useNativeDriver: true }),
    ]).start(() => setToast(null));
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
  }, [opacity, translateY]);

  const show = useCallback((message, options = {}) => {
    const { type = 'success', duration = 2500 } = options;
    setToast({ message, type });

    Animated.parallel([
      Animated.timing(opacity, { toValue: 1, duration: 200, useNativeDriver: true }),
      Animated.timing(translateY, { toValue: 0, duration: 200, useNativeDriver: true }),
    ]).start();

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => hide(), duration);
  }, [opacity, translateY, hide]);

  return (
    <ToastContext.Provider value={{ show, hide }}>
      {children}
      {toast && (
        <Animated.View
          pointerEvents="box-none"
          style={[styles.container, { opacity, transform: [{ translateY }] }]}
        >
          <View style={[styles.toast, toast.type === 'error' ? styles.toastError : styles.toastSuccess]}>
            <Text style={styles.message}>{toast.message}</Text>
            <TouchableOpacity onPress={hide} style={styles.dismiss}>
              <Text style={styles.dismissText}>✕</Text>
            </TouchableOpacity>
          </View>
        </Animated.View>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within a ToastProvider');
  return ctx;
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    left: 16,
    right: 16,
    top: 50,
    zIndex: 1000,
    elevation: 1000,
  },
  toast: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 10,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  toastSuccess: {
    backgroundColor: '#0bb24a',
  },
  toastError: {
    backgroundColor: '#d9534f',
  },
  message: {
    color: '#fff',
    fontSize: 14,
    textAlign: 'center',
  },
  dismiss: {
    position: 'absolute',
    right: 8,
    top: 8,
    padding: 8,
  },
  dismissText: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 12,
  },
});
