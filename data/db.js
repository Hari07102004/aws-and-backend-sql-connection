const mysql = require('mysql2');
require('dotenv').config();

// Create connection without database to create it if needed
const tempConnection = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
});

tempConnection.connect((err) => {
    if (err) {
        console.error('❌ Error connecting to MySQL server:', err.message);
        return;
    }
    console.log('✅ Connected to MySQL server');

    // Create database if it doesn't exist
    tempConnection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME}\``, (err) => {
        if (err) {
            console.error('❌ Error creating database:', err.message);
            tempConnection.end();
            return;
        }
        console.log(`✅ Database '${process.env.DB_NAME}' ensured`);

        // Now connect to the database
        const connection = mysql.createConnection({
            host: process.env.DB_HOST,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD,
            database: process.env.DB_NAME,
        });

        connection.connect((err) => {
            if (err) {
                console.error('❌ Error connecting to database:', err.message);
                tempConnection.end();
                return;
            }
            console.log('✅ Connected to database successfully');

            // Create students table if it doesn't exist
            const createTableQuery = `
                CREATE TABLE IF NOT EXISTS students (
                    id INT PRIMARY KEY,
                    name VARCHAR(255) NOT NULL,
                    depart VARCHAR(255) NOT NULL
                )
            `;
            connection.query(createTableQuery, (err) => {
                if (err) {
                    console.error('❌ Error creating table:', err.message);
                } else {
                    console.log('✅ Students table ensured');
                }
                tempConnection.end();
            });
        });

        module.exports = connection;
    });
});
