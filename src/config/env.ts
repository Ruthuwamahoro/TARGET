import dotenv from 'dotenv';
dotenv.config();

interface ENV {
    port: number;
    nodeEnv: string;

}

const configENV: ENV = {
    port: Number(process.env.PORT) || 5000,
    nodeEnv: process.env.NODE_ENV || 'development',
}
export default configENV;