export function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

export async function readJson(request) {
  try {
    return { value: await request.json() };
  } catch {
    return { error: "Request body must be valid JSON." };
  }
}

function cleanDate(value) {
  if (value === undefined || value === null || value === "") return null;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return undefined;
  }
  const parsedDate = new Date(`${value}T00:00:00.000Z`);
  if (
    Number.isNaN(parsedDate.getTime()) ||
    parsedDate.toISOString().slice(0, 10) !== value
  ) return undefined;
  return value;
}

export function validateTask(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    return { error: "Task must be a JSON object." };
  }

  const title = typeof input.title === "string" ? input.title.trim() : "";
  const description =
    typeof input.description === "string" ? input.description.trim() : "";
  const category =
    typeof input.category === "string" ? input.category.trim() : "Personal";
  const dueDate = cleanDate(input.dueDate);
  const followUpDate = cleanDate(input.followUpDate);
  const status = input.status ?? "in_progress";

  if (!title || title.length > 200) {
    return { error: "Title is required and must be 200 characters or fewer." };
  }
  if (description.length > 2000) {
    return { error: "Description must be 2000 characters or fewer." };
  }
  if (!category || category.length > 50) {
    return { error: "Category is required and must be 50 characters or fewer." };
  }
  if (dueDate === undefined || followUpDate === undefined) {
    return { error: "Dates must use the YYYY-MM-DD format." };
  }
  if (status !== "in_progress" && status !== "completed") {
    return { error: "Status must be in_progress or completed." };
  }
  if (input.subtasks !== undefined && !Array.isArray(input.subtasks)) {
    return { error: "Subtasks must be an array." };
  }

  const subtasks = input.subtasks ?? [];
  if (subtasks.length > 50) {
    return { error: "A task can have at most 50 subtasks." };
  }

  const normalizedSubtasks = [];
  const subtaskIds = new Set();
  for (const subtask of subtasks) {
    const subtaskTitle =
      subtask && typeof subtask.title === "string" ? subtask.title.trim() : "";
    if (!subtaskTitle || subtaskTitle.length > 200) {
      return { error: "Each subtask needs a title of 1 to 200 characters." };
    }
    const subtaskId =
      typeof subtask.id === "string" && subtask.id.length > 0 && subtask.id.length <= 64
        ? subtask.id
        : crypto.randomUUID();
    if (subtaskIds.has(subtaskId)) {
      return { error: "Subtask IDs must be unique within a task." };
    }
    subtaskIds.add(subtaskId);
    normalizedSubtasks.push({
      id: subtaskId,
      title: subtaskTitle,
      completed: subtask.completed === true,
    });
  }

  return {
    value: {
      title,
      description,
      category,
      dueDate,
      followUpDate,
      status,
      subtasks: normalizedSubtasks,
    },
  };
}

export async function getTask(db, id, userId) {
  const task = await db
    .prepare(
      `SELECT id, title, description, category, due_date AS dueDate,
              follow_up_date AS followUpDate, status, created_at AS createdAt
       FROM tasks WHERE id = ? AND user_id = ?`,
    )
    .bind(id, userId)
    .first();
  if (!task) return null;

  const { results = [] } = await db
    .prepare(
      `SELECT id, title, completed
       FROM task_subtasks WHERE task_id = ? ORDER BY position, rowid`,
    )
    .bind(id)
    .all();

  task.subtasks = results.map((subtask) => ({
    ...subtask,
    completed: Boolean(subtask.completed),
  }));
  return task;
}

export async function getTasks(db, userId) {
  const { results: tasks = [] } = await db
    .prepare(
      `SELECT id, title, description, category, due_date AS dueDate,
              follow_up_date AS followUpDate, status, created_at AS createdAt
       FROM tasks WHERE user_id = ? ORDER BY created_at DESC, rowid DESC`,
    )
    .bind(userId)
    .all();
  if (tasks.length === 0) return tasks;

  const { results: subtasks = [] } = await db
    .prepare(
      `SELECT id, task_id AS taskId, title, completed
       FROM task_subtasks ORDER BY position, rowid`,
    )
    .all();
  const subtasksByTask = new Map(tasks.map((task) => [task.id, []]));
  for (const subtask of subtasks) {
    subtasksByTask.get(subtask.taskId)?.push({
      id: subtask.id,
      title: subtask.title,
      completed: Boolean(subtask.completed),
    });
  }
  for (const task of tasks) {
    task.subtasks = subtasksByTask.get(task.id);
  }
  return tasks;
}

export function insertSubtasks(db, taskId, subtasks) {
  return subtasks.map((subtask, position) =>
    db
      .prepare(
        `INSERT INTO task_subtasks (id, task_id, title, completed, position)
         VALUES (?, ?, ?, ?, ?)`,
      )
      .bind(
        subtask.id,
        taskId,
        subtask.title,
        subtask.completed ? 1 : 0,
        position,
      ),
  );
}
