import { openDb, printTasksTable } from './db.js';

const db = openDb('app.db');

printTasksTable(db);

db.close();