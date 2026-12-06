import { openDb, getTotalSavedHours } from './db.js';

const db = openDb('app.db');

const totalSaved = getTotalSavedHours(db);
console.log(`合計削減時間: ${totalSaved}h`);

db.close();