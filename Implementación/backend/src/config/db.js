import mongoose from 'mongoose';

let dbConectada = false;

export const conectarDB = async () => {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('⚠️ MONGODB_URI no definida. Usando almacenamiento en memoria temporal.');
    return false;
  }

  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 3000 });
    dbConectada = true;
    console.log('✅ Conectado a MongoDB correctamente');
    return true;
  } catch (error) {
    console.warn('⚠️ No se pudo conectar a MongoDB (usando respaldo en memoria):', error.message);
    dbConectada = false;
    return false;
  }
};

export const isDbConnected = () => dbConectada;