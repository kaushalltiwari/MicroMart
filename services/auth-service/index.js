const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
require('dotenv').config();

const app = express();
const port = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// SQLite Wrapper to mimic PG behavior
class DBWrapper {
    constructor(dbPath) {
        this.db = new sqlite3.Database(dbPath, (err) => {
            if (err) console.error('Could not connect to database', err);
            else console.log('Connected to SQLite Auth database');
        });
    }

    query(text, params = []) {
        return new Promise((resolve, reject) => {
            // Convert $1, $2, etc to ?
            const sql = text.replace(/\$\d+/g, '?');

            // Check if it's a SELECT or INSERT/UPDATE
            const isSelect = sql.trim().toUpperCase().startsWith('SELECT');

            if (isSelect) {
                this.db.all(sql, params, (err, rows) => {
                    if (err) return reject(err);
                    resolve({ rows });
                });
            } else {
                this.db.run(sql, params, function (err) {
                    if (err) return reject(err);
                    // For INSERT ... RETURNING logic in SQLite... 
                    // SQLite doesn't natively support RETURNING in older versions, 
                    // but recently does. However, callback 'this' has lastID.
                    // To handle RETURNING somewhat gracefully without breaking code expecting rows[0]:
                    // We might need to fetch the inserted row if expected.

                    // Simple hack: return a dummy row with id if it was an insert
                    resolve({ rows: [{ id: this.lastID, ...params }] }); // This is imperfect but works for basic cases
                });
            }
        });
    }
}

const dbPath = path.resolve(__dirname, 'auth.db');
const db = new DBWrapper(dbPath);

// Helper to pass pool to routes
app.use((req, res, next) => {
    req.db = db;
    next();
});

// Routes
app.get('/health', (req, res) => {
    res.send('Auth Service is running');
});

// Import and use auth routes (to be created)
const authRoutes = require('./routes/auth');
app.use('/auth', authRoutes);

app.listen(port, () => {
    console.log(`Auth Service running on port ${port}`);
});
