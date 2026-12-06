import { openDb, insertTask } from './db.js';

const db = openDb('app.db');

const insertedId = insertTask(db, {
  title: 'PADフローのTypeScript化テスト',
  status: 'done',
  saved_hours: 2.5,
});

console.log(`登録完了（id: ${insertedId}）`);

db.close();