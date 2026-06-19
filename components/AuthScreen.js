import React from 'react';
import { StyleSheet, Text, View, SafeAreaView, TouchableOpacity, ActivityIndicator, TextInput, Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// ─────────────────────────────────────────────────────────────
// FUNCIÓN DE TEMA — Devuelve estilos dinámicos según el modo
// oscuro/claro. Centraliza el Dark Mode para todo el componente.
// ─────────────────────────────────────────────────────────────
const getTheme = (isDarkMode) => ({
  // Fondos
  bg: isDarkMode ? '#000000' : '#F1F5F9',
  card: isDarkMode ? '#111111' : '#FFFFFF',
  cardBorder: isDarkMode ? '#222222' : '#E2E8F0',
  inputBg: isDarkMode ? '#1A1A1A' : '#F8FAFC',
  inputBorder: isDarkMode ? '#333333' : '#CBD5E1',

  // Textos
  title: isDarkMode ? '#FFFFFF' : '#0F172A',
  label: isDarkMode ? '#888888' : '#475569',
  inputText: isDarkMode ? '#FFFFFF' : '#1E293B',
  placeholder: isDarkMode ? '#444444' : '#94A3B8',
  toggleText: isDarkMode ? '#60A5FA' : '#64748B',

  // Accentos
  btnBg: '#10B981',
  btnShadow: '#10B981',
});

export default function AuthScreen({
  isLoginMode,
  setIsLoginMode,
  authData,
  setAuthData,
  isAuthenticating,
  handleAuth,
  isDarkMode,
}) {
  const theme = getTheme(isDarkMode);

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
      <StatusBar style={isDarkMode ? 'light' : 'dark'} />
      <View style={styles.authContainer}>

        {/* ── Título principal ── */}
        <Text style={[styles.authTitle, { color: theme.title }]}>
          {isLoginMode ? 'Iniciar Sesión' : 'Registrarse'}
        </Text>

        {/* ── Tarjeta del formulario ── */}
        <View style={[
          styles.authCard,
          {
            backgroundColor: theme.card,
            borderColor: theme.cardBorder,
          }
        ]}>

          {/* Campo Nombre (sólo en registro) */}
          {!isLoginMode && (
            <>
              <Text style={[styles.inputLabel, { color: theme.label }]}>Nombre completo</Text>
              <TextInput
                style={[
                  styles.modalInput,
                  {
                    backgroundColor: theme.inputBg,
                    borderColor: theme.inputBorder,
                    color: theme.inputText,
                  }
                ]}
                placeholder="Ej: Carlos Pérez"
                placeholderTextColor={theme.placeholder}
                value={authData.name}
                onChangeText={(text) => setAuthData({ ...authData, name: text })}
                autoCapitalize="words"
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />
            </>
          )}

          {/* Campo Email */}
          <Text style={[styles.inputLabel, { color: theme.label }]}>Correo electrónico</Text>
          <TextInput
            style={[
              styles.modalInput,
              {
                backgroundColor: theme.inputBg,
                borderColor: theme.inputBorder,
                color: theme.inputText,
              }
            ]}
            placeholder="Ej: carlos@empresa.com"
            placeholderTextColor={theme.placeholder}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
            value={authData.email}
            onChangeText={(text) => setAuthData({ ...authData, email: text })}
            {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
          />

          {/* Campo Contraseña */}
          <Text style={[styles.inputLabel, { color: theme.label }]}>Contraseña</Text>
          <TextInput
            style={[
              styles.modalInput,
              {
                backgroundColor: theme.inputBg,
                borderColor: theme.inputBorder,
                color: theme.inputText,
              }
            ]}
            placeholder={isLoginMode ? '••••••••' : 'Mínimo 6 caracteres'}
            placeholderTextColor={theme.placeholder}
            secureTextEntry
            value={authData.password}
            onChangeText={(text) => setAuthData({ ...authData, password: text })}
            {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
          />

          {/* Botón de acción principal */}
          <TouchableOpacity
            style={[
              styles.saveBtn,
              { backgroundColor: theme.btnBg, shadowColor: theme.btnShadow },
              { marginTop: 25 },
              isAuthenticating && { opacity: 0.7 },
            ]}
            onPress={handleAuth}
            disabled={isAuthenticating}
            activeOpacity={0.85}
          >
            {isAuthenticating ? (
              <ActivityIndicator color="#FFF" />
            ) : (
              <Text style={styles.saveBtnText}>
                {isLoginMode ? 'Iniciar Sesión' : 'Crear mi cuenta'}
              </Text>
            )}
          </TouchableOpacity>
        </View>

        {/* ── Toggle login / registro ── */}
        <TouchableOpacity
          style={styles.authToggleBtn}
          onPress={() => setIsLoginMode(!isLoginMode)}
          activeOpacity={0.7}
        >
          <Text style={[styles.authToggleText, { color: theme.toggleText }]}>
            {isLoginMode
              ? '¿No tienes cuenta? Regístrate aquí'
              : '¿Ya tienes cuenta? Inicia sesión'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

// ─────────────────────────────────────────────────────────────
// ESTILOS BASE (independientes del tema)
// Los colores dinámicos se aplican inline usando getTheme()
// ─────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  authContainer: {
    width: '100%',
    maxWidth: 480,
    alignItems: 'stretch',
    paddingHorizontal: 24,
  },
  authTitle: {
    fontSize: 40,
    fontWeight: '900',
    marginBottom: 40,
    textAlign: 'center',
    letterSpacing: -1,
  },
  authCard: {
    width: '100%',
    borderRadius: 24,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.08,
    shadowRadius: 40,
    elevation: 10,
    borderWidth: 1,
  },
  authToggleBtn: {
    marginTop: 30,
    paddingVertical: 15,
    alignItems: 'center',
  },
  authToggleText: {
    fontSize: 16,
    fontWeight: '700',
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '700',
    marginBottom: 8,
    marginTop: 15,
  },
  modalInput: {
    borderWidth: 1,
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  saveBtnText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
