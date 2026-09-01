import React, { useState, useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, ScrollView, SafeAreaView, FlatList, TouchableOpacity, ActivityIndicator, TextInput, Modal, Alert, Platform, Image, useWindowDimensions, Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import AsyncStorage from '@react-native-async-storage/async-storage';
import AuthScreen from './components/AuthScreen';

// ── SISTEMA DE TEMAS CENTRALIZADO ─────────────────────────────
const COLORS = {
  light: {
    bg: '#F1F5F9',
    card: '#FFFFFF',
    text: '#0F172A',
    textSecondary: '#475569',
    border: '#E2E8F0',
    inputBg: '#F8FAFC',
    inputBorder: '#CBD5E1',
    sidebar: '#FFFFFF',
    activeLink: '#EFF6FF',
    accent: '#3B82F6',
    modalBg: 'rgba(15, 23, 42, 0.6)',
    placeholder: '#888888',
  },
  dark: {
    bg: '#000000',
    card: '#111111',
    text: '#FFFFFF',
    textSecondary: '#94A3B8',
    border: '#1F1F1F',
    inputBg: '#1A1A1A',
    inputBorder: '#333333',
    sidebar: '#0A0A0A',
    activeLink: '#1E3A8A',
    accent: '#60A5FA',
    modalBg: 'rgba(0, 0, 0, 0.85)',
    placeholder: '#555555',
  }
};

const LOCALES = {
  es: {
    inicio: 'Inicio',
    solicitudes: 'Solicitudes',
    configuracion: 'Configuración',
    nuevo: '+ Nuevo',
    buscarClientes: 'Buscar clientes...',
    sinResultados: 'Sin resultados',
    noClientes: 'No se encontraron clientes.',
    cerrarSesion: 'Cerrar Sesión',
    pagosYCuota: 'PAGOS Y CUOTA',
    diaPago: 'Día de pago:',
    pendiente: 'Pendiente',
    cuota: 'Cuota',
    modificarPago: 'Modificar Pago',
    datosFisicos: 'DATOS FÍSICOS Y DE SALUD',
    edad: 'EDAD',
    genero: 'GÉNERO',
    peso: 'PESO',
    altura: 'ALTURA',
    molestias: 'MOLESTIAS MUSCULARES',
    lesiones: 'LESIONES',
    alergias: 'ALERGIAS O INTOLERANCIAS',
    notasOtros: 'NOTAS / OTROS',
    modificarDatos: 'Modificar Datos',
    rutinaEntrenamiento: 'RUTINA DE ENTRENAMIENTO',
    sinRutina: 'No se ha asignado ninguna rutina todavía.',
    gestionarRutina: 'Gestionar Rutina',
    estrategiaNutricional: 'ESTRATEGIA NUTRICIONAL',
    sinDieta: 'No se ha asignado ninguna dieta todavía.',
    modificarDieta: 'Modificar Dieta',
    plantillaBase: 'Plantilla Base',
    crearNuevaPlantilla: 'Crear nueva Plantilla',
    borrarCliente: 'Borrar Cliente',
    perfilEntrenador: 'PERFIL DEL ENTRENADOR',
    sesionActiva: 'Sesión Activa',
    registroAlumnos: 'REGISTRO DE ALUMNOS',
    registroAlumnosDesc: 'Comparte este enlace con tus alumnos para que rellenen su información física y de salud de forma remota. Las solicitudes enviadas aparecerán en la pestaña "Solicitudes".',
    copiar: 'Copiar',
    compartir: 'Compartir',
    apariencia: 'APARIENCIA',
    modoOscuro: 'Modo Oscuro',
    cuentaSeguridad: 'CUENTA Y SEGURIDAD',
    idiomaApp: 'IDIOMA DE LA APLICACIÓN',
    idiomaDesc: 'Selecciona el idioma en el que deseas visualizar la interfaz.',
    solicitudesRecibidas: 'Solicitudes de Registro Recibidas',
    actualizar: 'Actualizar',
    noSolicitudes: 'No hay solicitudes',
    solicitudesDesc: 'Comparte tu enlace de registro con tus alumnos para ver sus datos aquí.',
    solicitudesListaVacia: 'Selecciona una solicitud de la lista lateral para ver su cuestionario de salud e importarlo.',
    enviadoEl: 'Enviado el:',
    tipoServicioSolicitado: 'TIPO DE SERVICIO SOLICITADO',
    importarCliente: 'Importar Cliente',
    rechazar: 'Rechazar',
    guardar: 'Guardar',
    cancelar: 'Cancelar',
    modificarDatosFisicosTitulo: 'Modificar Datos Físicos y Médicos',
    crearNuevoClienteTitulo: 'Crear Nuevo Cliente',
    nombreInputLabel: 'Nombre',
    apellidosInputLabel: 'Apellidos',
    tipoServicioInputLabel: 'Tipo de Servicio',
    normal: 'Normal',
    premium: 'Premium ⭐',
    exito: 'Éxito',
    copiadoExito: 'Enlace copiado al portapapeles con éxito.',
    guardarPlantillaExito: 'Plantilla de rutina guardada correctamente.',
    errorNombrePlantilla: 'Por favor, asigne un nombre a la plantilla.',
    modoOffline: 'Modo Offline',
    modificarDatosExito: 'Datos físicos y de salud actualizados correctamente.',
    crearClienteExito: 'Cliente creado correctamente.',
    clientes: 'Clientes',
    plantillas: 'Plantillas',
    premiumLabel: 'Premium',
    resumenActividad: 'Resumen de Actividad',
    resumenDesc: 'Bienvenido de nuevo a tu panel de control. Desde aquí puedes gestionar tus rutinas, dietas y el progreso de tus clientes de forma rápida y eficiente.',
    anadirNuevoClienteBtn: '+ Añadir Nuevo Cliente',
    exportarBtn: 'Exportar',
    anos: 'años',
    noIndicado: 'No indicado',
    ningunaIndicada: 'Ninguna indicada.',
    ningunoIndicado: 'Ninguno indicado.',
    rechazarSolicitudTitulo: 'Rechazar Solicitud',
    eliminarSolicitudPregunta: '¿Estás seguro de que quieres eliminar esta solicitud?',
    guardarClienteBtn: 'Guardar Cliente',
    placeholderEdad: 'Ej. 28',
    placeholderGenero: 'Ej. Masculino / Femenino',
    placeholderPeso: 'Ej. 75.5',
    placeholderAltura: 'Ej. 180',
    placeholderMolestias: 'Ej. Dolor lumbar al agacharse',
    placeholderLesiones: 'Ej. Esguince de tobillo crónico',
    placeholderAlergias: 'Ej. Intolerante a la lactosa',
    placeholderNotas: 'Ej. Quiere ganar masa muscular',
    placeholderNombre: 'Ej. Carlos',
    placeholderApellidos: 'Ej. Pérez Gómez'
  },
  en: {
    inicio: 'Home',
    solicitudes: 'Requests',
    configuracion: 'Settings',
    nuevo: '+ New',
    buscarClientes: 'Search clients...',
    sinResultados: 'No results',
    noClientes: 'No clients found.',
    cerrarSesion: 'Log Out',
    pagosYCuota: 'PAYMENTS & PLANS',
    diaPago: 'Payment day:',
    pendiente: 'Pending',
    cuota: 'Plan',
    modificarPago: 'Modify Payment',
    datosFisicos: 'PHYSICAL & HEALTH DATA',
    edad: 'AGE',
    genero: 'GENDER',
    peso: 'WEIGHT',
    altura: 'HEIGHT',
    molestias: 'MUSCLE DISCOMFORT',
    lesiones: 'INJURIES',
    alergias: 'ALLERGIES OR INTOLERANCES',
    notasOtros: 'NOTES / OTHERS',
    modificarDatos: 'Modify Data',
    rutinaEntrenamiento: 'WORKOUT ROUTINE',
    sinRutina: 'No routine has been assigned yet.',
    gestionarRutina: 'Manage Routine',
    estrategiaNutricional: 'NUTRITIONAL STRATEGY',
    sinDieta: 'No diet has been assigned yet.',
    modificarDieta: 'Modify Diet',
    plantillaBase: 'Base Template',
    crearNuevaPlantilla: 'Create New Template',
    borrarCliente: 'Delete Client',
    perfilEntrenador: 'COACH PROFILE',
    sesionActiva: 'Active Session',
    registroAlumnos: 'STUDENT REGISTRATION',
    registroAlumnosDesc: 'Share this link with your students to fill in their physical and health details remotely. Submitted forms will appear in the "Requests" tab.',
    copiar: 'Copy',
    compartir: 'Share',
    apariencia: 'APPEARANCE',
    modoOscuro: 'Dark Mode',
    cuentaSeguridad: 'ACCOUNT & SECURITY',
    idiomaApp: 'APP LANGUAGE',
    idiomaDesc: 'Select the language you want to display the interface in.',
    solicitudesRecibidas: 'Registration Requests Received',
    actualizar: 'Refresh',
    noSolicitudes: 'No requests',
    solicitudesDesc: 'Share your registration link with your students to see their data here.',
    solicitudesListaVacia: 'Select a request from the side list to view and import their health form.',
    enviadoEl: 'Submitted on:',
    tipoServicioSolicitado: 'REQUESTED PLAN TYPE',
    importarCliente: 'Import Client',
    rechazar: 'Reject',
    guardar: 'Save',
    cancelar: 'Cancel',
    modificarDatosFisicosTitulo: 'Modify Physical & Medical Data',
    crearNuevoClienteTitulo: 'Create New Client',
    nombreInputLabel: 'First Name',
    apellidosInputLabel: 'Last Name',
    tipoServicioInputLabel: 'Plan Type',
    normal: 'Normal',
    premium: 'Premium ⭐',
    exito: 'Success',
    copiadoExito: 'Link copied to clipboard.',
    guardarPlantillaExito: 'Workout template saved successfully.',
    errorNombrePlantilla: 'Please assign a name to the template.',
    modoOffline: 'Offline Mode',
    modificarDatosExito: 'Physical and health data updated successfully.',
    crearClienteExito: 'Client created successfully.',
    clientes: 'Clients',
    plantillas: 'Templates',
    premiumLabel: 'Premium',
    resumenActividad: 'Activity Summary',
    resumenDesc: 'Welcome back to your dashboard. From here you can manage your routines, diets and your clients\' progress quickly and efficiently.',
    anadirNuevoClienteBtn: '+ Add New Client',
    exportarBtn: 'Export',
    anos: 'years',
    noIndicado: 'Not specified',
    ningunaIndicada: 'None specified.',
    ningunoIndicado: 'None specified.',
    rechazarSolicitudTitulo: 'Reject Request',
    eliminarSolicitudPregunta: 'Are you sure you want to delete this request?',
    guardarClienteBtn: 'Save Client',
    placeholderEdad: 'E.g. 28',
    placeholderGenero: 'E.g. Male / Female',
    placeholderPeso: 'E.g. 75.5',
    placeholderAltura: 'E.g. 180',
    placeholderMolestias: 'E.g. Lower back pain when bending',
    placeholderLesiones: 'E.g. Chronic ankle sprain',
    placeholderAlergias: 'E.g. Lactose intolerant',
    placeholderNotas: 'E.g. Wants to gain muscle mass',
    placeholderNombre: 'E.g. John',
    placeholderApellidos: 'E.g. Smith'
  }
};

export default function App() {
  const { width } = useWindowDimensions();
  const isMobile = width < 768;
  const [mobileTab, setMobileTab] = useState('inicio'); // 'inicio' | 'clientes' | 'solicitudes' | 'configuracion'

  const [clients, setClients] = useState([]);
  const [filteredClients, setFilteredClients] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedClient, setSelectedClient] = useState(null);
  const [loading, setLoading] = useState(true);

  // App Navigation State
  const [showConfig, setShowConfig] = useState(false);

  // Auth State
  const [currentUser, setCurrentUser] = useState(null);
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [authData, setAuthData] = useState({ name: '', email: '', password: '' });
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  // Modal State
  const [modalVisible, setModalVisible] = useState(false);
  const [paymentModalVisible, setPaymentModalVisible] = useState(false);
  const [trainingListModalVisible, setTrainingListModalVisible] = useState(false);
  const [trainingModalVisible, setTrainingModalVisible] = useState(false);
  const [dietModalVisible, setDietModalVisible] = useState(false);
  const [mealModalVisible, setMealModalVisible] = useState(false);
  const [templateSelectionVisible, setTemplateSelectionVisible] = useState(false);
  const [editPaymentData, setEditPaymentData] = useState({ diaPago: '', servicio: 'normal' });
  const [routineList, setRoutineList] = useState([]);
  const [dietList, setDietList] = useState([]); // Nuevo estado para lista de comidas
  const [isTemplateMode, setIsTemplateMode] = useState(false); // Modo plantilla para rutina
  const [templateName, setTemplateName] = useState(''); // Nombre de la plantilla
  const [routineTemplates, setRoutineTemplates] = useState([]); // Almacén de plantillas de rutina
  const [dietTemplates, setDietTemplates] = useState([]); // Almacén de plantillas de dieta
  const [loadTemplateModalVisible, setLoadTemplateModalVisible] = useState(false); // Modal para cargar plantilla rutina
  const [loadDietTemplateModalVisible, setLoadDietTemplateModalVisible] = useState(false); // Modal para cargar plantilla dieta
  const [viewTemplatesModalVisible, setViewTemplatesModalVisible] = useState(false); // Modal para ver/aplicar plantillas desde dashboard
  const [deleteModalVisible, setDeleteModalVisible] = useState(false); // Modal para confirmar eliminación de cliente
  const [showNameError, setShowNameError] = useState(false); // Feedback visual para nombres de plantilla vacíos
  const [editTrainingData, setEditTrainingData] = useState({
    ejercicio: '',
    series: '',
    reps: '',
    descanso: ''
  });
  const [editMealData, setEditMealData] = useState({
    tiempo: 'Desayuno',
    nombre: '',
    ingredientes: [{ item: '', cantidad: '' }]
  });
  const [newClientData, setNewClientData] = useState({
    name: '',
    apellidos: '',
    edad: '',
    servicio: 'normal',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Estados para solicitudes de registro públicas
  const [pendingClients, setPendingClients] = useState([]);
  const [pendingModalVisible, setPendingModalVisible] = useState(false);
  const [selectedPending, setSelectedPending] = useState(null);
  const [isFetchingPending, setIsFetchingPending] = useState(false);

  // Estados para modificar datos físicos y de salud
  const [physicalModalVisible, setPhysicalModalVisible] = useState(false);
  const [editPhysicalData, setEditPhysicalData] = useState({
    genero: '',
    peso: '',
    altura: '',
    edad: '',
    molestiaMuscular: '',
    lesion: '',
    alergiaComida: '',
    otros: ''
  });

  const [language, setLanguage] = useState('es');
  const t = LOCALES[language] || LOCALES.es;

  const theme = isDarkMode ? COLORS.dark : COLORS.light;

  // Reemplaza "localhost" por la IP local de tu ordenador si pruebas en un dispositivo físico
  const API_URL = 'https://coachmgr.onrender.com/api/clients';
  const AUTH_URL = 'https://coachmgr.onrender.com/api';

  // Check for auto-login on startup
  useEffect(() => {
    const checkLogin = async () => {
      try {
        const session = await AsyncStorage.getItem('@user_session');
        if (session) {
          setCurrentUser(JSON.parse(session));
        }

        // Cargar preferencia de Modo Oscuro
        const savedTheme = await AsyncStorage.getItem('@dark_mode');
        if (savedTheme !== null) {
          setIsDarkMode(JSON.parse(savedTheme));
        }

        // Cargar preferencia de Idioma
        const savedLanguage = await AsyncStorage.getItem('@app_language');
        if (savedLanguage !== null) {
          setLanguage(savedLanguage);
        }
      } catch (e) {
        console.error('Error auto-login/theme/lang:', e);
      }
    };
    checkLogin();
  }, []);

  // Guardar preferencia de idioma
  useEffect(() => {
    const saveLanguage = async () => {
      try {
        await AsyncStorage.setItem('@app_language', language);
      } catch (e) {
        console.error('Error saving language:', e);
      }
    };
    saveLanguage();
  }, [language]);

  useEffect(() => {
    if (currentUser) {
      fetchClients();
      fetchPendingClients();
      loadRoutineTemplates();
      loadDietTemplates();
    }
  }, [currentUser]);

  // Guardar preferencia de tema
  useEffect(() => {
    const saveTheme = async () => {
      try {
        await AsyncStorage.setItem('@dark_mode', JSON.stringify(isDarkMode));
      } catch (e) {
        console.error('Error saving theme:', e);
      }
    };
    saveTheme();
  }, [isDarkMode]);

  const loadRoutineTemplates = async () => {
    try {
      const savedTemplates = await AsyncStorage.getItem('@routine_templates');
      if (savedTemplates) {
        setRoutineTemplates(JSON.parse(savedTemplates));
      }
    } catch (e) {
      console.error('Error loading routine templates:', e);
    }
  };

  const loadDietTemplates = async () => {
    try {
      const savedTemplates = await AsyncStorage.getItem('@diet_templates');
      if (savedTemplates) {
        setDietTemplates(JSON.parse(savedTemplates));
      }
    } catch (e) {
      console.error('Error loading diet templates:', e);
    }
  };

  // Filter clients whenever searchQuery changes
  useEffect(() => {
    if (searchQuery.trim() === '') {
      setFilteredClients(clients);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const filtered = clients.filter(client =>
        client.name.toLowerCase().includes(lowercasedQuery) ||
        (client.apellidos && client.apellidos.toLowerCase().includes(lowercasedQuery))
      );
      setFilteredClients(filtered);
    }
  }, [searchQuery, clients]);

  const fetchClients = async () => {
    if (!currentUser) return;
    setLoading(true);

    try {
      const response = await fetch(`${API_URL}?ownerId=${currentUser.userId}`).catch(() => null);

      let data;
      if (response && response.ok) {
        data = await response.json();
      } else {
        data = [];
        console.warn('Usando datos de prueba. Asegúrate de encender el backend y configurar la IP.');
      }

      setClients(data);
      setFilteredClients(data);
      if (data.length > 0) {
        setSelectedClient(data[0]);
      }
    } catch (error) {
      console.error('Error fetching clients:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchPendingClients = async () => {
    if (!currentUser) return;
    setIsFetchingPending(true);
    try {
      const response = await fetch(`${AUTH_URL}/pending-clients?ownerId=${currentUser.userId}`);
      if (response.ok) {
        const data = await response.json();
        setPendingClients(data);
      }
    } catch (error) {
      console.error('Error fetching pending clients:', error);
    } finally {
      setIsFetchingPending(false);
    }
  };

  const handleImportPendingClient = async (pending) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: pending.name,
          apellidos: pending.apellidos,
          edad: pending.edad,
          servicio: pending.servicio,
          genero: pending.genero || '',
          peso: pending.peso || 0,
          altura: pending.altura || 0,
          molestiaMuscular: pending.molestiaMuscular || '',
          lesion: pending.lesion || '',
          alergiaComida: pending.alergiaComida || '',
          otros: pending.otros || '',
          ownerId: currentUser.userId
        })
      });

      if (response.ok) {
        const createdClient = await response.json();

        // Eliminar de solicitudes pendientes
        await fetch(`${AUTH_URL}/pending-clients/${pending._id}`, {
          method: 'DELETE'
        });

        const newClientsList = [createdClient, ...clients];
        setClients(newClientsList);
        setFilteredClients(newClientsList);
        setSelectedClient(createdClient);

        const updatedPending = pendingClients.filter(p => p._id !== pending._id);
        setPendingClients(updatedPending);
        setSelectedPending(null);
        setPendingModalVisible(false);
        Alert.alert('Éxito', `Cliente ${pending.name} importado correctamente.`);
      } else {
        Alert.alert('Error', 'Fallo al guardar el cliente en el servidor.');
      }
    } catch (error) {
      console.error('Error importing pending client:', error);
      Alert.alert('Error', 'No se pudo conectar al servidor para importar el cliente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeletePendingClient = async (pendingId) => {
    setIsSubmitting(true);
    try {
      const response = await fetch(`${AUTH_URL}/pending-clients/${pendingId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        const updatedPending = pendingClients.filter(p => p._id !== pendingId);
        setPendingClients(updatedPending);
        setSelectedPending(null);
        Alert.alert('Éxito', 'Solicitud eliminada correctamente.');
      } else {
        Alert.alert('Error', 'Fallo al eliminar la solicitud del servidor.');
      }
    } catch (error) {
      console.error('Error deleting pending client:', error);
      Alert.alert('Error', 'No se pudo conectar al servidor para eliminar la solicitud.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const openPhysicalModal = () => {
    if (!selectedClient) return;
    setEditPhysicalData({
      genero: selectedClient.genero || '',
      peso: selectedClient.peso ? String(selectedClient.peso) : '',
      altura: selectedClient.altura ? String(selectedClient.altura) : '',
      edad: selectedClient.edad ? String(selectedClient.edad) : '',
      molestiaMuscular: selectedClient.molestiaMuscular || '',
      lesion: selectedClient.lesion || '',
      alergiaComida: selectedClient.alergiaComida || '',
      otros: selectedClient.otros || ''
    });
    setPhysicalModalVisible(true);
  };

  const handleUpdatePhysical = async () => {
    if (!selectedClient) return;
    setIsSubmitting(true);

    const payload = {
      genero: editPhysicalData.genero,
      peso: Number(editPhysicalData.peso) || 0,
      altura: Number(editPhysicalData.altura) || 0,
      edad: Number(editPhysicalData.edad) || selectedClient.edad,
      molestiaMuscular: editPhysicalData.molestiaMuscular,
      lesion: editPhysicalData.lesion,
      alergiaComida: editPhysicalData.alergiaComida,
      otros: editPhysicalData.otros
    };

    try {
      const response = await fetch(`${API_URL}/${selectedClient._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (response.ok) {
        const updatedClient = await response.json();
        updateLocalClient(updatedClient);
        setPhysicalModalVisible(false);
        Alert.alert('Éxito', 'Datos físicos y de salud actualizados correctamente.');
      } else {
        throw new Error('Server error');
      }
    } catch (error) {
      // Fallback local/offline
      const updatedClient = {
        ...selectedClient,
        ...payload
      };
      updateLocalClient(updatedClient);
      setPhysicalModalVisible(false);
      Alert.alert('Modo Offline', 'Datos actualizados localmente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCreateClient = async () => {
    if (!newClientData.name || !newClientData.apellidos || !newClientData.edad) {
      Alert.alert('Error', 'Por favor rellene todos los campos requeridos.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...newClientData,
          ownerId: currentUser.userId,
          zona1Texto: '',
          zona2Texto: ''
        })
      });

      if (response.ok) {
        const createdClient = await response.json();

        const newClientsList = [createdClient, ...clients];
        setClients(newClientsList);
        setFilteredClients(newClientsList);
        setSelectedClient(createdClient);
        setShowConfig(false);
        setPendingModalVisible(false);

        setNewClientData({ name: '', apellidos: '', edad: '', servicio: 'normal' });
        setModalVisible(false);
        Alert.alert('Éxito', 'Cliente creado correctamente.');
      } else {
        Alert.alert('Error', 'Fallo al guardar el cliente en el servidor.');
      }
    } catch (error) {
      Alert.alert('Modo Offline', 'Añadiendo cliente de prueba localmente ya que no hay conexión.');

      const fakeClient = {
        _id: Math.random().toString(),
        name: newClientData.name,
        apellidos: newClientData.apellidos,
        servicio: newClientData.servicio, // Aseguramos que se guarde el tipo de servicio seleccionado
        zona1Texto: '',
        zona2Texto: '',
        cosasInfTexto: `${newClientData.apellidos}`,
        ownerId: currentUser.userId
      };

      const newClientsList = [fakeClient, ...clients];
      setClients(newClientsList);
      setFilteredClients(newClientsList);
      setSelectedClient(fakeClient);
      setShowConfig(false);
      setPendingModalVisible(false);

      setNewClientData({ name: '', apellidos: '', edad: '', servicio: 'normal' });
      setModalVisible(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAuth = async () => {
    if (!authData.email || !authData.password || (!isLoginMode && !authData.name)) {
      Alert.alert('Error', 'Todos los campos son obligatorios.');
      return;
    }

    setIsAuthenticating(true);
    const endpoint = isLoginMode ? '/login' : '/register';

    try {
      const response = await fetch(`${AUTH_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(authData),
      });

      const data = await response.json();

      if (response.ok) {
        await AsyncStorage.setItem('@user_session', JSON.stringify(data));
        setCurrentUser(data);
        setAuthData({ name: '', email: '', password: '' });
      } else {
        const errorMsg = data.error || (isLoginMode ? 'Credenciales incorrectas' : 'Fallo en la autenticación');
        const alertTitle = isLoginMode ? 'Error al iniciar sesión' : 'Error al registrarse';
        const alertBody = language === 'en'
          ? `Error ${isLoginMode ? 'logging in' : 'signing up'}, please try again. Reason: ${errorMsg}`
          : `Error al ${isLoginMode ? 'iniciar sesión' : 'registrarse'}, inténtalo de nuevo. Motivo: ${errorMsg}`;
        Alert.alert(alertTitle, alertBody);
      }
    } catch (error) {
      Alert.alert('Modo Offline', 'Entrando con usuario de prueba por falta de conexión.');
      const offlineUser = { userId: 'offline-user-123', name: authData.name || 'Usuario Local' };
      await AsyncStorage.setItem('@user_session', JSON.stringify(offlineUser));
      setCurrentUser(offlineUser);
    } finally {
      setIsAuthenticating(false);
    }
  };

  const handleLogout = async () => {
    await AsyncStorage.removeItem('@user_session');
    setShowConfig(false);
    setCurrentUser(null);
    setClients([]);
    setFilteredClients([]);
    setSelectedClient(null);
  };

  const openPaymentModal = () => {
    if (!selectedClient) return;
    setEditPaymentData({
      diaPago: selectedClient.diaPago || '',
      servicio: selectedClient.servicio || 'normal'
    });
    setPaymentModalVisible(true);
  };

  const handleUpdatePayment = async () => {
    if (!selectedClient) return;
    setIsSubmitting(true);

    try {
      // Intentar actualizar en el backend (PUT /api/clients/:id)
      const response = await fetch(`${API_URL}/${selectedClient._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          diaPago: editPaymentData.diaPago,
          servicio: editPaymentData.servicio
        })
      });

      if (response.ok) {
        const updatedClient = await response.json();
        updateLocalClient(updatedClient);
        setPaymentModalVisible(false);
        Alert.alert('Éxito', 'Pago actualizado correctamente.');
      } else {
        throw new Error('Fallback to local');
      }
    } catch (error) {
      // Fallback local
      const updatedClient = {
        ...selectedClient,
        diaPago: editPaymentData.diaPago,
        servicio: editPaymentData.servicio
      };
      updateLocalClient(updatedClient);
      setPaymentModalVisible(false);
      if (error.message !== 'Fallback to local') {
        Alert.alert('Modo Offline', 'Datos actualizados localmente.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const updateLocalClient = (updated) => {
    const updatedList = clients.map(c => c._id === updated._id ? updated : c);
    setClients(updatedList);
    setFilteredClients(updatedList);
    setSelectedClient(updated);
  };

  const handleDeleteClient = async () => {
    if (!selectedClient) return;
    setIsSubmitting(true);
    try {
      const response = await fetch(`${API_URL}/${selectedClient._id}`, {
        method: 'DELETE',
      });

      if (response.ok) {
        const updatedList = clients.filter(c => c._id !== selectedClient._id);
        setClients(updatedList);
        setFilteredClients(updatedList);
        setSelectedClient(null);
        setDeleteModalVisible(false);
        Alert.alert('Éxito', 'Cliente eliminado correctamente.');
      } else {
        Alert.alert('Error', 'Fallo al eliminar el cliente del servidor.');
      }
    } catch (error) {
      // Offline fallback
      const updatedList = clients.filter(c => c._id !== selectedClient._id);
      setClients(updatedList);
      setFilteredClients(updatedList);
      setSelectedClient(null);
      setDeleteModalVisible(false);
      Alert.alert('Modo Offline', 'Cliente eliminado localmente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleExportPDF = () => {
    if (!selectedClient) return;

    const dateStr = new Date().toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    }).replace(/\//g, '-');

    const rawName = `${selectedClient.name}_${selectedClient.apellidos || ''}`;
    const sanitizedName = rawName.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_');
    const fileName = `${sanitizedName}_${dateStr}`;

    const routine = parseRoutine(selectedClient.zona1Texto);
    const diet = parseDiet(selectedClient.zona2Texto);

    // Build beautiful HTML
    let htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>${fileName}</title>
  <style>
    body {
      font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
      color: #334155;
      line-height: 1.6;
      padding: 40px;
      max-width: 900px;
      margin: 0 auto;
      background-color: #ffffff;
    }
    .header {
      border-bottom: 3px solid #64748B;
      padding-bottom: 20px;
      margin-bottom: 35px;
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
    }
    .header-left h1 {
      font-size: 28px;
      margin: 0;
      color: #0F172A;
      font-weight: 800;
      letter-spacing: -0.5px;
    }
    .header-left p {
      margin: 5px 0 0 0;
      color: #64748B;
      font-size: 16px;
      font-weight: 500;
    }
    .header-right {
      text-align: right;
    }
    .header-right p {
      margin: 3px 0;
      font-size: 14px;
      color: #64748B;
    }
    .header-right .date {
      font-weight: bold;
      color: #0F172A;
    }
    
    /* Rutina (Rojo y Azul) */
    .section-title-routine {
      font-size: 18px;
      color: #1E3A8A;
      border-bottom: 2px solid #1E3A8A;
      padding-bottom: 8px;
      margin-top: 40px;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 700;
    }
    .routine-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 30px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
      border-radius: 8px;
      overflow: hidden;
    }
    .routine-table th {
      background-color: #1E3A8A;
      color: #ffffff;
      text-align: left;
      padding: 12px 16px;
      font-weight: 600;
      border-bottom: 2px solid #3B82F6;
    }
    .routine-table td {
      padding: 14px 16px;
      border-bottom: 1px solid #E2E8F0;
      color: #334155;
    }
    .routine-table tr:nth-child(even) {
      background-color: #F8FAFC;
    }
    .routine-table .exercise-name {
      font-weight: bold;
      color: #1E3A8A;
    }
    .val-red {
      color: #EF4444;
      font-weight: bold;
    }
    .val-blue {
      color: #1E3A8A;
      font-weight: bold;
    }
    
    /* Dieta (Verdes) */
    .section-title-diet {
      font-size: 18px;
      color: #059669;
      border-bottom: 2px solid #059669;
      padding-bottom: 8px;
      margin-top: 40px;
      margin-bottom: 20px;
      text-transform: uppercase;
      letter-spacing: 0.5px;
      font-weight: 700;
    }
    .meal-card {
      background-color: #ECFDF5;
      border: 1px solid #A7F3D0;
      border-radius: 12px;
      padding: 20px;
      margin-bottom: 20px;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.03);
    }
    .meal-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 12px;
      border-bottom: 1px solid #A7F3D0;
      padding-bottom: 8px;
    }
    .meal-title {
      font-size: 17px;
      font-weight: bold;
      color: #064E3B;
      margin: 0;
    }
    .meal-time {
      background-color: #059669;
      color: #ffffff;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 13px;
      font-weight: bold;
    }
    .ingredients-list {
      margin: 0;
      padding-left: 20px;
      color: #064E3B;
    }
    .ingredients-list li {
      margin-bottom: 6px;
      font-size: 15px;
    }
    .ingredients-list li strong {
      color: #1E3A8A;
    }
    
    .no-data {
      color: #94A3B8;
      font-style: italic;
      padding: 15px;
      background-color: #F8FAFC;
      border-radius: 8px;
      text-align: center;
    }
    .footer {
      margin-top: 60px;
      border-top: 1px solid #E2E8F0;
      padding-top: 20px;
      text-align: center;
      font-size: 12px;
      color: #94A3B8;
    }
    .page-number-footer {
      display: none;
    }
    @media print {
      @page {
        margin-top: 20mm;
        margin-bottom: 20mm;
        margin-left: 20mm;
        margin-right: 20mm;
      }
      body {
        padding: 0;
      }
      .meal-card {
        page-break-inside: avoid;
      }
      .page-break {
        page-break-before: always;
        break-before: page;
      }
      .page-number-footer {
        display: block;
        position: fixed;
        bottom: -10mm;
        right: 0;
        font-size: 11px;
        color: #94A3B8;
        font-family: Arial, sans-serif;
      }
      .page-number-footer::after {
        content: "Página " counter(page);
      }
    }
  </style>
</head>
<body>
  <div class="page-number-footer"></div>
  <div class="header">
    <div class="header-left">
      <h1>PLAN DE ENTRENAMIENTO Y DIETA</h1>
      <p>Cliente: ${selectedClient.name} ${selectedClient.apellidos || ''}</p>
    </div>
    <div class="header-right">
      <p>Entrenador: <span class="date">Coach ${currentUser?.name || ''}</span></p>
      <p class="date">Fecha: ${dateStr}</p>
    </div>
  </div>

  <div class="section-title-routine">🏋️ Rutina de Entrenamiento</div>
  `;

    if (routine.length === 0) {
      htmlContent += `<div class="no-data">No se ha asignado ninguna rutina de entrenamiento todavía.</div>`;
    } else {
      htmlContent += `
      <table class="routine-table">
        <thead>
          <tr>
            <th>Ejercicio</th>
            <th>Series</th>
            <th>Repeticiones</th>
            <th>Descanso</th>
          </tr>
        </thead>
        <tbody>
      `;
      routine.forEach(item => {
        htmlContent += `
          <tr>
            <td class="exercise-name">${item.ejercicio}</td>
            <td><span class="val-red">${item.series}</span> series</td>
            <td><span class="val-red">${item.reps}</span> repeticiones</td>
            <td><span class="val-blue">${item.descanso}</span> descanso</td>
          </tr>
        `;
      });
      htmlContent += `
        </tbody>
      </table>
      `;
    }

    htmlContent += `
  <div class="page-break"></div>
  <div class="section-title-diet">🍎 Estrategia Nutricional</div>
  `;

    if (diet.length === 0) {
      htmlContent += `<div class="no-data">No se ha asignado ninguna estrategia nutricional todavía.</div>`;
    } else {
      diet.forEach(meal => {
        htmlContent += `
        <div class="meal-card">
          <div class="meal-header">
            <h3 class="meal-title">${meal.nombre}</h3>
            <span class="meal-time">${meal.tiempo}</span>
          </div>
          <ul class="ingredients-list">
        `;
        meal.ingredientes.forEach(ing => {
          htmlContent += `
            <li><strong>${ing.item}</strong>: ${ing.cantidad}</li>
          `;
        });
        htmlContent += `
          </ul>
        </div>
        `;
      });
    }

    htmlContent += `
  <div class="footer">
    Generado por CoachMgr v2.1 • Coach ${currentUser?.name || ''}
  </div>
</body>
</html>
    `;

    if (Platform.OS === 'web') {
      const printWindow = window.open('', '_blank');
      printWindow.document.write(htmlContent);
      printWindow.document.close();
      setTimeout(() => {
        printWindow.print();
      }, 250);
    } else {
      Alert.alert('Exportar PDF', 'La exportación a PDF directa solo está soportada en Web y Escritorio.');
    }
  };

  // --- HELPERS PARA RUTINA (JSON) ---
  const parseRoutine = (data) => {
    if (!data) return [];
    try {
      // Intentamos parsear como JSON
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
      return [];
    } catch (e) {
      // Si falla, es formato antiguo (string simple), lo convertimos en un item
      if (data && data.includes('|')) {
        const parts = data.split(' | ');
        return [{
          ejercicio: parts[0] || 'Legacy',
          series: (parts[1] || '').replace(' series', ''),
          reps: (parts[2] || '').replace(' reps', ''),
          descanso: (parts[3] || '').replace(' descanso', '')
        }];
      }
      return data ? [{ ejercicio: data, series: '-', reps: '-', descanso: '-' }] : [];
    }
  };

  const openTrainingManager = (forTemplate = false) => {
    setIsTemplateMode(forTemplate);
    if (forTemplate) {
      setRoutineList([]);
      setTemplateName('');
      setTrainingListModalVisible(true);
    } else {
      if (!selectedClient) return;
      setRoutineList(parseRoutine(selectedClient.zona1Texto));
      setTrainingListModalVisible(true);
    }
  };

  const openAddExerciseForm = () => {
    setEditTrainingData({ ejercicio: '', series: '', reps: '', descanso: '' });
    setTrainingModalVisible(true);
  };

  const handleAddExerciseToList = () => {
    const newList = [...routineList, editTrainingData];
    setRoutineList(newList);
    setTrainingModalVisible(false);
  };

  const handleRemoveExercise = (index) => {
    const newList = routineList.filter((_, i) => i !== index);
    setRoutineList(newList);
  };

  const saveFullRoutine = async () => {
    if (isTemplateMode) {
      if (!templateName.trim()) {
        setShowNameError(true);
        Alert.alert('Error', 'Por favor, asigne un nombre a la plantilla.');
        return;
      }
      setShowNameError(false);
      setIsSubmitting(true);
      try {
        const newTemplate = {
          id: Date.now().toString(),
          name: templateName,
          routine: routineList
        };
        const currentTemplates = Array.isArray(routineTemplates) ? routineTemplates : [];
        const updatedTemplates = [...currentTemplates, newTemplate];
        setRoutineTemplates(updatedTemplates);
        await AsyncStorage.setItem('@routine_templates', JSON.stringify(updatedTemplates));
        setTrainingListModalVisible(false);
        Alert.alert('Éxito', 'Plantilla de rutina guardada correctamente.');
      } catch (e) {
        console.error('Error saving routine template:', e);
        Alert.alert('Error', 'No se pudo guardar la plantilla.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (!selectedClient) return;
    setIsSubmitting(true);

    const serialized = JSON.stringify(routineList);

    try {
      const response = await fetch(`${API_URL}/${selectedClient._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ zona1Texto: serialized })
      });

      if (response.ok) {
        const updatedClient = await response.json();
        updateLocalClient(updatedClient);
        setTrainingListModalVisible(false);
        Alert.alert('Éxito', 'Rutina guardada completamente.');
      } else {
        throw new Error('Local');
      }
    } catch (e) {
      const updatedClient = { ...selectedClient, zona1Texto: serialized };
      updateLocalClient(updatedClient);
      setTrainingListModalVisible(false);
      Alert.alert('Modo Offline', 'Rutina guardada localmente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const deleteRoutineTemplate = async (templateId) => {
    Alert.alert(
      'Eliminar Plantilla',
      '¿Estás seguro de que quieres eliminar esta plantilla?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const updated = routineTemplates.filter(t => t.id !== templateId);
            setRoutineTemplates(updated);
            await AsyncStorage.setItem('@routine_templates', JSON.stringify(updated));
          }
        }
      ]
    );
  };

  const applyRoutineTemplate = (template) => {
    if (!selectedClient) {
      Alert.alert('Error', 'Por favor, selecciona un cliente primero.');
      return;
    }

    // Cargamos los ejercicios de la plantilla localmente
    setRoutineList(template.routine);

    // Cerramos el explorador de plantillas y abrimos el gestor de entrenamiento
    setViewTemplatesModalVisible(false);
    setTrainingListModalVisible(true);
    setIsTemplateMode(false);
  };

  const deleteDietTemplate = async (templateId) => {
    Alert.alert(
      'Eliminar Plantilla',
      '¿Estás seguro de que quieres eliminar esta plantilla?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: async () => {
            const updated = dietTemplates.filter(t => t.id !== templateId);
            setDietTemplates(updated);
            await AsyncStorage.setItem('@diet_templates', JSON.stringify(updated));
          }
        }
      ]
    );
  };

  const applyDietTemplate = (template) => {
    if (!selectedClient) {
      Alert.alert('Error', 'Por favor, selecciona un cliente primero.');
      return;
    }

    setDietList(template.diet);
    setViewTemplatesModalVisible(false);
    setDietModalVisible(true);
    setIsTemplateMode(false);
  };

  const parseDiet = (data) => {
    if (!data) return [];
    try {
      const parsed = JSON.parse(data);
      if (Array.isArray(parsed)) return parsed;
      return [];
    } catch (e) {
      // Fallback para legacy
      return [{ tiempo: 'Global', nombre: 'Dieta Asignada', ingredientes: [{ item: data, cantidad: '-' }] }];
    }
  };

  const openDietManager = (forTemplate = false) => {
    setIsTemplateMode(forTemplate);
    if (forTemplate) {
      setDietList([]);
      setTemplateName('');
      setDietModalVisible(true);
    } else {
      if (!selectedClient) return;
      setDietList(parseDiet(selectedClient.zona2Texto));
      setDietModalVisible(true);
    }
  };

  const openAddMealForm = () => {
    setEditMealData({ tiempo: 'Desayuno', nombre: '', ingredientes: [{ item: '', cantidad: '' }] });
    setMealModalVisible(true);
  };

  const handleUpdateDiet = async () => {
    if (isTemplateMode) {
      if (!templateName.trim()) {
        setShowNameError(true);
        Alert.alert('Error', 'Por favor, asigne un nombre a la plantilla.');
        return;
      }
      setShowNameError(false);
      setIsSubmitting(true);
      try {
        const newTemplate = {
          id: Date.now().toString(),
          name: templateName,
          diet: dietList
        };
        const currentTemplates = Array.isArray(dietTemplates) ? dietTemplates : [];
        const updatedTemplates = [...currentTemplates, newTemplate];
        setDietTemplates(updatedTemplates);
        await AsyncStorage.setItem('@diet_templates', JSON.stringify(updatedTemplates));
        setDietModalVisible(false);
        Alert.alert('Éxito', 'Plantilla de dieta guardada correctamente.');
      } catch (e) {
        console.error('Error saving diet template:', e);
        Alert.alert('Error', 'No se pudo guardar la plantilla.');
      } finally {
        setIsSubmitting(false);
      }
      return;
    }

    if (!selectedClient) return;
    setIsSubmitting(true);

    const serialized = JSON.stringify(dietList);

    try {
      const response = await fetch(`${API_URL}/${selectedClient._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ zona2Texto: serialized })
      });

      if (response.ok) {
        const updatedClient = await response.json();
        updateLocalClient(updatedClient);
        setDietModalVisible(false);
        Alert.alert('Éxito', 'Estrategia nutricional guardada.');
      } else {
        throw new Error('Local');
      }
    } catch (error) {
      const updatedClient = { ...selectedClient, zona2Texto: serialized };
      updateLocalClient(updatedClient);
      setDietModalVisible(false);
      Alert.alert('Modo Offline', 'Dieta actualizada localmente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const addIngredientToMeal = () => {
    setEditMealData({
      ...editMealData,
      ingredientes: [...editMealData.ingredientes, { item: '', cantidad: '' }]
    });
  };

  const removeIngredientFromMeal = (index) => {
    const newIngs = editMealData.ingredientes.filter((_, i) => i !== index);
    setEditMealData({ ...editMealData, ingredientes: newIngs });
  };

  const updateIngredient = (index, field, value) => {
    const newIngs = editMealData.ingredientes.map((ing, i) =>
      i === index ? { ...ing, [field]: value } : ing
    );
    setEditMealData({ ...editMealData, ingredientes: newIngs });
  };

  const saveMealToList = () => {
    setDietList([...dietList, editMealData]);
    setMealModalVisible(false);
  };

  const removeMealFromList = (index) => {
    const newList = dietList.filter((_, i) => i !== index);
    setDietList(newList);
  };

  const renderClientItem = ({ item }) => (
    <TouchableOpacity
      style={[
        styles.clientListItem,
        isDarkMode && { backgroundColor: '#141414', borderColor: '#222' },
        selectedClient?._id === item._id && (isDarkMode ? { backgroundColor: '#1E3A8A', borderColor: '#3B82F6' } : styles.clientListItemSelected)
      ]}
      onPress={() => {
        setSelectedClient(item);
        setShowConfig(false);
        setPendingModalVisible(false);
        if (isMobile) {
          setMobileTab('clientes');
        }
      }}
    >
      <View style={[styles.clientAvatar, isDarkMode && { backgroundColor: '#1E293B' }]}>
        <Text style={[styles.clientAvatarText, isDarkMode && { color: '#60A5FA' }]}>
          {item.name.charAt(0).toUpperCase()}
        </Text>
        {/* SERVICIO BADGE INDICATOR */}
        <View style={[
          styles.serviceDot,
          { backgroundColor: item.servicio === 'premium' ? '#F59E0B' : '#3B82F6' }
        ]} />
      </View>
      <View style={styles.clientInfo}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <Text style={[
            styles.clientListText,
            isDarkMode && { color: '#AAA' },
            selectedClient?._id === item._id && (isDarkMode ? { color: '#FFF' } : styles.clientListTextSelected)
          ]}>
            {item.name}
          </Text>
          {item.servicio === 'premium' && (
            <Text style={{ fontSize: 10, marginLeft: 5 }}>⭐</Text>
          )}
        </View>
        <Text style={[styles.clientSubtitle, isDarkMode && { color: '#555' }]} numberOfLines={1}>
          {item.apellidos || ""}
        </Text>
      </View>
    </TouchableOpacity>
  );

  // HELPER PARA SALUDO DINÁMICO
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (language === 'en') {
      if (hour < 12) return 'Good morning!';
      if (hour < 20) return 'Good afternoon!';
      return 'Good evening!';
    } else {
      if (hour < 12) return '¡Buenos días!';
      if (hour < 20) return '¡Buenas tardes!';
      return '¡Buenas noches!';
    }
  };

  // -----------------------------------------------------
  // -----------------------------------------------------
  // PANTALLA DE INICIO PREMIUM (DASHBOARD)
  // -----------------------------------------------------
  const HomeView = () => (
    <ScrollView style={[styles.homePremiumContainer, { backgroundColor: theme.bg }]} contentContainerStyle={{ padding: isMobile ? 16 : 40, paddingBottom: isMobile ? 80 : 40 }}>
      <View style={[styles.dashboardHeader, isMobile && { marginBottom: 20 }]}>
        <View style={{ flex: 1, marginRight: 10 }}>
          <Text style={[styles.dashboardGreeting, { color: theme.accent, fontSize: isMobile ? 13 : 16 }]}>{getGreeting()}</Text>
          <Text style={[styles.dashboardTitle, { color: theme.text, fontSize: isMobile ? 22 : 32 }]} numberOfLines={1}>Coach {currentUser?.name}</Text>
        </View>
        <View style={[styles.dashboardAvatar, { backgroundColor: theme.card, borderColor: theme.border, width: isMobile ? 48 : 60, height: isMobile ? 48 : 60, borderRadius: isMobile ? 24 : 30 }]}>
          <Text style={[styles.dashboardAvatarText, { color: theme.accent, fontSize: isMobile ? 20 : 24 }]}>{currentUser?.name?.charAt(0)}</Text>
        </View>
      </View>

      <View style={[styles.statsRow, isMobile && { gap: 10, marginBottom: 20 }]}>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border, padding: isMobile ? 12 : 25, borderRadius: isMobile ? 14 : 20 }]}>
          <Text style={[styles.statIcon, isMobile && { fontSize: 20, marginBottom: 4 }]}>👥</Text>
          <Text style={[styles.statValue, { color: theme.text, fontSize: isMobile ? 20 : 28 }]}>{clients.length}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary, fontSize: isMobile ? 10 : 12 }]}>{t.clientes}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border, padding: isMobile ? 12 : 25, borderRadius: isMobile ? 14 : 20 }]}>
          <Text style={[styles.statIcon, isMobile && { fontSize: 20, marginBottom: 4 }]}>📋</Text>
          <Text style={[styles.statValue, { color: theme.text, fontSize: isMobile ? 20 : 28 }]}>{routineTemplates.length}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary, fontSize: isMobile ? 10 : 12 }]}>{t.plantillas}</Text>
        </View>
        <View style={[styles.statCard, { backgroundColor: theme.card, borderColor: theme.border, padding: isMobile ? 12 : 25, borderRadius: isMobile ? 14 : 20 }]}>
          <Text style={[styles.statIcon, isMobile && { fontSize: 20, marginBottom: 4 }]}>⭐</Text>
          <Text style={[styles.statValue, { color: theme.text, fontSize: isMobile ? 20 : 28 }]}>{clients.filter(c => c.servicio === 'premium').length}</Text>
          <Text style={[styles.statLabel, { color: theme.textSecondary, fontSize: isMobile ? 10 : 12 }]}>{t.premiumLabel}</Text>
        </View>
      </View>

      <View style={[styles.dashboardMainCard, { backgroundColor: theme.card, borderColor: theme.border, padding: isMobile ? 20 : 40, borderRadius: isMobile ? 18 : 24 }]}>
        <Text style={[styles.mainCardTitle, { color: theme.text, fontSize: isMobile ? 18 : 24 }]}>{t.resumenActividad}</Text>
        <Text style={[styles.mainCardDesc, { color: theme.textSecondary, fontSize: isMobile ? 14 : 16, lineHeight: isMobile ? 22 : 26 }]}>
          {t.resumenDesc}
        </Text>
        <TouchableOpacity
          style={[styles.mainCardBtn, { backgroundColor: isDarkMode ? theme.accent : '#0F172A', paddingVertical: isMobile ? 14 : 18, paddingHorizontal: isMobile ? 20 : 30 }]}
          onPress={() => setModalVisible(true)}
        >
          <Text style={[styles.mainCardBtnText, isDarkMode && { color: '#000' }]}>{t.anadirNuevoClienteBtn}</Text>
        </TouchableOpacity>
      </View>

      <View style={{ marginTop: 30, alignItems: 'center' }}>
        <Text style={{ color: theme.border, fontSize: 12, fontWeight: 'bold', letterSpacing: 1 }}>
          COACHMGR v3.0.0
        </Text>
      </View>
    </ScrollView>
  );

  // -----------------------------------------------------
  // VISTA DE SOLICITUDES DE REGISTRO PENDIENTES
  // -----------------------------------------------------
  const PendingSubmissionsView = () => (
    <View style={[styles.configContainer, { backgroundColor: theme.card, borderColor: theme.border, flex: 1, borderRadius: isMobile ? 0 : 24, borderWidth: isMobile ? 0 : 1 }]}>
      <View style={[styles.configHeader, { backgroundColor: theme.card, borderBottomColor: theme.border, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: isMobile ? 16 : 35, paddingVertical: isMobile ? 14 : 25 }]}>
        <Text style={[styles.configTitle, { color: theme.text, fontSize: isMobile ? 20 : 32 }]}>{t.solicitudesRecibidas}</Text>
        <TouchableOpacity
          style={[styles.exportBtn, { backgroundColor: theme.accent, paddingVertical: 8, paddingHorizontal: 14 }]}
          onPress={fetchPendingClients}
        >
          <Text style={[styles.exportBtnText, isDarkMode && { color: '#000' }]}>{t.actualizar}</Text>
        </TouchableOpacity>
      </View>

      {isFetchingPending ? (
        <ActivityIndicator size="large" color={theme.accent} style={{ marginTop: 40 }} />
      ) : pendingClients.length === 0 ? (
        <View style={[styles.emptyContainer, { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 40 }]}>
          <Text style={{ fontSize: 40, marginBottom: 10 }}>📩</Text>
          <Text style={[styles.emptyListTitle, { color: theme.text }]}>{t.noSolicitudes}</Text>
          <Text style={[styles.emptyListText, { color: theme.textSecondary, textAlign: 'center', marginTop: 8 }]}>
            {t.solicitudesDesc}
          </Text>
        </View>
      ) : (
        <View style={{ flex: 1, flexDirection: isMobile ? 'column' : 'row' }}>
          {/* List of submissions */}
          {(!isMobile || !selectedPending) && (
            <View style={{ width: isMobile ? '100%' : '40%', borderRightWidth: isMobile ? 0 : 1, borderRightColor: theme.border, flex: 1 }}>
              <FlatList
                data={pendingClients}
                keyExtractor={(item) => item._id}
                contentContainerStyle={{ paddingBottom: isMobile ? 80 : 20 }}
                renderItem={({ item }) => (
                  <TouchableOpacity
                    style={[
                      styles.clientListItem,
                      { borderBottomColor: theme.border, padding: 15, borderRadius: isMobile ? 8 : 12, marginHorizontal: isMobile ? 12 : 0, marginTop: isMobile ? 8 : 0 },
                      selectedPending?._id === item._id && { backgroundColor: theme.activeLink }
                    ]}
                    onPress={() => setSelectedPending(item)}
                  >
                    <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
                      <View style={[styles.avatarCircle, { backgroundColor: item.servicio === 'premium' ? '#F59E0B' : '#3B82F6', width: 38, height: 38, borderRadius: 19, justifyContent: 'center', alignItems: 'center' }]}>
                        <Text style={[styles.avatarText, { color: '#FFF', fontWeight: 'bold' }]}>{item.name.charAt(0).toUpperCase()}</Text>
                      </View>
                      <View style={{ flex: 1 }}>
                        <Text style={[styles.clientListText, { color: theme.text, fontWeight: '600' }]} numberOfLines={1}>
                          {item.name} {item.apellidos}
                        </Text>
                        <Text style={{ fontSize: 12, color: theme.textSecondary }} numberOfLines={1}>
                          {item.servicio === 'premium' ? t.premium : t.normal} • {item.edad} {t.anos}
                        </Text>
                      </View>
                      {isMobile && <Text style={{ color: theme.textSecondary, fontSize: 16 }}>›</Text>}
                    </View>
                  </TouchableOpacity>
                )}
              />
            </View>
          )}

          {/* Details of selected submission */}
          {(!isMobile || selectedPending) && (
            <View style={{ width: isMobile ? '100%' : '60%', padding: isMobile ? 16 : 20, flex: 1 }}>
              {selectedPending ? (
                <ScrollView contentContainerStyle={{ paddingBottom: isMobile ? 80 : 30 }}>
                  {isMobile && (
                    <TouchableOpacity
                      style={{ marginBottom: 15, paddingVertical: 6, flexDirection: 'row', alignItems: 'center' }}
                      onPress={() => setSelectedPending(null)}
                    >
                      <Text style={{ color: theme.accent, fontWeight: 'bold', fontSize: 14 }}>← {language === 'es' ? 'Volver a solicitudes' : 'Back to requests'}</Text>
                    </TouchableOpacity>
                  )}
                  <Text style={{ fontSize: isMobile ? 20 : 22, fontWeight: 'bold', color: theme.text, marginBottom: 5 }}>
                    {selectedPending.name} {selectedPending.apellidos}
                  </Text>
                  <Text style={{ fontSize: 13, color: theme.textSecondary, marginBottom: 20 }}>
                    {t.enviadoEl} {new Date(selectedPending.createdAt).toLocaleDateString(language === 'es' ? 'es-ES' : 'en-US')} {language === 'es' ? 'a las' : 'at'} {new Date(selectedPending.createdAt).toLocaleTimeString(language === 'es' ? 'es-ES' : 'en-US', {hour: '2-digit', minute:'2-digit'})}
                  </Text>

                  <View style={{ gap: 15 }}>
                    <View style={{ flexDirection: 'row', gap: 15 }}>
                      <View style={{ flex: 1, backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                        <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold' }}>{t.edad}</Text>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.text, marginTop: 4 }}>{selectedPending.edad} {t.anos}</Text>
                      </View>
                      <View style={{ flex: 1, backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                        <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold' }}>{t.genero}</Text>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.text, marginTop: 4 }}>{selectedPending.genero || t.noIndicado}</Text>
                      </View>
                    </View>

                    <View style={{ flexDirection: 'row', gap: 15 }}>
                      <View style={{ flex: 1, backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                        <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold' }}>{t.peso}</Text>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.text, marginTop: 4 }}>{selectedPending.peso ? `${selectedPending.peso} kg` : t.noIndicado}</Text>
                      </View>
                      <View style={{ flex: 1, backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                        <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold' }}>{t.altura}</Text>
                        <Text style={{ fontSize: 16, fontWeight: 'bold', color: theme.text, marginTop: 4 }}>{selectedPending.altura ? `${selectedPending.altura} cm` : t.noIndicado}</Text>
                      </View>
                    </View>

                    <View style={{ backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                      <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 4 }}>{t.tipoServicioSolicitado}</Text>
                      <Text style={{ fontSize: 15, fontWeight: 'bold', color: selectedPending.servicio === 'premium' ? '#F59E0B' : theme.accent }}>
                        {selectedPending.servicio === 'premium' ? t.premium : t.normal}
                      </Text>
                    </View>

                    <View style={{ backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                      <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 4 }}>{t.molestias}</Text>
                      <Text style={{ fontSize: 14, color: theme.text, lineHeight: 20 }}>{selectedPending.molestiaMuscular || t.ningunaIndicada}</Text>
                    </View>

                    <View style={{ backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                      <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 4 }}>{t.lesiones}</Text>
                      <Text style={{ fontSize: 14, color: theme.text, lineHeight: 20 }}>{selectedPending.lesion || t.ningunaIndicada}</Text>
                    </View>

                    <View style={{ backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                      <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 4 }}>{t.alergias}</Text>
                      <Text style={{ fontSize: 14, color: theme.text, lineHeight: 20 }}>{selectedPending.alergiaComida || t.ningunaIndicada}</Text>
                    </View>

                    <View style={{ backgroundColor: theme.bg, padding: 12, borderRadius: 10 }}>
                      <Text style={{ fontSize: 11, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 4 }}>{t.notasOtros}</Text>
                      <Text style={{ fontSize: 14, color: theme.text, lineHeight: 20 }}>{selectedPending.otros || t.ningunoIndicado}</Text>
                    </View>
                  </View>

                  {/* Import / Reject actions */}
                  <View style={{ flexDirection: 'row', gap: 15, marginTop: 30, marginBottom: 20 }}>
                    <TouchableOpacity
                      style={{ flex: 1, backgroundColor: '#10B981', padding: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center', elevation: 2 }}
                      onPress={() => handleImportPendingClient(selectedPending)}
                    >
                      <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 15 }}>{t.importarCliente}</Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      style={{ backgroundColor: '#EF4444', padding: 14, borderRadius: 10, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 20, elevation: 2 }}
                      onPress={() => {
                        Alert.alert(
                          t.rechazarSolicitudTitulo,
                          t.eliminarSolicitudPregunta,
                          [
                            { text: t.cancelar, style: 'cancel' },
                            { text: t.rechazar, style: 'destructive', onPress: () => handleDeletePendingClient(selectedPending._id) }
                          ]
                        );
                      }}
                    >
                      <Text style={{ color: '#FFF', fontWeight: 'bold', fontSize: 15 }}>{t.rechazar}</Text>
                    </TouchableOpacity>
                  </View>
                </ScrollView>
              ) : (
                <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
                  <Text style={{ fontSize: 50, marginBottom: 15 }}>👈</Text>
                  <Text style={{ fontSize: 15, color: theme.textSecondary, textAlign: 'center', maxWidth: 300, lineHeight: 22 }}>
                    {t.solicitudesListaVacia}
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      )}
    </View>
  );

  // -----------------------------------------------------
  // CONTENIDO DETALLE DEL CLIENTE
  // -----------------------------------------------------
  const ClientDetailContent = () => (
    <>
      {!isMobile && (
        <View style={[styles.topHeader, { backgroundColor: theme.sidebar, borderBottomColor: theme.border }]}>
          <Text style={[styles.topHeaderText, { color: theme.text }]} numberOfLines={1}>
            {`${selectedClient.name} ${selectedClient.apellidos || ''}`.toUpperCase()}
          </Text>
          <TouchableOpacity
            style={[styles.exportBtn, { backgroundColor: theme.accent }]}
            onPress={handleExportPDF}
          >
            <Text style={[styles.exportBtnText, isDarkMode && { color: '#000' }]}>{t.exportarBtn}</Text>
          </TouchableOpacity>
        </View>
      )}

      <ScrollView contentContainerStyle={[styles.scrollArea, isMobile && { padding: 14, paddingBottom: 90 }]}>
        {/* Nueva Caja: Pagos y Cuota */}
        <View style={[styles.cardContainer, styles.paymentCardSmall, isMobile && { width: '100%', maxWidth: '100%' }, { backgroundColor: theme.card, borderColor: theme.border }]}>
          <View style={[styles.cardHeaderSmall, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
            <Text style={[styles.cardHeaderTextSmall, { color: theme.textSecondary }]}>{t.pagosYCuota}</Text>
          </View>
          <View style={styles.cardBodySmall}>
            <View style={styles.paymentInfoContainer}>
              <View style={styles.paymentRow}>
                <Text style={[styles.paymentLabelBold, { color: theme.text }]}>{t.diaPago}</Text>
                <Text style={[styles.paymentValueBlack, { color: theme.accent }]}>
                  {selectedClient?.diaPago ? selectedClient.diaPago : t.pendiente}
                </Text>
              </View>

              <View style={styles.paymentRow}>
                <Text style={[styles.paymentLabelBold, { color: theme.text }]}>{t.cuota}:</Text>
                <View style={[
                  styles.quotaBadge,
                  { backgroundColor: theme.sidebar, borderColor: theme.border },
                  selectedClient?.servicio === 'premium' ? styles.quotaBadgePremium : styles.quotaBadgeNormal
                ]}>
                  <Text style={[
                    styles.quotaBadgeTextBold,
                    { color: theme.text },
                    selectedClient?.servicio === 'premium' ? styles.quotaBadgeTextPremium : styles.quotaBadgeTextNormal
                  ]}>
                    {selectedClient?.servicio === 'premium' ? t.premium.toUpperCase() : t.normal.toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>

            <TouchableOpacity
              style={[styles.modifyPaymentBtnSmall, { backgroundColor: theme.accent }]}
              onPress={openPaymentModal}
            >
              <Text style={[styles.modifyPaymentBtnTextSmall, isDarkMode && { color: '#000' }]}>{t.modificarPago}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* NUEVA TARJETA: DATOS FÍSICOS Y DE SALUD */}
        <View style={[styles.cardContainer, { backgroundColor: theme.card, borderColor: theme.border, marginBottom: 25, padding: 15, borderRadius: 12, borderWidth: 1 }]}>
          <View style={{ borderBottomWidth: 1, borderBottomColor: theme.border, paddingBottom: 8, marginBottom: 12 }}>
            <Text style={{ fontSize: 13, fontWeight: 'bold', color: theme.textSecondary, letterSpacing: 0.5 }}>{t.datosFisicos}</Text>
          </View>
          
          <View style={{ flexDirection: 'row', gap: isMobile ? 8 : 15, marginBottom: 12, flexWrap: isMobile ? 'wrap' : 'nowrap' }}>
            <View style={{ flex: isMobile ? undefined : 1, width: isMobile ? '48%' : undefined, backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold' }}>{t.edad}</Text>
              <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.text, marginTop: 2 }}>{selectedClient?.edad || '-'} {t.anos}</Text>
            </View>
            <View style={{ flex: isMobile ? undefined : 1, width: isMobile ? '48%' : undefined, backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold' }}>{t.genero}</Text>
              <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.text, marginTop: 2 }}>{selectedClient?.genero || t.noIndicado}</Text>
            </View>
            <View style={{ flex: isMobile ? undefined : 1, width: isMobile ? '48%' : undefined, backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold' }}>{t.peso}</Text>
              <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.text, marginTop: 2 }}>{selectedClient?.peso ? `${selectedClient.peso} kg` : t.noIndicado}</Text>
            </View>
            <View style={{ flex: isMobile ? undefined : 1, width: isMobile ? '48%' : undefined, backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold' }}>{t.altura}</Text>
              <Text style={{ fontSize: 14, fontWeight: 'bold', color: theme.text, marginTop: 2 }}>{selectedClient?.altura ? `${selectedClient.altura} cm` : t.noIndicado}</Text>
            </View>
          </View>

          <View style={{ gap: 8 }}>
            <View style={{ backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 2 }}>{t.molestias}</Text>
              <Text style={{ fontSize: 13, color: theme.text }}>{selectedClient?.molestiaMuscular || t.ningunaIndicada}</Text>
            </View>

            <View style={{ backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 2 }}>{t.lesiones}</Text>
              <Text style={{ fontSize: 13, color: theme.text }}>{selectedClient?.lesion || t.ningunaIndicada}</Text>
            </View>

            <View style={{ backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
              <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 2 }}>{t.alergias}</Text>
              <Text style={{ fontSize: 13, color: theme.text }}>{selectedClient?.alergiaComida || t.ningunaIndicada}</Text>
            </View>

            {selectedClient?.otros ? (
              <View style={{ backgroundColor: theme.bg, padding: 10, borderRadius: 8 }}>
                <Text style={{ fontSize: 10, color: theme.textSecondary, fontWeight: 'bold', marginBottom: 2 }}>{t.notasOtros}</Text>
                <Text style={{ fontSize: 13, color: theme.text }}>{selectedClient.otros}</Text>
              </View>
            ) : null}
          </View>

          <TouchableOpacity
            style={[styles.modifyPaymentBtnSmall, { backgroundColor: theme.accent, marginTop: 15 }]}
            onPress={openPhysicalModal}
          >
            <Text style={[styles.modifyPaymentBtnTextSmall, isDarkMode && { color: '#000' }]}>{t.modificarDatos}</Text>
          </TouchableOpacity>
        </View>

        {/* RUTINA DE ENTRENAMIENTO (Lista dinámica) */}
        <View style={[styles.cardContainer, styles.trainingCard, { backgroundColor: isDarkMode ? '#0A1128' : '#E0F2FE', borderColor: isDarkMode ? '#1E40AF' : '#1E3A8A' }, { marginBottom: 25 }]}>
          <View style={[styles.trainingCardHeader, isDarkMode && { backgroundColor: '#1E3A8A', borderBottomColor: '#000' }]}>
            <Text style={styles.trainingCardHeaderText}>{t.rutinaEntrenamiento}</Text>
          </View>
          <View style={styles.cardBody}>
            {parseRoutine(selectedClient.zona1Texto).length === 0 ? (
              <Text style={[styles.cardBodyText, { color: theme.textSecondary }]}>{t.sinRutina}</Text>
            ) : (
              <FlatList
                data={parseRoutine(selectedClient.zona1Texto)}
                keyExtractor={(_, index) => `ex-${index}`}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View style={styles.routineDisplayItem}>
                    <Text style={[styles.routineDisplayTextMain, { color: theme.text }]}>
                      {item.ejercicio}
                    </Text>
                    <Text style={[styles.routineDisplayTextSub, { color: theme.textSecondary }]}>
                      {language === 'es' 
                        ? `${item.series} series | ${item.reps} reps | ${item.descanso} descanso`
                        : `${item.series} sets | ${item.reps} reps | ${item.descanso} rest`
                      }
                    </Text>
                  </View>
                )}
              />
            )}
            <TouchableOpacity
              style={[styles.modifyTrainingBtn, isDarkMode && { backgroundColor: '#1E40AF' }]}
              onPress={() => openTrainingManager(false)}
            >
              <Text style={styles.modifyTrainingBtnText}>{t.gestionarRutina}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ESTRATEGIA NUTRICIONAL (Lista dinámica) */}
        <View style={[styles.cardContainer, styles.dietCard, { backgroundColor: isDarkMode ? '#061A14' : '#ECFDF5', borderColor: isDarkMode ? '#059669' : '#059669' }]}>
          <View style={[styles.dietCardHeader, isDarkMode && { backgroundColor: '#065F46', borderBottomColor: '#000' }]}>
            <Text style={styles.dietCardHeaderText}>{t.estrategiaNutricional}</Text>
          </View>
          <View style={styles.cardBody}>
            {parseDiet(selectedClient.zona2Texto).length === 0 ? (
              <Text style={[styles.cardBodyText, { color: theme.textSecondary }]}>{t.sinDieta}</Text>
            ) : (
              <FlatList
                data={parseDiet(selectedClient.zona2Texto)}
                keyExtractor={(_, index) => `meal-${index}`}
                scrollEnabled={false}
                renderItem={({ item }) => (
                  <View style={[styles.dietDisplayItem, { backgroundColor: isDarkMode ? '#061A14' : '#ECFDF5' }]}>
                    <View style={styles.dietTimeBadge}>
                      <Text style={styles.dietTimeText}>{item.tiempo}</Text>
                    </View>
                    <Text style={[styles.dietMealTitle, { color: isDarkMode ? theme.accent : '#064E3B' }]}>{item.nombre}</Text>
                    <View style={[styles.dietIngredientsList, isDarkMode && { borderTopColor: '#1F2937' }]}>
                      {item.ingredientes.map((ing, i) => (
                        <Text key={i} style={[styles.dietIngredientText, { color: theme.textSecondary }]}>
                          • {ing.item} ({ing.cantidad})
                        </Text>
                      ))}
                    </View>
                  </View>
                )}
              />
            )}

            <TouchableOpacity
              style={styles.modifyDietBtn}
              onPress={() => openDietManager(false)}
            >
              <Text style={styles.modifyDietBtnText}>{t.modificarDieta}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Botones de Plantilla */}
        <View style={[styles.templateActionsContainer, isMobile && { flexDirection: 'column', gap: 10 }]}>
          <TouchableOpacity
            style={[styles.templateActionBtn, isMobile && { width: '100%' }]}
            onPress={() => setViewTemplatesModalVisible(true)}
          >
            <View style={styles.templateIconWrapper}>
              <Text style={styles.templateIconEmoji}>📋</Text>
            </View>
            <Text style={styles.templateActionText}>{t.plantillaBase}</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.templateActionBtn, { backgroundColor: '#CBD5E1' }, isMobile && { width: '100%' }]}
            onPress={() => setTemplateSelectionVisible(true)}
          >
            <View style={styles.templateIconWrapper}>
              <Text style={styles.templateIconEmoji}>➕</Text>
            </View>
            <Text style={[styles.templateActionText, { color: '#1E293B' }]}>{t.crearNuevaPlantilla}</Text>
          </TouchableOpacity>
        </View>

        {/* Botón Borrar Cliente */}
        <TouchableOpacity
          style={styles.deleteClientBtn}
          onPress={() => setDeleteModalVisible(true)}
        >
          <Text style={styles.deleteClientBtnText}>{t.borrarCliente}</Text>
        </TouchableOpacity>
      </ScrollView>
    </>
  );

  // -----------------------------------------------------
  // VISTA DE CONFIGURACIÓN
  // -----------------------------------------------------
  const ConfigView = () => (
    <View style={[styles.configContainer, { backgroundColor: theme.card, borderColor: theme.border, borderRadius: isMobile ? 0 : 24, borderWidth: isMobile ? 0 : 1 }]}>
      {!isMobile && (
        <View style={[styles.configHeader, { backgroundColor: theme.card, borderBottomColor: theme.border }]}>
          <Text style={[styles.configTitle, { color: theme.text }]}>{t.configuracion}</Text>
        </View>
      )}

      <ScrollView style={[styles.configScroll, isMobile && { padding: 14 }]} contentContainerStyle={isMobile && { paddingBottom: 80 }}>
        {/* SECCIÓN PERFIL */}
        <View style={[styles.configSection, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.perfilEntrenador}</Text>
          <View style={styles.profileCardNew}>
            <View style={[styles.profileAvatarLarge, { backgroundColor: isDarkMode ? '#1E293B' : '#E0E7FF' }]}>
              <Text style={[styles.profileAvatarTextLarge, { color: theme.accent }]}>
                {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
              </Text>
            </View>
            <View style={styles.profileInfoNew}>
              <Text style={[styles.profileNameNew, { color: theme.text }]}>{currentUser?.name || 'Coach'}</Text>
              <Text style={[styles.profileEmailNew, { color: theme.textSecondary }]}>{currentUser?.email || 'email@ejemplo.com'}</Text>
              <View style={[styles.sessionBadge, isDarkMode && { backgroundColor: '#064E3B' }]}>
                <Text style={[styles.sessionBadgeText, isDarkMode && { color: '#10B981' }]}>{t.sesionActiva}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* SECCIÓN REGISTRO DE ALUMNOS */}
        <View style={[styles.configSection, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.registroAlumnos}</Text>
          <Text style={{ fontSize: 13, color: theme.textSecondary, marginBottom: 12, lineHeight: 18 }}>
            {t.registroAlumnosDesc}
          </Text>
          <View style={{ flexDirection: isMobile ? 'column' : 'row', gap: 10, alignItems: isMobile ? 'stretch' : 'center' }}>
            <TextInput
              style={[styles.modalInput, { flex: isMobile ? undefined : 1, marginBottom: 0, backgroundColor: theme.card, borderColor: theme.inputBorder, color: theme.text, fontSize: 12 }]}
              value={`https://coachmgr.onrender.com/public/form.html?coachId=${currentUser?.userId}`}
              editable={false}
              selectTextOnFocus={true}
              {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
            />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <TouchableOpacity
                style={{ backgroundColor: theme.accent, paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, alignItems: 'center', justifyContent: 'center', flex: isMobile ? 1 : undefined, flexDirection: 'row', gap: 6 }}
                onPress={async () => {
                  const url = `https://coachmgr.onrender.com/public/form.html?coachId=${currentUser?.userId}`;
                  try {
                    await Clipboard.setStringAsync(url);
                    Alert.alert('✅ ' + t.exito, t.copiadoExito);
                  } catch (e) {
                    if (Platform.OS === 'web' && navigator?.clipboard) {
                      navigator.clipboard.writeText(url);
                      Alert.alert('✅ ' + t.exito, t.copiadoExito);
                    } else {
                      Alert.alert('Enlace de Registro', url);
                    }
                  }
                }}
              >
                <Text style={{ color: isDarkMode ? '#000' : '#FFF', fontWeight: 'bold' }}>📋 {t.copiar}</Text>
              </TouchableOpacity>

              {Platform.OS !== 'web' && (
                <TouchableOpacity
                  style={{ backgroundColor: isDarkMode ? '#1E293B' : '#E2E8F0', paddingVertical: 12, paddingHorizontal: 16, borderRadius: 10, alignItems: 'center', justifyContent: 'center', flex: isMobile ? 1 : undefined, flexDirection: 'row', gap: 6 }}
                  onPress={async () => {
                    const url = `https://coachmgr.onrender.com/public/form.html?coachId=${currentUser?.userId}`;
                    try {
                      await Share.share({
                        message: `Completa tu formulario de registro de CoachMgr aquí: ${url}`,
                        url: url,
                        title: 'Formulario de Registro CoachMgr'
                      });
                    } catch (e) {
                      console.log(e);
                    }
                  }}
                >
                  <Text style={{ color: theme.text, fontWeight: 'bold' }}>📤 {t.compartir || 'Compartir'}</Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>

        {/* SECCIÓN APARIENCIA */}
        <View style={[styles.configSection, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.apariencia}</Text>
          <TouchableOpacity
            style={styles.settingRow}
            onPress={() => setIsDarkMode(!isDarkMode)}
          >
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBox, { backgroundColor: isDarkMode ? '#1E293B' : '#475569' }]}>
                <Text style={{ fontSize: 18 }}>🌙</Text>
              </View>
              <Text style={[styles.settingLabel, { color: theme.text }]}>{t.modoOscuro}</Text>
            </View>
            <View style={[styles.customToggle, isDarkMode ? styles.customToggleActive : styles.customToggleInactive]}>
              <View style={[styles.customToggleCircle, isDarkMode ? styles.customToggleCircleActive : styles.customToggleCircleInactive]} />
            </View>
          </TouchableOpacity>
        </View>

        {/* SECCIÓN IDIOMA */}
        <View style={[styles.configSection, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.idiomaApp}</Text>
          <Text style={{ fontSize: 13, color: theme.textSecondary, marginBottom: 12 }}>
            {t.idiomaDesc}
          </Text>
          <View style={{ flexDirection: 'row', gap: 15 }}>
            <TouchableOpacity
              style={[
                { flex: 1, padding: 14, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.card, borderColor: theme.border },
                language === 'es' && { borderColor: theme.accent, backgroundColor: theme.activeLink }
              ]}
              onPress={() => setLanguage('es')}
            >
              <Text style={[{ fontWeight: '600', color: theme.textSecondary }, language === 'es' && { color: theme.accent }]}>Español 🇪🇸</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                { flex: 1, padding: 14, borderRadius: 10, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center', backgroundColor: theme.card, borderColor: theme.border },
                language === 'en' && { borderColor: theme.accent, backgroundColor: theme.activeLink }
              ]}
              onPress={() => setLanguage('en')}
            >
              <Text style={[{ fontWeight: '600', color: theme.textSecondary }, language === 'en' && { color: theme.accent }]}>English 🇬🇧</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* SECCIÓN CUENTA */}
        <View style={[styles.configSection, { backgroundColor: theme.bg, borderColor: theme.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.textSecondary }]}>{t.cuentaSeguridad}</Text>
          <TouchableOpacity
            style={[styles.logoutBtnModern, isDarkMode && { backgroundColor: '#2D1F1F', borderColor: '#451A1A' }]}
            onPress={handleLogout}
          >
            <Text style={[styles.logoutBtnModernText, isDarkMode && { color: '#FB7185' }]}>{t.cerrarSesion}</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.versionText}>{language === 'es' ? 'Versión 3.0.0' : 'Version 3.0.0'}</Text>
      </ScrollView>
    </View>
  );

  // -----------------------------------------------------
  // PANTALLA DE AUTENTICACIÓN → componente extraído
  // -----------------------------------------------------
  if (!currentUser) {
    return (
      <AuthScreen
        isLoginMode={isLoginMode}
        setIsLoginMode={setIsLoginMode}
        authData={authData}
        setAuthData={setAuthData}
        isAuthenticating={isAuthenticating}
        handleAuth={handleAuth}
        isDarkMode={isDarkMode}
      />
    );
  }

  // -----------------------------------------------------
  // PANTALLA PRINCIPAL RESPONSIVE (MÓVIL & ESCRITORIO)
  // -----------------------------------------------------
  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
      {Platform.OS === 'web' && (
        <style dangerouslySetInnerHTML={{__html: `
          ::-webkit-scrollbar {
            width: 8px;
            height: 8px;
          }
          ::-webkit-scrollbar-track {
            background: transparent;
          }
          ::-webkit-scrollbar-thumb {
            background: rgba(156, 163, 175, 0.4);
            border-radius: 99px;
          }
          ::-webkit-scrollbar-thumb:hover {
            background: rgba(156, 163, 175, 0.6);
          }
        `}} />
      )}

      {/* --- MODO MÓVIL (< 768px) --- */}
      {isMobile ? (
        <View style={{ flex: 1, backgroundColor: theme.bg }}>
          {/* Header Superior Móvil */}
          <View style={[styles.mobileTopBar, { backgroundColor: theme.sidebar, borderBottomColor: theme.border }]}>
            <Text style={[styles.mobileTopBarTitle, { color: theme.text }]} numberOfLines={1}>
              {mobileTab === 'inicio' && 'COACHMGR ⚡'}
              {mobileTab === 'clientes' && (selectedClient ? `${selectedClient.name} ${selectedClient.apellidos || ''}` : `${t.clientes}`)}
              {mobileTab === 'solicitudes' && (selectedPending ? `${selectedPending.name}` : `${t.solicitudes}`)}
              {mobileTab === 'configuracion' && `${t.configuracion}`}
            </Text>
            {mobileTab === 'clientes' && selectedClient && (
              <TouchableOpacity
                style={[styles.exportBtn, { backgroundColor: theme.accent, paddingVertical: 6, paddingHorizontal: 12 }]}
                onPress={handleExportPDF}
              >
                <Text style={[styles.exportBtnText, isDarkMode && { color: '#000' }, { fontSize: 12 }]}>{t.exportarBtn}</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Cuerpo Principal Móvil según pestaña activa */}
          <View style={{ flex: 1, backgroundColor: theme.bg }}>
            {mobileTab === 'inicio' && <HomeView />}

            {mobileTab === 'clientes' && (
              !selectedClient ? (
                <View style={{ flex: 1, backgroundColor: theme.sidebar }}>
                  {/* Buscador y Botón Nuevo */}
                  <View style={[styles.searchHeader, { backgroundColor: theme.sidebar, borderColor: theme.border }]}>
                    <View style={[styles.searchBox, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }]}>
                      <Text style={[styles.searchIcon, { color: theme.textSecondary }]}>🔍</Text>
                      <TextInput
                        style={[styles.searchInput, { color: theme.text }]}
                        placeholder={t.buscarClientes}
                        placeholderTextColor={theme.placeholder}
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        clearButtonMode="while-editing"
                        {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                      />
                    </View>
                    <TouchableOpacity
                      style={[styles.createButtonTop, { backgroundColor: theme.accent }]}
                      onPress={() => setModalVisible(true)}
                    >
                      <Text style={[styles.createButtonTextTop, isDarkMode && { color: '#000' }]}>{t.nuevo}</Text>
                    </TouchableOpacity>
                  </View>

                  {/* Lista de Clientes */}
                  {loading ? (
                    <ActivityIndicator size="large" color={theme.accent} style={{ marginTop: 40 }} />
                  ) : filteredClients.length === 0 ? (
                    <View style={styles.emptyContainer}>
                      <Text style={[styles.emptyListTitle, { color: theme.text }]}>{t.sinResultados}</Text>
                      <Text style={[styles.emptyListText, { color: theme.textSecondary }]}>{t.noClientes}</Text>
                    </View>
                  ) : (
                    <FlatList
                      data={filteredClients}
                      keyExtractor={(item) => item._id || item.name}
                      renderItem={renderClientItem}
                      contentContainerStyle={[styles.flatListContent, { paddingBottom: 80 }]}
                    />
                  )}
                </View>
              ) : (
                <View style={{ flex: 1 }}>
                  <TouchableOpacity
                    style={[styles.mobileBackBtn, { backgroundColor: theme.sidebar, borderBottomColor: theme.border }]}
                    onPress={() => setSelectedClient(null)}
                  >
                    <Text style={[styles.mobileBackBtnText, { color: theme.accent }]}>← {language === 'es' ? 'Volver a Clientes' : 'Back to Clients'}</Text>
                  </TouchableOpacity>
                  <ClientDetailContent />
                </View>
              )
            )}

            {mobileTab === 'solicitudes' && <PendingSubmissionsView />}

            {mobileTab === 'configuracion' && <ConfigView />}
          </View>

          {/* Barra de Navegación Inferior (Bottom Navigation Bar) */}
          <View style={[styles.bottomTabBar, { backgroundColor: theme.sidebar, borderTopColor: theme.border }]}>
            <TouchableOpacity
              style={styles.bottomTabItem}
              onPress={() => {
                setMobileTab('inicio');
                setSelectedClient(null);
                setSelectedPending(null);
              }}
            >
              <Text style={[styles.bottomTabIcon, mobileTab === 'inicio' && { transform: [{ scale: 1.15 }] }]}>🏠</Text>
              <Text style={[styles.bottomTabLabel, { color: mobileTab === 'inicio' ? theme.accent : theme.textSecondary }]}>{t.inicio}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.bottomTabItem}
              onPress={() => {
                setMobileTab('clientes');
              }}
            >
              <Text style={[styles.bottomTabIcon, mobileTab === 'clientes' && { transform: [{ scale: 1.15 }] }]}>👥</Text>
              <Text style={[styles.bottomTabLabel, { color: mobileTab === 'clientes' ? theme.accent : theme.textSecondary }]}>{t.clientes}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.bottomTabItem}
              onPress={() => {
                setMobileTab('solicitudes');
                fetchPendingClients();
              }}
            >
              <View style={{ position: 'relative' }}>
                <Text style={[styles.bottomTabIcon, mobileTab === 'solicitudes' && { transform: [{ scale: 1.15 }] }]}>📩</Text>
                {pendingClients.length > 0 && (
                  <View style={[styles.pendingBadge, { position: 'absolute', top: -4, right: -12, minWidth: 16, height: 16 }]}>
                    <Text style={[styles.pendingBadgeText, { fontSize: 9 }]}>{pendingClients.length}</Text>
                  </View>
                )}
              </View>
              <Text style={[styles.bottomTabLabel, { color: mobileTab === 'solicitudes' ? theme.accent : theme.textSecondary }]}>{t.solicitudes}</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.bottomTabItem}
              onPress={() => {
                setMobileTab('configuracion');
                setSelectedClient(null);
                setSelectedPending(null);
              }}
            >
              <Text style={[styles.bottomTabIcon, mobileTab === 'configuracion' && { transform: [{ scale: 1.15 }] }]}>⚙️</Text>
              <Text style={[styles.bottomTabLabel, { color: mobileTab === 'configuracion' ? theme.accent : theme.textSecondary }]}>{t.configuracion}</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : (
        /* --- MODO ESCRITORIO (>= 768px: Diseño Horizontal) --- */
        <View style={[styles.container, { backgroundColor: theme.bg }]}>

          {/* --- LEFT SIDEBAR (Siempre visible en escritorio) --- */}
          <View style={[styles.sidebar, { backgroundColor: theme.sidebar, borderColor: theme.border, shadowOpacity: isDarkMode ? 0.2 : 0.05 }]}>

            {/* SEARCH BAR WIDGET & CREATE BUTTON */}
            <View style={[styles.searchHeader, { backgroundColor: theme.sidebar, borderColor: theme.border }]}>
              <View style={[styles.searchBox, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }]}>
                <Text style={[styles.searchIcon, { color: theme.textSecondary }]}>🔍</Text>
                <TextInput
                  style={[styles.searchInput, { color: theme.text }]}
                  placeholder={t.buscarClientes}
                  placeholderTextColor={theme.placeholder}
                  value={searchQuery}
                  onChangeText={setSearchQuery}
                  clearButtonMode="while-editing"
                  {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                />
              </View>
              <TouchableOpacity
                style={[styles.createButtonTop, { backgroundColor: theme.accent }]}
                onPress={() => setModalVisible(true)}
              >
                <Text style={[styles.createButtonTextTop, isDarkMode && { color: '#000' }]}>{t.nuevo}</Text>
              </TouchableOpacity>
            </View>

            {/* CLIENT LIST AREA */}
            <View style={[styles.clientListContainer, { backgroundColor: theme.sidebar }]}>
              {loading ? (
                <ActivityIndicator size="large" color={theme.accent} style={{ marginTop: 40 }} />
              ) : filteredClients.length === 0 ? (
                <View style={styles.emptyContainer}>
                  <Text style={[styles.emptyListTitle, { color: theme.text }]}>{t.sinResultados}</Text>
                  <Text style={[styles.emptyListText, { color: theme.textSecondary }]}>{t.noClientes}</Text>
                </View>
              ) : (
                <FlatList
                  data={filteredClients}
                  keyExtractor={(item) => item._id || item.name}
                  renderItem={renderClientItem}
                  horizontal={false}
                  showsVerticalScrollIndicator={true}
                  contentContainerStyle={styles.flatListContent}
                />
              )}
            </View>

            {/* SIDE MENU (BOTTOM OF SIDEBAR) */}
            <View style={[styles.sideMenu, { backgroundColor: theme.sidebar, borderColor: theme.border }]}>
              <TouchableOpacity
                style={[styles.sideMenuItem, !showConfig && !pendingModalVisible && !selectedClient && { backgroundColor: theme.activeLink }]}
                onPress={() => {
                  setShowConfig(false);
                  setSelectedClient(null);
                  setPendingModalVisible(false);
                }}
              >
                <Text style={[styles.sideMenuIcon, !showConfig && !pendingModalVisible && !selectedClient && { opacity: 1 }, isDarkMode && { opacity: 0.8 }]}>🏠</Text>
                <Text style={[styles.sideMenuText, { color: !showConfig && !pendingModalVisible && !selectedClient ? theme.accent : theme.textSecondary }]}>{t.inicio}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.sideMenuItem, pendingModalVisible && { backgroundColor: theme.activeLink }]}
                onPress={() => {
                  setPendingModalVisible(true);
                  setShowConfig(false);
                  fetchPendingClients();
                }}
              >
                <Text style={[styles.sideMenuIcon, pendingModalVisible && { opacity: 1 }, isDarkMode && { opacity: 0.8 }]}>📩</Text>
                <Text style={[styles.sideMenuText, { color: pendingModalVisible ? theme.accent : theme.textSecondary }]}>{t.solicitudes}</Text>
                {pendingClients.length > 0 && (
                  <View style={styles.pendingBadge}>
                    <Text style={styles.pendingBadgeText}>{pendingClients.length}</Text>
                  </View>
                )}
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.sideMenuItem, showConfig && { backgroundColor: theme.activeLink }]}
                onPress={() => {
                  setShowConfig(true);
                  setPendingModalVisible(false);
                }}
              >
                <Text style={[styles.sideMenuIcon, { fontSize: 18, marginRight: 10, opacity: 1 }]}>
                  {language === 'es' ? '🇪🇸' : '🇬🇧'}
                </Text>
                <Text style={[styles.sideMenuText, { color: showConfig ? theme.accent : theme.textSecondary }]}>{t.configuracion}</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* --- RIGHT MAIN CONTENT AREA (Escritorio) --- */}
          <View style={[styles.mainContentArea, { backgroundColor: theme.bg }]}>
            {pendingModalVisible ? (
              <PendingSubmissionsView />
            ) : !showConfig ? (
              !selectedClient ? (
                <HomeView />
              ) : (
                <ClientDetailContent />
              )
            ) : (
              <ConfigView />
            )}
          </View>
        </View>
      )}

      {/* EDIT PHYSICAL DATA MODAL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={physicalModalVisible}
        onRequestClose={() => setPhysicalModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { backgroundColor: theme.card, borderColor: theme.border, width: '90%', maxWidth: 500, maxHeight: '90%' }]}>
            <ScrollView showsVerticalScrollIndicator={true} persistentScrollbar={true} contentContainerStyle={{ paddingBottom: 20, paddingRight: 5 }}>
              <Text style={[styles.modalTitle, { color: theme.text, marginBottom: 20 }]}>{t.modificarDatosFisicosTitulo}</Text>

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.edad}</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder={t.placeholderEdad}
                placeholderTextColor={theme.placeholder}
                keyboardType="numeric"
                value={editPhysicalData.edad}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, edad: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.genero}</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder={t.placeholderGenero}
                placeholderTextColor={theme.placeholder}
                value={editPhysicalData.genero}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, genero: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.peso} (kg)</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder={t.placeholderPeso}
                placeholderTextColor={theme.placeholder}
                keyboardType="numeric"
                value={editPhysicalData.peso}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, peso: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.altura} (cm)</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder={t.placeholderAltura}
                placeholderTextColor={theme.placeholder}
                keyboardType="numeric"
                value={editPhysicalData.altura}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, altura: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.molestias}</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text, height: 70, paddingVertical: 8 }]}
                placeholder={t.placeholderMolestias}
                placeholderTextColor={theme.placeholder}
                multiline={true}
                numberOfLines={3}
                value={editPhysicalData.molestiaMuscular}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, molestiaMuscular: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.lesiones}</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text, height: 70, paddingVertical: 8 }]}
                placeholder={t.placeholderLesiones}
                placeholderTextColor={theme.placeholder}
                multiline={true}
                numberOfLines={3}
                value={editPhysicalData.lesion}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, lesion: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.alergias}</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text, height: 70, paddingVertical: 8 }]}
                placeholder={t.placeholderAlergias}
                placeholderTextColor={theme.placeholder}
                multiline={true}
                numberOfLines={3}
                value={editPhysicalData.alergiaComida}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, alergiaComida: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.notasOtros}</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text, height: 70, paddingVertical: 8 }]}
                placeholder={t.placeholderNotas}
                placeholderTextColor={theme.placeholder}
                multiline={true}
                numberOfLines={3}
                value={editPhysicalData.otros}
                onChangeText={(text) => setEditPhysicalData({ ...editPhysicalData, otros: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <View style={[styles.modalButtonsGroup, { marginTop: 15 }]}>
                <TouchableOpacity
                  style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                  onPress={() => setPhysicalModalVisible(false)}
                >
                  <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>{t.cancelar}</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.saveBtn, { backgroundColor: theme.accent }]}
                  onPress={handleUpdatePhysical}
                >
                  <Text style={[styles.saveBtnText, isDarkMode && { color: '#000' }]}>{t.guardar}</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* CREATE CLIENT MODAL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>{t.crearNuevoClienteTitulo}</Text>

            <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.nombreInputLabel}</Text>
            <TextInput
              style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
              placeholder={t.placeholderNombre}
              placeholderTextColor={theme.placeholder}
              value={newClientData.name}
              onChangeText={(text) => setNewClientData({ ...newClientData, name: text })}
              {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
            />

            <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.apellidosInputLabel}</Text>
            <TextInput
              style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
              placeholder={t.placeholderApellidos}
              placeholderTextColor={theme.placeholder}
              value={newClientData.apellidos}
              onChangeText={(text) => setNewClientData({ ...newClientData, apellidos: text })}
              {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
            />

            <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.edad}</Text>
            <TextInput
              style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
              placeholder={t.placeholderEdad}
              placeholderTextColor={theme.placeholder}
              keyboardType="numeric"
              value={newClientData.edad}
              onChangeText={(text) => setNewClientData({ ...newClientData, edad: text })}
              {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
            />

            <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>{t.tipoServicioInputLabel}</Text>
            <View style={styles.serviceSelectorRow}>
              <TouchableOpacity
                style={[styles.serviceBtn, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }, newClientData.servicio === 'normal' && { borderColor: theme.accent, backgroundColor: theme.activeLink }]}
                onPress={() => setNewClientData({ ...newClientData, servicio: 'normal' })}
              >
                <Text style={[styles.serviceBtnText, { color: theme.textSecondary }, newClientData.servicio === 'normal' && { color: theme.accent }]}>{t.normal}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.serviceBtn, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }, newClientData.servicio === 'premium' && { borderColor: theme.accent, backgroundColor: theme.activeLink }]}
                onPress={() => setNewClientData({ ...newClientData, servicio: 'premium' })}
              >
                <Text style={[styles.serviceBtnText, { color: theme.textSecondary }, newClientData.servicio === 'premium' && { color: theme.accent }]}>{t.premium}</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalButtonsGroup}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>{t.cancelar}</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: '#10B981' }]}
                onPress={handleCreateClient}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.saveBtnText}>{t.guardarClienteBtn}</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* MODAL GESTOR DE RUTINA (LISTA DE ITEMS - Estilo Imagen de Referencia) */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={trainingListModalVisible}
        onRequestClose={() => setTrainingListModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { padding: 0, overflow: 'hidden', backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={[styles.managerHeader, { backgroundColor: isDarkMode ? '#000' : '#0F172A', borderBottomWidth: 1, borderBottomColor: theme.border }]}>
              <Text style={[styles.managerTitle, { color: '#FFF' }]}>
                {isTemplateMode ? 'Crear Plantilla de Rutina' : 'Gestión de Entrenamiento'}
              </Text>
            </View>

            <View style={[styles.managerBody, { backgroundColor: theme.bg }]}>
              {/* Campo para el nombre de la plantilla (solo en modo plantilla) */}
              {isTemplateMode && (
                <View style={{ padding: 20, backgroundColor: theme.card, borderBottomWidth: 1, borderColor: showNameError ? '#EF4444' : theme.border }}>
                  <Text style={[styles.inputLabel, { color: showNameError ? '#EF4444' : theme.textSecondary, marginTop: 0 }]}>
                    Nombre de la Plantilla {showNameError && "(Obligatorio)"}
                  </Text>
                  <TextInput
                    style={[
                      styles.modalInput,
                      { backgroundColor: theme.inputBg, borderColor: showNameError ? '#EF4444' : theme.inputBorder, color: theme.text },
                      showNameError && { borderWidth: 2 }
                    ]}
                    placeholder="Ej. Rutina de Fuerza Básica"
                    placeholderTextColor={theme.placeholder}
                    value={templateName}
                    onChangeText={(val) => {
                      setTemplateName(val);
                      if (val.trim()) setShowNameError(false);
                    }}
                    {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                  />
                </View>
              )}

              <View style={{ padding: 20, backgroundColor: theme.card, borderBottomWidth: 1, borderColor: theme.border, alignItems: 'center' }}>
                <TouchableOpacity
                  style={[styles.saveBtn, { backgroundColor: theme.accent, width: '80%', paddingVertical: 12 }]}
                  onPress={() => setLoadTemplateModalVisible(true)}
                >
                  <Text style={[styles.saveBtnText, { fontSize: 16, color: isDarkMode ? '#000' : '#FFF' }]}>Cargar Plantilla</Text>
                </TouchableOpacity>
              </View>
              <ScrollView
                style={styles.managerScroll}
                contentContainerStyle={{ padding: 25 }}
              >
                {routineList.length === 0 ? (
                  <Text style={{ textAlign: 'center', color: theme.textSecondary, marginTop: 20 }}>No hay ejercicios en la rutina.</Text>
                ) : (
                  routineList.map((item, index) => (
                    <View key={index} style={[styles.managerItemCard, { backgroundColor: theme.card, borderColor: theme.border }]}>
                      <View style={[styles.managerItemHeader, { borderBottomColor: theme.border }]}>
                        <Text style={[styles.managerItemTitle, { color: theme.textSecondary }]}>Nombre del Ejercicio</Text>
                        <View style={[styles.managerItemValueBox, { backgroundColor: theme.bg, borderColor: theme.border }]}>
                          <Text style={[styles.managerItemValueText, { color: theme.text }]}>{item.ejercicio}</Text>
                        </View>
                      </View>

                      <View style={[styles.managerItemDetails, { backgroundColor: theme.bg }]}>
                        <Text style={[styles.managerItemDetailsTitle, { color: theme.textSecondary }]}>Detalles</Text>
                        <View style={[styles.managerItemDetailsBox, { backgroundColor: theme.card, borderColor: theme.border }]}>
                          <Text style={[styles.managerItemDescription, { color: theme.text, borderBottomColor: theme.border }]}>
                            {item.series} series | {item.reps} reps | {item.descanso} descanso
                          </Text>
                          <View style={styles.managerBadgeRow}>
                            <View style={[styles.managerBadge, { backgroundColor: theme.accent }]}><Text style={[styles.managerBadgeText, { color: isDarkMode ? '#000' : '#FFF' }]}>{item.reps} Reps</Text></View>
                            <TouchableOpacity
                              style={[styles.managerBadge, { backgroundColor: '#EF4444' }]}
                              onPress={() => handleRemoveExercise(index)}
                            >
                              <Text style={styles.managerBadgeText}>Eliminar</Text>
                            </TouchableOpacity>
                          </View>
                        </View>
                      </View>
                    </View>
                  ))
                )}

                <TouchableOpacity
                  style={[styles.addNewItemBtn, { backgroundColor: theme.card, borderColor: theme.border }]}
                  onPress={openAddExerciseForm}
                >
                  <View style={styles.addNewItemCircle}>
                    <Text style={[styles.addNewItemPlus, { color: theme.text }]}>+</Text>
                  </View>
                  <Text style={[styles.addNewItemText, { color: theme.textSecondary }]}>Añadir nuevo ejercicio</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>

            <View style={[styles.modalButtonsGroup, { padding: 25, marginTop: 0, backgroundColor: theme.card, borderTopWidth: 1, borderTopColor: theme.border }]}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setTrainingListModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: '#10B981' }]}
                onPress={saveFullRoutine}
                disabled={isSubmitting}
              >
                <Text style={styles.saveBtnText}>Guardar Rutina</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      {/* MODAL GESTOR DE DIETA (ESTILO LISTA RUTINA) */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={dietModalVisible}
        onRequestClose={() => setDietModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { padding: 0, overflow: 'hidden', backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={[styles.managerHeader, { backgroundColor: isDarkMode ? '#064E3B' : '#059669', borderBottomWidth: 1, borderBottomColor: theme.border }]}>
              <View style={{ flex: 1, alignItems: 'center' }}>
                <Text style={[styles.managerTitle, { color: '#FFF' }]}>Estrategia Nutricional</Text>
                <Text style={[styles.managerSubtitle, { color: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: '700' }]}>
                  {isTemplateMode ? "CREANDO PLANTILLA" : `CLIENTE: ${selectedClient?.name?.toUpperCase()}`}
                </Text>
              </View>
            </View>

            <View style={[styles.managerBody, { backgroundColor: theme.bg }]}>
              {/* Campo para el nombre de la plantilla (solo en modo plantilla) */}
              {isTemplateMode && (
                <View style={{ padding: 20, backgroundColor: theme.card, borderBottomWidth: 1, borderColor: showNameError ? '#EF4444' : theme.border }}>
                  <Text style={[styles.inputLabel, { color: showNameError ? '#EF4444' : theme.textSecondary, marginTop: 0 }]}>
                    Nombre de la Plantilla {showNameError && "(Obligatorio)"}
                  </Text>
                  <TextInput
                    style={[
                      styles.modalInput,
                      { backgroundColor: theme.inputBg, borderColor: showNameError ? '#EF4444' : theme.inputBorder, color: theme.text },
                      showNameError && { borderWidth: 2 }
                    ]}
                    placeholder="Ej. Dieta Volumen Pro"
                    placeholderTextColor={theme.placeholder}
                    value={templateName}
                    onChangeText={(val) => {
                      setTemplateName(val);
                      if (val.trim()) setShowNameError(false);
                    }}
                    {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                  />
                </View>
              )}

              <View style={{ padding: 20, backgroundColor: theme.card, borderBottomWidth: 1, borderColor: theme.border, alignItems: 'center' }}>
                <TouchableOpacity
                  style={[styles.saveBtn, { backgroundColor: '#059669', width: '80%', paddingVertical: 12 }]}
                  onPress={() => setLoadDietTemplateModalVisible(true)}
                >
                  <Text style={[styles.saveBtnText, { fontSize: 16, color: '#FFF' }]}>Cargar Plantilla</Text>
                </TouchableOpacity>
              </View>
              <ScrollView
                style={styles.managerScroll}
                contentContainerStyle={{ padding: 25 }}
              >
                {dietList.length === 0 ? (
                  <Text style={{ textAlign: 'center', color: theme.textSecondary, marginTop: 20 }}>No hay comidas añadidas aún.</Text>
                ) : (
                  dietList.map((meal, index) => (
                    <View key={index} style={[styles.managerItemCard, { backgroundColor: isDarkMode ? '#061A14' : '#ECFDF5' }]}>
                      <View style={[styles.managerItemHeader, { backgroundColor: isDarkMode ? '#064E3B' : '#F0FDF4', borderBottomColor: isDarkMode ? '#065F46' : '#DCFCE7' }]}>
                        <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                          <Text style={[styles.managerItemTitle, { color: isDarkMode ? '#10B981' : '#065F46' }]}>Horario</Text>
                          <View style={styles.dietTimeBadgeMini}><Text style={styles.dietTimeTextMini}>{meal.tiempo}</Text></View>
                        </View>
                        <Text style={[styles.managerItemValueText, { marginTop: 10, color: isDarkMode ? '#FFF' : '#064E3B' }]}>{meal.nombre}</Text>
                      </View>

                      <View style={[styles.managerItemDetails, { backgroundColor: theme.bg }]}>
                        <Text style={[styles.managerItemDetailsTitle, { color: isDarkMode ? '#059669' : '#065F46' }]}>Ingredientes / Cantidades</Text>
                        <View style={[styles.managerItemDetailsBox, { backgroundColor: theme.card, borderColor: isDarkMode ? '#064E3B' : '#059669' }]}>
                          {meal.ingredientes.map((ing, iIdx) => (
                            <Text key={iIdx} style={[styles.managerItemDescription, { color: theme.text, borderBottomColor: theme.border }]}>
                              • {ing.item} → <Text style={{ fontWeight: 'bold', color: '#10B981' }}>{ing.cantidad}</Text>
                            </Text>
                          ))}

                          <TouchableOpacity
                            style={[styles.managerBadge, { backgroundColor: '#EF4444', alignSelf: 'flex-end', marginTop: 10 }]}
                            onPress={() => removeMealFromList(index)}
                          >
                            <Text style={styles.managerBadgeText}>Eliminar Comida</Text>
                          </TouchableOpacity>
                        </View>
                      </View>
                    </View>
                  ))
                )}

                <TouchableOpacity
                  style={[styles.addNewItemBtn, { backgroundColor: theme.card, borderColor: isDarkMode ? '#064E3B' : '#059669' }]}
                  onPress={openAddMealForm}
                >
                  <View style={styles.addNewItemCircle}>
                    <Text style={[styles.addNewItemPlus, { color: isDarkMode ? '#FFF' : '#064E3B' }]}>+</Text>
                  </View>
                  <Text style={[styles.addNewItemText, { color: theme.textSecondary }]}>Añadir comida</Text>
                </TouchableOpacity>
              </ScrollView>
            </View>

            <View style={[styles.modalButtonsGroup, { padding: 25, marginTop: 0, backgroundColor: theme.card, borderTopWidth: 1, borderTopColor: theme.border }]}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setDietModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: '#059669' }]}
                onPress={handleUpdateDiet}
                disabled={isSubmitting}
              >
                <Text style={styles.saveBtnText}>Guardar Plan</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      {/* MODAL EDITOR DE COMIDA */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={mealModalVisible}
        onRequestClose={() => setMealModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { maxWidth: 550, padding: 30, backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: isDarkMode ? theme.accent : '#064E3B' }]}>Detalles de la Comida</Text>

            <ScrollView showsVerticalScrollIndicator={false}>
              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Hora / Momento</Text>
              <View style={styles.dietTimeSelector}>
                {['Desayuno', 'Almuerzo', 'Comida', 'Merienda', 'Cena'].map((t) => (
                  <TouchableOpacity
                    key={t}
                    style={[styles.timeOption, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }, editMealData.tiempo === t && styles.timeOptionActive]}
                    onPress={() => setEditMealData({ ...editMealData, tiempo: t })}
                  >
                    <Text style={[styles.timeOptionText, { color: theme.textSecondary }, editMealData.tiempo === t && styles.timeOptionTextActive]}>{t}</Text>
                  </TouchableOpacity>
                ))}
              </View>

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Nombre de la Comida</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder="Ej. Pollo con arroz"
                placeholderTextColor={theme.placeholder}
                value={editMealData.nombre}
                onChangeText={(text) => setEditMealData({ ...editMealData, nombre: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <View style={{ marginTop: 20 }}>
                <Text style={[styles.inputLabel, { marginBottom: 15, color: theme.textSecondary }]}>Ingredientes y Cantidades</Text>
                {editMealData.ingredientes.map((ing, index) => (
                  <View key={index} style={styles.ingredientRow}>
                    <TextInput
                      style={[styles.modalInput, { flex: 2, marginRight: 8, backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                      placeholder="Ingrediente"
                      placeholderTextColor={theme.placeholder}
                      value={ing.item}
                      onChangeText={(val) => updateIngredient(index, 'item', val)}
                      {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                    />
                    <TextInput
                      style={[styles.modalInput, { flex: 1, marginRight: 8, backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                      placeholder="Cantidad"
                      placeholderTextColor={theme.placeholder}
                      value={ing.cantidad}
                      onChangeText={(val) => updateIngredient(index, 'cantidad', val)}
                      {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                    />
                    <TouchableOpacity onPress={() => removeIngredientFromMeal(index)}>
                      <Text style={{ fontSize: 24, color: '#EF4444' }}>×</Text>
                    </TouchableOpacity>
                  </View>
                ))}

                <TouchableOpacity style={[styles.addIngredientBtn, { borderColor: theme.accent }]} onPress={addIngredientToMeal}>
                  <Text style={[styles.addIngredientBtnText, { color: theme.accent }]}>+ Añadir ingrediente</Text>
                </TouchableOpacity>
              </View>
            </ScrollView>

            <View style={styles.modalButtonsGroup}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setMealModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: '#10B981' }]}
                onPress={saveMealToList}
              >
                <Text style={styles.saveBtnText}>Añadir Comida</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      {/* MODAL SELECCIÓN DE TIPO DE PLANTILLA */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={templateSelectionVisible}
        onRequestClose={() => setTemplateSelectionVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { maxWidth: 700, backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>¿Qué plantilla quieres crear?</Text>

            <View style={styles.selectionButtonGroup}>
              <TouchableOpacity
                style={[styles.selectionBtn, { backgroundColor: '#1E3A8A' }]}
                onPress={() => {
                  setTemplateSelectionVisible(false);
                  openTrainingManager(true);
                }}
              >
                <View style={[styles.selectionIconBox, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                  <Text style={{ fontSize: 24 }}>💪</Text>
                </View>
                <Text style={styles.selectionBtnText}>Rutina</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.selectionBtn, { backgroundColor: '#059669' }]}
                onPress={() => {
                  setTemplateSelectionVisible(false);
                  openDietManager(true);
                }}
              >
                <View style={[styles.selectionIconBox, { backgroundColor: 'rgba(255,255,255,0.1)' }]}>
                  <Text style={{ fontSize: 40 }}>🥗</Text>
                </View>
                <Text style={styles.selectionBtnText}>Dieta /{"\n"}Nutrición</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.cancelBtn, { marginTop: 30, width: '90%', alignSelf: 'center', backgroundColor: theme.bg }]}
              onPress={() => setTemplateSelectionVisible(false)}
            >
              <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal >

      {/* MODAL PARA CARGAR PLANTILLA */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={loadTemplateModalVisible}
        onRequestClose={() => setLoadTemplateModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { maxWidth: 500, backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Cargar Plantilla</Text>
            <ScrollView style={{ maxHeight: 400, width: '100%' }} showsVerticalScrollIndicator={true}>
              {routineTemplates.length > 0 ? (
                routineTemplates.map((template) => (
                  <TouchableOpacity
                    key={template.id}
                    style={[styles.templateItemCard, { width: '100%', marginBottom: 12, backgroundColor: isDarkMode ? '#1E293B' : '#EFF6FF', borderColor: isDarkMode ? '#3B82F6' : '#BFDBFE' }]}
                    onPress={() => {
                      setRoutineList(template.routine);
                      setLoadTemplateModalVisible(false);
                      Alert.alert('Cargada', `Se ha cargado la plantilla "${template.name}". Recuerda guardar los cambios.`);
                    }}
                  >
                    <View style={styles.templateItemHeader}>
                      <Text style={[styles.templateItemName, { fontSize: 16, color: isDarkMode ? '#FFF' : '#1E40AF' }]}>{template.name}</Text>
                      <Text style={{ fontSize: 18 }}>📋</Text>
                    </View>
                    <Text style={[styles.templateItemInfo, { color: theme.accent, fontWeight: 'bold' }]}>{template.routine.length} ejercicios</Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={{ textAlign: 'center', color: theme.textSecondary, padding: 20 }}>No hay plantillas guardadas.</Text>
              )}
            </ScrollView>
            <TouchableOpacity
              style={[styles.cancelBtn, { marginTop: 25, width: '100%', backgroundColor: theme.bg }]}
              onPress={() => setLoadTemplateModalVisible(false)}
            >
              <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal >

      {/* MODAL PARA CARGAR PLANTILLA DIETA */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={loadDietTemplateModalVisible}
        onRequestClose={() => setLoadDietTemplateModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { maxWidth: 500, backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Cargar Plantilla de Dieta</Text>
            <ScrollView style={{ maxHeight: 400, width: '100%' }} showsVerticalScrollIndicator={true}>
              {dietTemplates.length > 0 ? (
                dietTemplates.map((template) => (
                  <TouchableOpacity
                    key={template.id}
                    style={[styles.templateItemCard, { width: '100%', marginBottom: 12, backgroundColor: isDarkMode ? '#064E3B' : '#ECFDF5', borderColor: '#059669' }]}
                    onPress={() => {
                      setDietList(template.diet);
                      setLoadDietTemplateModalVisible(false);
                      Alert.alert('Cargada', `Se ha cargado la plantilla "${template.name}". Recuerda guardar los cambios.`);
                    }}
                  >
                    <View style={styles.templateItemHeader}>
                      <Text style={[styles.templateItemName, { fontSize: 16, color: isDarkMode ? '#FFF' : '#065F46' }]}>{template.name}</Text>
                      <Text style={{ fontSize: 18 }}>🥡</Text>
                    </View>
                    <Text style={[styles.templateItemInfo, { color: isDarkMode ? '#10B981' : '#059669', fontWeight: 'bold' }]}>{template.diet.length} comidas</Text>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={{ textAlign: 'center', color: theme.textSecondary, padding: 20 }}>No hay plantillas de dieta guardadas.</Text>
              )}
            </ScrollView>
            <TouchableOpacity
              style={[styles.cancelBtn, { marginTop: 25, width: '100%', backgroundColor: theme.bg }]}
              onPress={() => setLoadDietTemplateModalVisible(false)}
            >
              <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cerrar</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal >

      {/* MODAL DETALLE DE EJERCICIO (FORMULARIO 4 CAMPOS) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={trainingModalVisible}
        onRequestClose={() => setTrainingModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { maxWidth: 500, backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Detalles del Ejercicio</Text>

            <View style={styles.trainingForm}>
              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Ejercicio</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder="Ej. Press de Banca"
                placeholderTextColor={theme.placeholder}
                value={editTrainingData.ejercicio}
                onChangeText={(text) => setEditTrainingData({ ...editTrainingData, ejercicio: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />

              <View style={styles.modalRow}>
                <View style={{ flex: 1, marginRight: 10 }}>
                  <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Series</Text>
                  <TextInput
                    style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                    placeholder="Ej. 4"
                    placeholderTextColor={theme.placeholder}
                    keyboardType="numeric"
                    value={editTrainingData.series}
                    onChangeText={(text) => setEditTrainingData({ ...editTrainingData, series: text })}
                    {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                  />
                </View>
                <View style={{ flex: 1, marginLeft: 10 }}>
                  <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Reps</Text>
                  <TextInput
                    style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                    placeholder="Ej. 12"
                    placeholderTextColor={theme.placeholder}
                    keyboardType="numeric"
                    value={editTrainingData.reps}
                    onChangeText={(text) => setEditTrainingData({ ...editTrainingData, reps: text })}
                    {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
                  />
                </View>
              </View>

              <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Descanso entre series</Text>
              <TextInput
                style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
                placeholder="Ej. 60-90 segundos"
                placeholderTextColor={theme.placeholder}
                value={editTrainingData.descanso}
                onChangeText={(text) => setEditTrainingData({ ...editTrainingData, descanso: text })}
                {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
              />
            </View>

            <View style={styles.modalButtonsGroup}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setTrainingModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: theme.accent }]}
                onPress={handleAddExerciseToList}
              >
                <Text style={[styles.saveBtnText, isDarkMode && { color: '#000' }]}>Añadir a la lista</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      {/* MODAL PARA VER TODAS LAS PLANTILLAS (Triggered by Plantilla Base) */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={viewTemplatesModalVisible}
        onRequestClose={() => setViewTemplatesModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { maxWidth: 800, padding: 0, overflow: 'hidden', backgroundColor: theme.card, borderColor: theme.border }]}>
            <View style={[styles.managerHeader, { backgroundColor: isDarkMode ? '#1E293B' : '#1E3A8A', borderBottomColor: theme.border }]}>
              <Text style={[styles.managerTitle, { color: '#FFF' }]}>Gestión de Plantillas</Text>
            </View>

            <ScrollView style={{ padding: 25, maxHeight: 600 }}>
              <Text style={[styles.cardHeaderText, { marginBottom: 15, textAlign: 'center', color: theme.text }]}>Plantillas de Entrenamiento</Text>
              {routineTemplates.length > 0 ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 15, justifyContent: 'center', marginBottom: 30 }}>
                  {routineTemplates.map((template) => (
                    <View key={template.id} style={[styles.templateItemCard, { width: 220, backgroundColor: theme.bg, borderColor: isDarkMode ? '#1E3A8A' : '#3B82F6' }]}>
                      <View style={styles.templateItemHeader}>
                        <Text style={[styles.templateItemName, { color: theme.text }]} numberOfLines={1}>{template.name}</Text>
                        <TouchableOpacity onPress={() => deleteRoutineTemplate(template.id)}>
                          <Text style={{ color: '#EF4444', fontWeight: 'bold', fontSize: 18 }}>×</Text>
                        </TouchableOpacity>
                      </View>
                      <Text style={[styles.templateItemInfo, { color: theme.accent }]}>{template.routine.length} ejercicios</Text>
                      <TouchableOpacity
                        style={[styles.applyTemplateBtn, { backgroundColor: theme.accent }]}
                        onPress={() => applyRoutineTemplate(template)}
                      >
                        <Text style={[styles.applyTemplateBtnText, isDarkMode && { color: '#000' }]}>Aplicar</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={{ textAlign: 'center', color: theme.textSecondary, paddingBottom: 20 }}>No hay plantillas de rutina.</Text>
              )}

              <View style={{ height: 2, backgroundColor: theme.border, marginVertical: 20 }} />

              <Text style={[styles.cardHeaderText, { marginBottom: 15, textAlign: 'center', color: '#059669' }]}>Plantillas de Dieta</Text>
              {dietTemplates.length > 0 ? (
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 15, justifyContent: 'center' }}>
                  {dietTemplates.map((template) => (
                    <View key={template.id} style={[styles.templateItemCard, { width: 220, borderColor: '#059669', backgroundColor: isDarkMode ? '#061A14' : '#ECFDF5' }]}>
                      <View style={styles.templateItemHeader}>
                        <Text style={[styles.templateItemName, { color: isDarkMode ? '#FFF' : '#065F46' }]} numberOfLines={1}>{template.name}</Text>
                        <TouchableOpacity onPress={() => deleteDietTemplate(template.id)}>
                          <Text style={{ color: '#EF4444', fontWeight: 'bold', fontSize: 18 }}>×</Text>
                        </TouchableOpacity>
                      </View>
                      <Text style={[styles.templateItemInfo, { color: isDarkMode ? '#10B981' : '#059669' }]}>{template.diet.length} comidas</Text>
                      <TouchableOpacity
                        style={[styles.applyTemplateBtn, { backgroundColor: isDarkMode ? '#10B981' : '#059669' }]}
                        onPress={() => applyDietTemplate(template)}
                      >
                        <Text style={styles.applyTemplateBtnText}>Aplicar</Text>
                      </TouchableOpacity>
                    </View>
                  ))}
                </View>
              ) : (
                <Text style={{ textAlign: 'center', color: theme.textSecondary }}>No hay plantillas de dieta.</Text>
              )}
            </ScrollView>

            <View style={{ padding: 20, borderTopWidth: 1, borderColor: theme.border, backgroundColor: theme.bg }}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.card }]}
                onPress={() => setViewTemplatesModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cerrar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      {/* MODAL MODIFICAR PAGO / CUOTA */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={paymentModalVisible}
        onRequestClose={() => setPaymentModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { backgroundColor: theme.card, borderColor: theme.border }]}>
            <Text style={[styles.modalTitle, { color: theme.text }]}>Modificar Pago y Cuota</Text>
            <Text style={{ textAlign: 'center', marginBottom: 20, color: theme.textSecondary, fontWeight: 'bold' }}>
              Cliente: {selectedClient?.name} {selectedClient?.apellidos}
            </Text>

            <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Día de pago</Text>
            <TextInput
              style={[styles.modalInput, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder, color: theme.text }]}
              placeholder="Ej. 05 de cada mes / 09/03/2026"
              placeholderTextColor={theme.placeholder}
              value={editPaymentData.diaPago}
              onChangeText={(text) => setEditPaymentData({ ...editPaymentData, diaPago: text })}
              {...(Platform.OS === 'web' && { outlineStyle: 'none' })}
            />

            <Text style={[styles.inputLabel, { color: theme.textSecondary }]}>Tipo de Cuota</Text>
            <View style={styles.serviceSelectorRow}>
              <TouchableOpacity
                style={[styles.serviceBtn, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }, editPaymentData.servicio === 'normal' && { borderColor: theme.accent, backgroundColor: theme.activeLink }]}
                onPress={() => setEditPaymentData({ ...editPaymentData, servicio: 'normal' })}
              >
                <Text style={[styles.serviceBtnText, { color: theme.textSecondary }, editPaymentData.servicio === 'normal' && { color: theme.accent }]}>Normal</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.serviceBtn, { backgroundColor: theme.inputBg, borderColor: theme.inputBorder }, editPaymentData.servicio === 'premium' && { borderColor: theme.accent, backgroundColor: theme.activeLink }]}
                onPress={() => setEditPaymentData({ ...editPaymentData, servicio: 'premium' })}
              >
                <Text style={[styles.serviceBtnText, { color: theme.textSecondary }, editPaymentData.servicio === 'premium' && { color: theme.accent }]}>Premium ⭐</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.modalButtonsGroup}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setPaymentModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: theme.accent }]}
                onPress={handleUpdatePayment}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color={isDarkMode ? "#000" : "#FFF"} />
                ) : (
                  <Text style={[styles.saveBtnText, isDarkMode && { color: '#000' }]}>Guardar Cambios</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      {/* MODAL ELIMINAR CLIENTE */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={deleteModalVisible}
        onRequestClose={() => setDeleteModalVisible(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: theme.modalBg }]}>
          <View style={[styles.modalView, { backgroundColor: theme.card, borderColor: theme.border, maxWidth: 420 }]}>
            <Text style={[styles.modalTitle, { color: '#EF4444', textAlign: 'center', marginBottom: 15 }]}>¿Eliminar Cliente?</Text>
            <Text style={{ textAlign: 'center', marginBottom: 25, color: theme.text, fontSize: 16, lineHeight: 24 }}>
              ¿Estás seguro de que deseas eliminar a <Text style={{ fontWeight: 'bold' }}>{selectedClient?.name} {selectedClient?.apellidos}</Text>? Esta acción no se puede deshacer y borrará todo su registro.
            </Text>

            <View style={styles.modalButtonsGroup}>
              <TouchableOpacity
                style={[styles.cancelBtn, { backgroundColor: theme.bg }]}
                onPress={() => setDeleteModalVisible(false)}
              >
                <Text style={[styles.cancelBtnText, { color: theme.textSecondary }]}>Cancelar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.saveBtn, { backgroundColor: '#EF4444' }]}
                onPress={handleDeleteClient}
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <ActivityIndicator color="#FFF" />
                ) : (
                  <Text style={styles.saveBtnText}>Sí, Eliminar</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal >

      <StatusBar style={isDarkMode ? "light" : "dark"} />
    </SafeAreaView>
  );
}

// NUEVOS ESTILOS MODERNOS (Fase 2: Diseño Horizontal Escritorio)
const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9', // Fondo gris claro para modo escritorio
  },
  container: {
    flex: 1,
    flexDirection: 'row', // DISEÑO HORIZONTAL
    backgroundColor: '#F1F5F9',
    overflow: 'hidden',
  },
  // --- SIDEBAR STYLES ---
  sidebar: {
    width: 320, // Ancho fijo para barra lateral en monitores
    backgroundColor: '#FFFFFF',
    borderRightWidth: 1,
    borderColor: '#E2E8F0',
    flexDirection: 'column',
    shadowColor: '#000',
    shadowOffset: { width: 4, height: 0 }, // Sombra hacia la derecha
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 8,
    zIndex: 10,
  },
  logoContainer: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 1,
    backgroundColor: 'transparent',
  },
  logoImage: {
    width: 200,
    height: 70,
  },
  searchHeader: {
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 42,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginRight: 10,
    overflow: 'hidden',
  },
  searchIcon: {
    fontSize: 16,
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#1E293B',
    height: '100%',
  },
  createButtonTop: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 8,
    justifyContent: 'center',
    shadowColor: '#3B82F6',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
  },
  createButtonTextTop: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  clientListContainer: {
    flex: 1, // Toma todo el alto disponible en el sidebar
    backgroundColor: '#FFFFFF',
  },
  flatListContent: {
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  emptyContainer: {
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyListTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#64748B',
    marginBottom: 5,
  },
  emptyListText: {
    fontSize: 14,
    textAlign: 'center',
    color: '#94A3B8',
  },
  // Item del cliente en lista vertical (sidebar)
  clientListItem: {
    flexDirection: 'row', // Foto izq, texto der
    alignItems: 'center',
    padding: 12,
    marginBottom: 10,
    borderRadius: 12,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    width: '100%',
  },
  clientListItemSelected: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
    borderWidth: 2,
  },
  clientAvatar: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  clientAvatarText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  clientInfo: {
    flex: 1,
    justifyContent: 'center',
  },
  clientListText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 2,
  },
  clientListTextSelected: {
    color: '#1E40AF',
  },
  clientSubtitle: {
    fontSize: 12,
    color: '#64748B',
  },

  // --- SIDE MENU (INICIO/CONFIG) ---
  sideMenu: {
    borderTopWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    backgroundColor: '#FAFAFA',
  },
  sideMenuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 14,
    borderRadius: 10,
    marginBottom: 8,
  },
  sideMenuItemActive: {
    backgroundColor: '#EFF6FF',
  },
  sideMenuIcon: {
    fontSize: 22,
    marginRight: 15,
    opacity: 0.6,
  },
  sideMenuIconActive: {
    opacity: 1,
  },
  sideMenuText: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '600',
  },
  sideMenuTextActive: {
    color: '#3B82F6',
    fontWeight: 'bold',
  },

  // --- MAIN CONTENT AREA STYLES ---
  mainContentArea: {
    flex: 1, // Toma todo el espacio restante a la derecha
    backgroundColor: '#F1F5F9',
    padding: 25, // Separación de los bordes
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  topHeader: {
    paddingHorizontal: 35,
    paddingVertical: 25,
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  exportBtn: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  exportBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  topHeaderText: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
  },
  scrollArea: {
    padding: 35, // Amplio espacio en escritorio
  },
  cardsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  cardContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.04,
    shadowRadius: 10,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  cardHeader: {
    backgroundColor: '#F8FAFC',
    borderBottomWidth: 1,
    borderColor: '#E2E8F0',
    padding: 20,
  },
  cardHeaderText: {
    fontSize: 15,
    fontWeight: '800',
    color: '#64748B',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  // ESTILOS DE PAGOS Y CUOTA REFINADOS (Agrandada)
  paymentCardSmall: {
    width: '75%', // Más ancha
    maxWidth: 600,
    alignSelf: 'center',
    marginBottom: 25,
    minHeight: 160, // Menos "pequeña"
    borderWidth: 2.5, // Borde más marcado
    borderColor: '#000000',
    backgroundColor: '#F1F5F9', // Gris claro de fondo
  },
  cardHeaderSmall: {
    backgroundColor: '#F1F5F9',
    borderBottomWidth: 2.5,
    borderColor: '#000000',
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  cardHeaderTextSmall: {
    fontSize: 16,
    fontWeight: '950',
    color: '#000000',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  cardBodySmall: {
    padding: 20,
    paddingBottom: 50,
    justifyContent: 'center',
  },
  paymentInfoContainer: {
    width: '100%',
  },
  paymentRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 12,
  },
  paymentLabelBold: {
    fontSize: 15,
    fontWeight: '900',
    color: '#000000',
    marginRight: 15,
  },
  paymentValueBlack: {
    fontSize: 18,
    fontWeight: '950',
    color: '#000000',
  },
  quotaBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
    borderWidth: 2.5,
    borderColor: '#000000',
    backgroundColor: '#FFFFFF',
  },
  quotaBadgeTextBold: {
    fontSize: 15,
    fontWeight: '950',
    color: '#000000',
  },
  modifyPaymentBtnSmall: {
    position: 'absolute',
    bottom: 12,
    right: 15,
    backgroundColor: '#000000',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  modifyPaymentBtnTextSmall: {
    fontSize: 13,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  cardBody: {
    padding: 30,
    minHeight: 180,
  },
  cardBodyText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#334155',
    lineHeight: 30,
  },
  // BOTONES DE PLANTILLA (INFERIOR DASHBOARD)
  templateActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 20,
    marginTop: 10,
    marginBottom: 20,
  },
  deleteClientBtn: {
    backgroundColor: '#EF4444',
    paddingVertical: 16,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    width: '82%',
    maxWidth: 660,
    marginTop: 10,
    marginBottom: 45,
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 10,
    elevation: 4,
  },
  deleteClientBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  templateActionBtn: {
    width: '40%',
    maxWidth: 320,
    backgroundColor: '#334155', // Gris pizarra oscuro
    borderRadius: 20,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
  templateIconWrapper: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  templateIconEmoji: {
    fontSize: 22,
  },
  templateActionText: {
    fontSize: 16,
    fontWeight: '900',
    color: '#FFFFFF',
    flexShrink: 1,
  },

  // SELECCIÓN DE PLANTILLA (NUEVO DISEÑO)
  selectionButtonGroup: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
    marginTop: 20,
    paddingHorizontal: 10,
  },
  selectionBtn: {
    width: 250,
    height: 310,
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 30,
    borderWidth: 2,
    borderColor: '#000000', // Sutil borde negro
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.18,
    shadowRadius: 16,
    elevation: 8,
    padding: 25,
  },
  selectionIconBox: {
    width: 90,
    height: 90,
    backgroundColor: 'rgba(255,255,255,0.25)',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  selectionBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '950',
    textAlign: 'center',
    lineHeight: 28,
  },
  modifyPaymentBtn: {
    position: 'absolute',
    bottom: 20,
    right: 24,
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  modifyPaymentBtnText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#3B82F6',
  },

  // ESTILOS RUTINA DE ENTRENAMIENTO
  trainingCard: {
    borderColor: '#1E3A8A', // Azul marino
    borderWidth: 2.5,
    backgroundColor: '#E0F2FE', // Azul claro "no opaco" (vibrante pero suave)
  },
  trainingCardHeader: {
    backgroundColor: '#1E3A8A', // Fondo azul marino
    borderBottomWidth: 2.5,
    borderColor: '#000000',
  },
  trainingCardHeaderText: {
    color: '#FFFFFF', // Texto blanco en cabecera para contraste
    fontWeight: '950',
    fontSize: 16,
    letterSpacing: 2,
  },
  modifyTrainingBtn: {
    position: 'absolute',
    bottom: 20,
    right: 24,
    backgroundColor: '#1E3A8A', // Azul marino
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  modifyTrainingBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // ESTILOS DIETA
  dietCard: {
    borderColor: '#059669', // Verde esmeralda
    borderWidth: 2.5,
    backgroundColor: '#ECFDF5', // Verde muy claro y suave
  },
  dietCardHeader: {
    backgroundColor: '#059669',
    borderBottomWidth: 2.5,
    borderColor: '#000000',
  },
  dietCardHeaderText: {
    color: '#FFFFFF',
    fontWeight: '950',
    fontSize: 16,
    letterSpacing: 2,
  },
  modifyDietBtn: {
    position: 'absolute',
    bottom: 20,
    right: 24,
    backgroundColor: '#059669',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#FFFFFF',
  },
  modifyDietBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // DIETA DISPLAY (DASHBOARD)
  dietDisplayList: {
    width: '100%',
  },
  dietDisplayItem: {
    marginBottom: 20,
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#D1FAE5',
  },
  dietTimeBadge: {
    backgroundColor: '#059669',
    alignSelf: 'flex-start',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    marginBottom: 6,
  },
  dietTimeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '900',
    textTransform: 'uppercase',
  },
  dietMealTitle: {
    fontSize: 18,
    fontWeight: '950',
    color: '#064E3B',
    marginBottom: 8,
  },
  dietIngredientsList: {
    borderTopWidth: 1,
    borderTopColor: '#ECFDF5',
    paddingTop: 8,
  },
  dietIngredientText: {
    fontSize: 14,
    color: '#334155',
    marginBottom: 4,
    fontWeight: '600',
  },

  // DIETA EDITOR
  dietTimeSelector: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  timeOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#D1FAE5',
    backgroundColor: '#F0FDF4',
  },
  timeOptionActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
  },
  timeOptionText: {
    fontSize: 13,
    fontWeight: '700',
    color: '#065F46',
  },
  timeOptionTextActive: {
    color: '#FFFFFF',
  },
  ingredientRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  addIngredientBtn: {
    padding: 10,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#059669',
    borderRadius: 8,
    borderStyle: 'dashed',
    marginTop: 10,
  },
  addIngredientBtnText: {
    color: '#059669',
    fontWeight: 'bold',
  },
  dietTimeBadgeMini: {
    backgroundColor: '#059669',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  dietTimeTextMini: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  // --- CONFIGURATION VIEW STYLES (DERECHA) ---
  configContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.05,
    shadowRadius: 20,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    overflow: 'hidden',
  },
  configHeader: {
    paddingHorizontal: 35,
    paddingVertical: 25,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderColor: '#F1F5F9',
  },
  configTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
  },
  configBody: {
    flex: 1,
    padding: 40,
    alignItems: 'flex-start',
  },
  profileCard: {
    width: '100%',
    maxWidth: 600,
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 40,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 40,
  },
  profileAvatarLarge: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#E0E7FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  profileAvatarTextLarge: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#4F46E5',
  },
  profileName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 8,
  },
  profileEmail: {
    fontSize: 16,
    color: '#64748B',
  },
  configOptions: {
    width: '100%',
    maxWidth: 600,
  },
  logoutBtnLarge: {
    backgroundColor: '#EF4444',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    shadowColor: '#EF4444',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },
  logoutBtnTextLarge: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  // --- TEMPLATE STYLES ---
  templateItemCard: {
    width: '30%',
    minWidth: 150,
    backgroundColor: '#F8FAFC',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 15,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  templateItemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  templateItemName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
    flex: 1,
    marginRight: 5,
  },
  templateItemInfo: {
    fontSize: 12,
    color: '#64748B',
    marginBottom: 10,
  },
  applyTemplateBtn: {
    backgroundColor: '#1E3A8A',
    paddingVertical: 6,
    borderRadius: 6,
    alignItems: 'center',
  },
  applyTemplateBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  // --- MODAL STYLES ---
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.6)', // Oscuro moderno
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalView: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 40,
    width: '90%',
    maxWidth: 600,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.15,
    shadowRadius: 40,
    elevation: 20,
  },
  modalTitle: {
    fontSize: 28,
    fontWeight: '900',
    marginBottom: 30,
    color: '#0F172A',
    textAlign: 'center',
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: '700',
    color: '#475569',
    marginBottom: 8,
    marginTop: 15,
  },
  modalInput: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 15,
    fontSize: 16,
    backgroundColor: '#F8FAFC',
    color: '#1E293B',
  },
  serviceSelectorRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 25,
    gap: 15,
  },
  serviceBtn: {
    flex: 1,
    paddingVertical: 16,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  serviceBtnActive: {
    backgroundColor: '#EFF6FF',
    borderColor: '#3B82F6',
    borderWidth: 2,
  },
  serviceBtnText: {
    fontSize: 16,
    color: '#64748B',
    fontWeight: '700',
  },
  serviceBtnTextActive: {
    color: '#1D4ED8',
    fontWeight: 'bold',
  },
  modalButtonsGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 30,
    gap: 20,
  },
  cancelBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelBtnText: {
    color: '#475569',
    fontSize: 18,
    fontWeight: '700',
  },
  saveBtn: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    backgroundColor: '#10B981',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#10B981',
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

  // --- AUTH STYLES (Login / Registro) ---
  authSafeArea: {
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  authContainer: {
    width: '100%',
    maxWidth: 480, // Adecuado para escritorio
    alignItems: 'stretch',
  },
  authTitle: {
    fontSize: 40,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 40,
    textAlign: 'center',
    letterSpacing: -1,
  },
  authCard: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 40,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 20 },
    shadowOpacity: 0.08,
    shadowRadius: 40,
    elevation: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  authToggleBtn: {
    marginTop: 30,
    paddingVertical: 15,
    alignItems: 'center',
  },
  authToggleText: {
    color: '#64748B',
    fontSize: 16,
    fontWeight: '700',
  },
  modalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
  },
  trainingForm: {
    width: '100%',
  },

  // --- ENTRENAMIENTO MANAGER STYLES (Inspirado en imagen) ---
  managerHeader: {
    backgroundColor: '#0F172A', // Azul muy oscuro/marino
    paddingVertical: 18,
    alignItems: 'center',
  },
  managerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  managerBody: {
    backgroundColor: '#F1F5F9', // Gris claro de fondo
    height: 450,
  },
  managerScroll: {
    flex: 1,
  },
  managerItemCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#94A3B8',
    marginBottom: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  managerItemHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  managerItemTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 10,
  },
  managerItemValueBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#1E293B',
    borderRadius: 10,
    padding: 12,
  },
  managerItemValueText: {
    fontSize: 16,
    color: '#475569',
    fontWeight: '700',
  },
  managerItemDetails: {
    padding: 20,
    backgroundColor: '#F1F5F9', // Sección gris clara interna
  },
  managerItemDetailsTitle: {
    fontSize: 14,
    fontWeight: '900',
    color: '#1E293B',
    marginBottom: 10,
  },
  managerItemDetailsBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#1E293B',
    borderRadius: 12,
    padding: 15,
  },
  managerItemDescription: {
    fontSize: 15,
    color: '#64748B',
    fontWeight: '600',
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
    paddingBottom: 10,
  },
  managerBadgeRow: {
    flexDirection: 'row',
    gap: 10,
  },
  managerBadge: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  managerBadgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  addNewItemBtn: {
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#1E293B',
    padding: 25,
    alignItems: 'center',
    justifyContent: 'center',
    borderStyle: 'dashed',
  },
  addNewItemCircle: {
    width: 60,
    height: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  addNewItemPlus: {
    fontSize: 80,
    color: '#0F172A',
    fontWeight: '100',
    lineHeight: 80,
  },
  addNewItemText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: '900',
    color: '#1E293B',
  },

  // RUTINA DISPLAY (DASHBOARD)
  routineDisplayList: {
    width: '100%',
  },
  routineDisplayItem: {
    marginBottom: 12,
    borderLeftWidth: 3,
    borderLeftColor: '#1E3A8A',
    paddingLeft: 12,
  },
  routineDisplayTextMain: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000000',
  },
  routineDisplayTextSub: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '700',
    marginTop: 2,
  },

  // PREMIUM DASHBOARD STYLES
  homePremiumContainer: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  dashboardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 40,
  },
  dashboardGreeting: {
    fontSize: 16,
    fontWeight: '800',
    color: '#3B82F6',
    letterSpacing: 1,
    textTransform: 'uppercase',
    marginBottom: 5,
  },
  dashboardTitle: {
    fontSize: 32,
    fontWeight: '900',
    color: '#0F172A',
  },
  dashboardAvatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#E2E8F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  dashboardAvatarText: {
    fontSize: 24,
    fontWeight: '900',
    color: '#3B82F6',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 20,
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 25,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    alignItems: 'center',
  },
  statIcon: {
    fontSize: 24,
    marginBottom: 10,
  },
  statValue: {
    fontSize: 28,
    fontWeight: '900',
    color: '#0F172A',
  },
  statLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginTop: 4,
  },
  dashboardMainCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 40,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
  },
  mainCardTitle: {
    fontSize: 24,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 15,
  },
  mainCardDesc: {
    fontSize: 16,
    color: '#475569',
    lineHeight: 26,
    fontWeight: '500',
    marginBottom: 30,
  },
  mainCardBtn: {
    backgroundColor: '#0F172A',
    paddingVertical: 18,
    paddingHorizontal: 30,
    borderRadius: 14,
    alignSelf: 'flex-start',
  },
  mainCardBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  // SIDEBAR INDICATORS
  serviceDot: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 14,
    height: 14,
    borderRadius: 7,
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },

  // NEW PREMIUM CONFIG STYLES
  configScroll: {
    flex: 1,
    padding: 25,
  },
  configSection: {
    backgroundColor: '#F8FAFC',
    borderRadius: 20,
    padding: 24,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '800',
    color: '#64748B',
    letterSpacing: 1.5,
    marginBottom: 20,
  },
  profileCardNew: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  profileInfoNew: {
    flex: 1,
    marginLeft: 20,
  },
  profileNameNew: {
    fontSize: 22,
    fontWeight: '900',
    color: '#0F172A',
    marginBottom: 4,
  },
  profileEmailNew: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 10,
  },
  sessionBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: 'flex-start',
  },
  sessionBadgeText: {
    color: '#15803D',
    fontSize: 11,
    fontWeight: '800',
  },
  settingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  settingIconBox: {
    width: 40,
    height: 40,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '700',
    color: '#334155',
  },
  customToggle: {
    width: 52,
    height: 28,
    borderRadius: 14,
    padding: 4,
  },
  customToggleActive: {
    backgroundColor: '#10B981',
  },
  customToggleInactive: {
    backgroundColor: '#CBD5E1',
  },
  customToggleCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
  },
  customToggleCircleActive: {
    alignSelf: 'flex-end',
  },
  customToggleCircleInactive: {
    alignSelf: 'flex-start',
  },
  logoutBtnModern: {
    backgroundColor: '#FFF1F2',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FECDD3',
  },
  logoutBtnModernText: {
    color: '#E11D48',
    fontSize: 16,
    fontWeight: '800',
  },
  versionText: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 10,
    marginBottom: 40,
    fontWeight: '600',
  },
  pendingBadge: {
    backgroundColor: '#EF4444',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 8,
    paddingHorizontal: 4
  },
  pendingBadgeText: {
    color: '#FFF',
    fontSize: 9,
    fontWeight: 'bold'
  },

  // --- MOBILE RESPONSIVE STYLES ---
  mobileTopBar: {
    height: 56,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
  },
  mobileTopBarTitle: {
    fontSize: 18,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  mobileBackBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  mobileBackBtnText: {
    fontSize: 15,
    fontWeight: '700',
  },
  bottomTabBar: {
    flexDirection: 'row',
    borderTopWidth: 1,
    height: 62,
    paddingBottom: 6,
    paddingTop: 6,
    justifyContent: 'space-around',
    alignItems: 'center',
    elevation: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
  },
  bottomTabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 2,
  },
  bottomTabIcon: {
    fontSize: 20,
    marginBottom: 2,
  },
  bottomTabLabel: {
    fontSize: 11,
    fontWeight: '700',
  },
});
