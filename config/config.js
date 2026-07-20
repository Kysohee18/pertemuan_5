require("doteev").config();

const development = {
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_DATABASE,
    host: process.env.DB_HOST,
    dialectL: process.env.DB_DIALECT
}

module.export = {development}