import Database from 'better-sqlite3';

// 1. ローカル（Codespaces内）にSQLiteのDBファイルを作成・接続
const db = new Database('app.db');

// 2. テーブル作成（なければ作る）
db.exec(`
  CREATE TABLE IF NOT EXISTS tasks (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'pending',
    saved_hours REAL NOT NULL DEFAULT 0
  )
`);

// 3. データの登録（INSERT）
const insertStmt = db.prepare(`
  INSERT INTO tasks (title, status, saved_hours)
  VALUES (@title, @status, @saved_hours)
`);

insertStmt.run({
  title: 'PADフローのTypeScript化テスト',
  status: 'done',
  saved_hours: 2.5,
});

// 4. データの取得と集計（SELECT）
const rows = db.prepare(`
  SELECT id, title, status, saved_hours FROM tasks
`).all() as Array<{
  id: number;
  title: string;
  status: string;
  saved_hours: number;
}>;

console.log('登録済みタスク一覧:', rows);

const totalSaved = rows.reduce((sum, r) => sum + r.saved_hours, 0);
console.log(`合計削減時間: ${totalSaved}h`);

db.close();