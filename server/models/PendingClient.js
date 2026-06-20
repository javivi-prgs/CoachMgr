const mongoose = require('mongoose');

const pendingClientSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    apellidos: {
        type: String,
        required: true,
    },
    edad: {
        type: Number,
        required: true,
    },
    genero: {
        type: String,
        default: '',
    },
    peso: {
        type: Number,
        default: 0,
    },
    altura: {
        type: Number,
        default: 0,
    },
    servicio: {
        type: String,
        enum: ['normal', 'premium'],
        required: true,
        default: 'normal'
    },
    molestiaMuscular: {
        type: String,
        default: '',
    },
    lesion: {
        type: String,
        default: '',
    },
    alergiaComida: {
        type: String,
        default: '',
    },
    otros: {
        type: String,
        default: '',
    },
    ownerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
    }
}, { timestamps: true });

module.exports = mongoose.model('PendingClient', pendingClientSchema);
