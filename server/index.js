require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3000;

// Import Models & Packages
const path = require('path');
const ClientModel = require('./models/Client');
const UserModel = require('./models/User');
const PendingClientModel = require('./models/PendingClient');
const localDb = require('./localDb');
const bcrypt = require('bcryptjs');

let useLocalDb = false;

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('✅ Connected to MongoDB');
        useLocalDb = false;
    }).catch((err) => {
        console.error('❌ MongoDB Connection Error:', err.message || err);
        console.log('⚠️ Falling back to local JSON database (server/db.json)');
        useLocalDb = true;
    });

function getUserDb() {
    return useLocalDb ? localDb.User : UserModel;
}

function getClientDb() {
    return useLocalDb ? localDb.Client : ClientModel;
}

function getPendingClientDb() {
    return useLocalDb ? localDb.PendingClient : PendingClientModel;
}

// Servir archivos estáticos del formulario de forma pública
app.use('/public', express.static(path.join(__dirname, 'public')));

// ------------------------------------------------------------------
// AUTHENTICATION ROUTES
// ------------------------------------------------------------------

// ── Helpers de validación ────────────────────────────────────
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Register User
app.post('/api/register', async (req, res) => {
    try {
        const { name, email, password } = req.body;

        // ── Validación de presencia de campos ──────────────────
        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        // ── Validación del nombre ──────────────────────────────
        const trimmedName = name.trim();
        if (trimmedName.length < 2) {
            return res.status(400).json({ error: 'El nombre debe tener al menos 2 caracteres' });
        }

        // ── Validación de formato de email ─────────────────────
        const trimmedEmail = email.trim().toLowerCase();
        if (!EMAIL_REGEX.test(trimmedEmail)) {
            return res.status(400).json({ error: 'El formato del email no es válido' });
        }

        // ── Validación de contraseña ───────────────────────────
        if (password.length < 6) {
            return res.status(400).json({ error: 'La contraseña debe tener al menos 6 caracteres' });
        }

        const UserDb = getUserDb();

        // ── Verificar si el usuario ya existe ──────────────────
        const existingUser = await UserDb.findOne({ email: trimmedEmail });
        if (existingUser) {
            return res.status(400).json({ error: 'El email ya está registrado' });
        }

        // ── Encriptar contraseña ───────────────────────────────
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        let savedUser;
        if (useLocalDb) {
            savedUser = await UserDb.create({
                name: trimmedName,
                email: trimmedEmail,
                password: hashedPassword
            });
        } else {
            const newUser = new UserModel({
                name: trimmedName,
                email: trimmedEmail,
                password: hashedPassword
            });
            savedUser = await newUser.save();
        }

        res.status(201).json({
            message: 'Usuario registrado con éxito',
            userId: savedUser._id,
            name: savedUser.name
        });
    } catch (error) {
        console.error('Error registrando usuario:', error);
        res.status(500).json({ error: 'Fallo al registrar usuario' });
    }
});

// Login User
app.post('/api/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ error: 'Todos los campos son obligatorios' });
        }

        const UserDb = getUserDb();

        // Buscar usuario
        const user = await UserDb.findOne({ email });
        if (!user) {
            return res.status(400).json({ error: 'Credenciales inválidas' });
        }

        // Comprobar contraseña
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Credenciales inválidas' });
        }

        res.json({
            message: 'Inicio de sesión exitoso',
            userId: user._id,
            name: user.name
        });
    } catch (error) {
        console.error('Error en inicio de sesión:', error);
        res.status(500).json({ error: 'Fallo al iniciar sesión' });
    }
});

// ------------------------------------------------------------------
// CLIENT ROUTES
// ------------------------------------------------------------------

// API Route to Get All Clients for a Specific User
app.get('/api/clients', async (req, res) => {
    try {
        const { ownerId } = req.query;

        if (!ownerId) {
            return res.status(400).json({ error: 'ownerId es requerido para ver los clientes' });
        }

        const ClientDb = getClientDb();
        let clients;
        if (useLocalDb) {
            clients = await ClientDb.find({ ownerId });
        } else {
            clients = await ClientModel.find({ ownerId }).sort({ createdAt: -1 });
        }
        res.json(clients);
    } catch (error) {
        console.error('Error fetching clients:', error);
        res.status(500).json({ error: 'Failed to fetch clients' });
    }
});

// API Route to Create a New Client
app.post('/api/clients', async (req, res) => {
    try {
        const {
            name, apellidos, edad, servicio, ownerId,
            genero, peso, altura, molestiaMuscular, lesion, alergiaComida, otros
        } = req.body;

        // Validation basic
        if (!name || !apellidos || !edad || !servicio || !ownerId) {
            return res.status(400).json({ error: 'Missing required fields or ownerId' });
        }

        const ClientDb = getClientDb();
        let savedClient;

        if (useLocalDb) {
            savedClient = await ClientDb.create({
                name,
                apellidos,
                edad: Number(edad),
                servicio,
                zona1Texto: `[]`,
                zona2Texto: `[]`,
                cosasInfTexto: 'Nuevo registro',
                genero: genero || '',
                peso: Number(peso) || 0,
                altura: Number(altura) || 0,
                molestiaMuscular: molestiaMuscular || '',
                lesion: lesion || '',
                alergiaComida: alergiaComida || '',
                otros: otros || '',
                ownerId
            });
        } else {
            const newClient = new ClientModel({
                name,
                apellidos,
                edad: Number(edad),
                servicio,
                zona1Texto: `[]`,
                zona2Texto: `[]`,
                cosasInfTexto: 'Nuevo registro',
                genero: genero || '',
                peso: Number(peso) || 0,
                altura: Number(altura) || 0,
                molestiaMuscular: molestiaMuscular || '',
                lesion: lesion || '',
                alergiaComida: alergiaComida || '',
                otros: otros || '',
                ownerId
            });
            savedClient = await newClient.save();
        }

        res.status(201).json(savedClient);
    } catch (error) {
        console.error('Error creating client:', error);
        res.status(500).json({ error: 'Failed to create client' });
    }
});

// ------------------------------------------------------------------
// PENDING CLIENT (FORM SUBMISSIONS) ROUTES
// ------------------------------------------------------------------

// API Route to submit client form (Public, no auth needed but requires coach/ownerId)
app.post('/api/pending-clients', async (req, res) => {
    try {
        const {
            name, apellidos, edad, genero, peso, altura,
            servicio, molestiaMuscular, lesion, alergiaComida, otros, ownerId
        } = req.body;

        if (!name || !apellidos || !edad || !servicio || !ownerId) {
            return res.status(400).json({ error: 'Nombre, apellidos, edad, servicio y ownerId son obligatorios.' });
        }

        const PendingDb = getPendingClientDb();
        let savedPending;

        if (useLocalDb) {
            savedPending = await PendingDb.create({
                name,
                apellidos,
                edad: Number(edad),
                genero: genero || '',
                peso: Number(peso) || 0,
                altura: Number(altura) || 0,
                servicio,
                molestiaMuscular: molestiaMuscular || '',
                lesion: lesion || '',
                alergiaComida: alergiaComida || '',
                otros: otros || '',
                ownerId
            });
        } else {
            const newPending = new PendingClientModel({
                name,
                apellidos,
                edad: Number(edad),
                genero: genero || '',
                peso: Number(peso) || 0,
                altura: Number(altura) || 0,
                servicio,
                molestiaMuscular: molestiaMuscular || '',
                lesion: lesion || '',
                alergiaComida: alergiaComida || '',
                otros: otros || '',
                ownerId
            });
            savedPending = await newPending.save();
        }

        res.status(201).json(savedPending);
    } catch (error) {
        console.error('Error creating pending client:', error);
        res.status(500).json({ error: 'Fallo al enviar la solicitud.' });
    }
});

// API Route to get all pending client submissions for a specific Coach
app.get('/api/pending-clients', async (req, res) => {
    try {
        const { ownerId } = req.query;
        if (!ownerId) {
            return res.status(400).json({ error: 'ownerId es requerido' });
        }

        const PendingDb = getPendingClientDb();
        let pendingList;

        if (useLocalDb) {
            pendingList = await PendingDb.find({ ownerId });
        } else {
            pendingList = await PendingClientModel.find({ ownerId }).sort({ createdAt: -1 });
        }

        res.json(pendingList);
    } catch (error) {
        console.error('Error fetching pending clients:', error);
        res.status(500).json({ error: 'Fallo al obtener solicitudes pendientes.' });
    }
});

// API Route to delete a pending client submission (imported or rejected)
app.delete('/api/pending-clients/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const PendingDb = getPendingClientDb();
        let deletedPending;

        if (useLocalDb) {
            deletedPending = await PendingDb.findByIdAndDelete(id);
        } else {
            deletedPending = await PendingClientModel.findByIdAndDelete(id);
        }

        if (!deletedPending) {
            return res.status(404).json({ error: 'Solicitud no encontrada.' });
        }

        res.json({ message: 'Solicitud eliminada correctamente.', id });
    } catch (error) {
        console.error('Error deleting pending client:', error);
        res.status(500).json({ error: 'Fallo al eliminar solicitud.' });
    }
});


// API Route to Update a Client
app.put('/api/clients/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;

        const ClientDb = getClientDb();
        let updatedClient;

        if (useLocalDb) {
            updatedClient = await ClientDb.findByIdAndUpdate(id, updateData);
        } else {
            updatedClient = await ClientModel.findByIdAndUpdate(id, updateData, { new: true });
        }

        if (!updatedClient) {
            return res.status(404).json({ error: 'Client not found' });
        }

        res.json(updatedClient);
    } catch (error) {
        console.error('Error updating client:', error);
        res.status(500).json({ error: 'Failed to update client' });
    }
});

// API Route to Delete a Client
app.delete('/api/clients/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const ClientDb = getClientDb();
        let deletedClient;

        if (useLocalDb) {
            deletedClient = await ClientDb.findByIdAndDelete(id);
        } else {
            deletedClient = await ClientModel.findByIdAndDelete(id);
        }

        if (!deletedClient) {
            return res.status(404).json({ error: 'Client not found' });
        }

        res.json({ message: 'Client deleted successfully', id });
    } catch (error) {
        console.error('Error deleting client:', error);
        res.status(500).json({ error: 'Failed to delete client' });
    }
});

// Start the server
app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 Access from your Expo App using: http://localhost:${PORT}/api/clients`);
});
