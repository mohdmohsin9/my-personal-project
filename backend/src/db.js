const path = require("path");
const sqlite3 = require("sqlite3").verbose();
const { MongoClient, ObjectId } = require("mongodb");

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB_NAME || "portfolio";

let useMongo = !!MONGODB_URI;
let mongoClient;
let messagesCollection;
let mongoConnectPromise = null;

if (useMongo) {
  mongoClient = new MongoClient(MONGODB_URI);
  mongoConnectPromise = mongoClient
    .connect()
    .then(() => {
      const db = mongoClient.db(MONGODB_DB);
      messagesCollection = db.collection("messages");
      messagesCollection.createIndex({ created_at: -1 });
      console.log("Connected to MongoDB:", db.databaseName);
    })
    .catch((err) => {
      console.error("MongoDB connection failed:", err);
      useMongo = false; // fall back to sqlite
    });
}

// SQLite fallback (existing behavior)
const dbPath = path.join(__dirname, "..", "data.db");
const sqliteDb = new sqlite3.Database(dbPath, (err) => {
  if (err) console.error("SQLite open error:", err);
});

sqliteDb.serialize(() => {
  sqliteDb.run(
    `CREATE TABLE IF NOT EXISTS messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`
  );
});

function saveMessage({ name, email, message }) {
  if (useMongo) {
    // ensure connection ready
    return (mongoConnectPromise || Promise.resolve()).then(() => {
      const doc = { name, email, message, created_at: new Date() };
      return messagesCollection.insertOne(doc).then((res) => ({ id: res.insertedId }));
    });
  }

  return new Promise((resolve, reject) => {
    sqliteDb.run(
      "INSERT INTO messages (name, email, message) VALUES (?, ?, ?)",
      [name, email, message],
      function callback(err) {
        if (err) return reject(err);
        resolve({ id: this.lastID });
      }
    );
  });
}

function listMessages(limit = 50) {
  if (useMongo) {
    return (mongoConnectPromise || Promise.resolve()).then(() =>
      messagesCollection
        .find({}, { projection: { name: 1, email: 1, message: 1, created_at: 1 } })
        .sort({ created_at: -1 })
        .limit(limit)
        .toArray()
        .then((rows) =>
          // normalize Mongo _id to id for compatibility
          rows.map((r) => ({ id: r._id.toString(), name: r.name, email: r.email, message: r.message, created_at: r.created_at }))
        )
    );
  }

  return new Promise((resolve, reject) => {
    sqliteDb.all(
      "SELECT id, name, email, message, created_at FROM messages ORDER BY created_at DESC LIMIT ?",
      [limit],
      (err, rows) => {
        if (err) return reject(err);
        resolve(rows);
      }
    );
  });
}

module.exports = { saveMessage, listMessages };

