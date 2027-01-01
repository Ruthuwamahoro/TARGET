import dotenv from 'dotenv';
dotenv.config();

interface ENV {
    port: number;
    nodeEnv: string;
    mongodbUri: string;

}

const configENV: ENV = {
    port: Number(process.env.PORT) || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
    mongodbUri: process.env.MONGODB_URI || '',
}
export default configENV;