const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3002;

app.use(cors());
app.use(express.json());

class DBWrapper {
    constructor(dbPath) {
        this.db = new sqlite3.Database(dbPath, (err) => {
            if (err) console.error('Could not connect to database', err);
            else console.log('Connected to SQLite Product database');
        });
    }

    query(text, params = []) {
        return new Promise((resolve, reject) => {
            const sql = text.replace(/\$\d+/g, '?');
            const isSelect = sql.trim().toUpperCase().startsWith('SELECT');

            if (isSelect) {
                this.db.all(sql, params, (err, rows) => {
                    if (err) return reject(err);
                    resolve({ rows });
                });
            } else {
                this.db.run(sql, params, function (err) {
                    if (err) return reject(err);
                    resolve({ rows: [{ id: this.lastID }] });
                });
            }
        });
    }
}

const dbPath = path.resolve(__dirname, 'products.db');
const db = new DBWrapper(dbPath);

app.use((req, res, next) => {
    req.db = db;
    next();
});

app.get('/health', (req, res) => res.send('Product Service Running'));

// Routes
const productRoutes = require('./routes/products');
app.use('/products', productRoutes);

app.listen(port, () => console.log(`Product Service on port ${port}`));
