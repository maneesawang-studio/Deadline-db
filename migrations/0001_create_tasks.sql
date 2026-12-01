CREATE TABLE tasks (
  id TEXT PRIMARY KEY NOT NULL,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  description TEXT NOT NULL DEFAULT '',
  category TEXT NOT NULL DEFAULT 'Personal',
  due_date TEXT,
  follow_up_date TEXT,
  status TEXT NOT NULL DEFAULT 'in_progress'
    CHECK (status IN ('in_progress', 'completed')),
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE task_subtasks (
  id TEXT PRIMARY KEY NOT NULL,
  task_id TEXT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
  title TEXT NOT NULL CHECK (length(title) BETWEEN 1 AND 200),
  completed INTEGER NOT NULL DEFAULT 0 CHECK (completed IN (0, 1)),
  position INTEGER NOT NULL DEFAULT 0
);

CREATE INDEX task_subtasks_task_id_position
  ON task_subtasks (task_id, position);

INSERT INTO tasks
  (id, title, description, category, due_date, follow_up_date, status)
VALUES
  (
    'demo-web-project',
    'ส่งโปรเจกต์วิชา Web Development',
    'ทำหน้า Dashboard ให้เสร็จพร้อมเชื่อมต่อ API',
    'Jobs',
    '2026-12-06',
    '2026-11-27',
    'in_progress'
  );

INSERT INTO task_subtasks (id, task_id, title, completed, position) VALUES
  ('demo-subtask-1', 'demo-web-project', 'วางโครงสร้างหน้าเว็บ', 1, 0),
  ('demo-subtask-2', 'demo-web-project', 'ทำหน้า Dashboard', 1, 1),
  ('demo-subtask-3', 'demo-web-project', 'เชื่อมต่อ API', 1, 2),
  ('demo-subtask-4', 'demo-web-project', 'ตรวจสอบและแก้ไข', 0, 3);
