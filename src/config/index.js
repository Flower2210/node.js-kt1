const dotenv = require('dotenv');
dotenv.config();

const config = {};
config.INPUT_FILE = process.env.INPUT_FILE;
config.OUTPUT_FILE = process.env.OUTPUT_FILE;
config.MIN_AGE = parseInt(process.env.MIN_AGE, 10);
config.CITY_FILTER = process.env.CITY_FILTER;

module.exports = config;
