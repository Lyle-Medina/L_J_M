import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useUser } from '@/contexts/UserContext'; 

export default function AuthLanding() {
  const router = useRouter();
  const { user } = useUser();

  // Use a ref to track if we've already attempted navigation
  const hasNavigated = React.useRef(false);

  React.useEffect(() => {
    // Only navigate if user exists and we haven't already navigated
    if (user && !hasNavigated.current) {
      hasNavigated.current = true;
      // Use setTimeout to ensure navigation happens after mount
      setTimeout(() => {
        router.replace('/auth/DashboardScreen');
      }, 0);
    }
  }, [user]);

  const handleLogin = () => {
    router.push('/auth/LoginScreen');
  };

  const handleRegister = () => {
    router.push('/auth/RegisterScreen');
  };

  return (
    <View style={styles.container}>
      <View style={styles.contentBox}>
        <Text style={styles.title}>Welcome to User Management System</Text>
        <Text style={styles.subtitle}>
          Take control of your journey — manage your account with confidence, security, and ease.
        </Text>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.button} onPress={handleLogin}>
            <Text style={styles.buttonText}>Log In</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.button} onPress={handleRegister}>
            <Text style={styles.buttonText}>Register</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  contentBox: {
    backgroundColor: 'linear-gradient(135deg, #9370DB, #e84393)',
    borderRadius: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 30,
    elevation: 10,
    padding: 40,
    width: '100%',
    maxWidth: 400,
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 2, height: 2 },
    textShadowRadius: 4,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  button: {
    backgroundColor: 'white',
    paddingVertical: 12,
    paddingHorizontal: 35,
    borderRadius: 30,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 5,
  },
  buttonText: {
    color: '#9370DB',
    fontSize: 16,
    fontWeight: 'bold',
  },
});