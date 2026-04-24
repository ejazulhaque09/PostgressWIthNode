import { Sequelize } from "sequelize";
import { configDotenv } from "dotenv";
configDotenv();

const dbName = process.env.DB_NAME
const user = process.env.DB_USER
const pass = process.env.DB_PASS


if (!dbName || !user || !pass) {
  throw new Error("Missing database environment variables");
}

const sequelize = new Sequelize(dbName, user, pass, {
    host: 'localhost',
    dialect: 'postgres',
});

const connection = async () => {
    try {
        await sequelize.authenticate();
        console.log('Connection has been established successfully.');
    } catch (error) {
        console.error('Unable to connect to the database:', error);
    }
}

export {connection}