const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'products.db');
const db = new sqlite3.Database(dbPath);

const seedData = [
    { name: 'Luxury Watch', description: 'A premium timepiece with swiss movement.', price: 2999.99, stock: 10 },
    { name: 'Designer Handbag', description: 'Authentic Italian leather bag.', price: 1549.50, stock: 5 },
    { name: 'Smartphone Pro Max', description: 'Latest flagship phone with 512GB storage.', price: 1299.00, stock: 20 },
    { name: 'Noise-Cancelling Headphones', description: 'Industry leading wireless sound.', price: 349.99, stock: 15 },
    { name: 'Ultra-Boost Runners', description: 'Maximum comfort for long distance runs.', price: 180.00, stock: 30 },
    { name: '4K OLED Monitor', description: '27-inch professional color grading display.', price: 699.99, stock: 8 },
    { name: 'Mechanical Keyboard', description: 'Gasket mount with linear switches.', price: 149.50, stock: 25 },
    { name: 'Ergonomic Office Chair', description: 'Lumbar support and mesh back.', price: 450.00, stock: 12 },
];

db.serialize(() => {
    db.run(`
        CREATE TABLE IF NOT EXISTS products (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            description TEXT,
            price REAL NOT NULL,
            stock INTEGER DEFAULT 0
        )
    `);

    db.get('SELECT COUNT(*) as count FROM products', (err, row) => {
        if (err) {
            console.error(err);
            return db.close();
        }
        if (row.count > 0) {
            console.log('Products already exist. Skipping seed.');
            db.close();
        } else {
            const stmt = db.prepare('INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)');
            seedData.forEach(p => {
                stmt.run(p.name, p.description, p.price, p.stock);
            });
            stmt.finalize(() => {
                console.log(`Seeded ${seedData.length} products.`);
                db.close();
            });
        }
    });
});
