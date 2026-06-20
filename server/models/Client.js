const mongoose = require('mongoose');

const clientSchema = new mongoose.Schema({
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
    servicio: {
        type: String,
        enum: ['normal', 'premium'],
        required: true,
        default: 'normal'
    },
    zona1Texto: {
        type: String,
        default: 'Información de la zona 1',
    },
    zona2Texto: {
        type: String,
        default: 'Información de la zona 2',
    },
    cosasInfTexto: {
        type: String,
        default: 'Información adicional',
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
});

module.exports = mongoose.model('Client', clientSchema);
