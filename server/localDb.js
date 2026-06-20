const fs = require('fs');
const path = require('path');

const DB_PATH = process.env.ELECTRON_USER_DATA_PATH
    ? path.join(process.env.ELECTRON_USER_DATA_PATH, 'db.json')
    : path.join(__dirname, 'db.json');

function readDb() {
    try {
        if (!fs.existsSync(DB_PATH)) {
            const initialData = { users: [], clients: [], pendingClients: [] };
            fs.writeFileSync(DB_PATH, JSON.stringify(initialData, null, 2), 'utf8');
            return initialData;
        }
        const data = fs.readFileSync(DB_PATH, 'utf8');
        const parsed = JSON.parse(data);
        if (!parsed.pendingClients) {
            parsed.pendingClients = [];
        }
        return parsed;
    } catch (error) {
        console.error('Error reading local JSON database:', error);
        return { users: [], clients: [] };
    }
}

function writeDb(data) {
    try {
        fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
    } catch (error) {
        console.error('Error writing local JSON database:', error);
    }
}

// User helper methods
const User = {
    async findOne({ email }) {
        const db = readDb();
        const normalizedEmail = email.toLowerCase().trim();
        const user = db.users.find(u => u.email.toLowerCase().trim() === normalizedEmail);
        return user || null;
    },
    async create(userData) {
        const db = readDb();
        const newUser = {
            _id: 'local_u_' + Math.random().toString(36).substr(2, 9),
            ...userData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        db.users.push(newUser);
        writeDb(db);
        return newUser;
    }
};

// Client helper methods
const Client = {
    async find(query) {
        const db = readDb();
        let filtered = db.clients;
        if (query && query.ownerId) {
            filtered = filtered.filter(c => c.ownerId === query.ownerId);
        }
        // Return sorted by createdAt desc
        return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async create(clientData) {
        const db = readDb();
        const newClient = {
            _id: 'local_c_' + Math.random().toString(36).substr(2, 9),
            zona1Texto: 'Información de la zona 1',
            zona2Texto: 'Información de la zona 2',
            cosasInfTexto: 'Información adicional',
            servicio: 'normal',
            genero: '',
            peso: 0,
            altura: 0,
            molestiaMuscular: '',
            lesion: '',
            alergiaComida: '',
            otros: '',
            ...clientData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        db.clients.push(newClient);
        writeDb(db);
        return newClient;
    },
    async findByIdAndUpdate(id, updateData, options) {
        const db = readDb();
        const clientIndex = db.clients.findIndex(c => c._id === id);
        if (clientIndex === -1) {
            return null;
        }
        db.clients[clientIndex] = {
            ...db.clients[clientIndex],
            ...updateData,
            updatedAt: new Date().toISOString()
        };
        writeDb(db);
        return db.clients[clientIndex];
    },
    async findByIdAndDelete(id) {
        const db = readDb();
        const clientIndex = db.clients.findIndex(c => c._id === id);
        if (clientIndex === -1) {
            return null;
        }
        const deleted = db.clients.splice(clientIndex, 1)[0];
        writeDb(db);
        return deleted;
    }
};

const PendingClient = {
    async find(query) {
        const db = readDb();
        let filtered = db.pendingClients || [];
        if (query && query.ownerId) {
            filtered = filtered.filter(c => c.ownerId === query.ownerId);
        }
        return filtered.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    async create(pendingClientData) {
        const db = readDb();
        if (!db.pendingClients) {
            db.pendingClients = [];
        }
        const newPending = {
            _id: 'local_p_' + Math.random().toString(36).substr(2, 9),
            genero: '',
            peso: 0,
            altura: 0,
            molestiaMuscular: '',
            lesion: '',
            alergiaComida: '',
            otros: '',
            ...pendingClientData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        db.pendingClients.push(newPending);
        writeDb(db);
        return newPending;
    },
    async findByIdAndDelete(id) {
        const db = readDb();
        if (!db.pendingClients) return null;
        const index = db.pendingClients.findIndex(c => c._id === id);
        if (index === -1) {
            return null;
        }
        const deleted = db.pendingClients.splice(index, 1)[0];
        writeDb(db);
        return deleted;
    }
};

module.exports = {
    User,
    Client,
    PendingClient
};
