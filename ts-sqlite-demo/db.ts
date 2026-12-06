import Database from 'better-sqlite3';

export type TaskRow = {
  id: number;
  title: string;
  status: string;
  saved_hours: number;
};

export type NewTaskInput = {
  title: string;
  status?: string;
  saved_hours?: number;
};

// DB接続を開き、必要なテーブルがなければ作る
export function openDb(filename = 'app.db'): Database.Database {
  const db = new Database(filename);
  initTasksTable(db);
  return db;
}

// テーブル作成
export function initTasksTable(db: Database.Database): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending',
      saved_hours REAL NOT NULL DEFAULT 0
    )
  `);
}

// データの登録（INSERT）
export function insertTask(db: Database.Database, input: NewTaskInput): number {
  const stmt = db.prepare(`
    INSERT INTO tasks (title, status, saved_hours)
    VALUES (@title, @status, @saved_hours)
  `);

  const result = stmt.run({
    title: input.title,
    status: input.status ?? 'pending',
    saved_hours: input.saved_hours ?? 0,
  });

  return Number(result.lastInsertRowid);
}

// 全件取得
export function getAllTasks(db: Database.Database): TaskRow[] {
  return db
    .prepare(`
      SELECT id, title, status, saved_hours
      FROM tasks
      ORDER BY id ASC
    `)
    .all() as TaskRow[];
}

// 一覧表示（俯瞰用）
export function printTasksTable(db: Database.Database): void {
  const rows = getAllTasks(db);
  console.table(rows);
}

// 合計削減時間の集計
export function getTotalSavedHours(db: Database.Database): number {
  const row = db
    .prepare(`
      SELECT COALESCE(SUM(saved_hours), 0) AS total
      FROM tasks
    `)
    .get() as { total: number };

  return Number(row.total);
}