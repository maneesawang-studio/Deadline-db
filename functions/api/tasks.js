import {
  getTask,
  getTasks,
  insertSubtasks,
  json,
  readJson,
  validateTask,
} from "../_shared/tasks.js";

export async function onRequestGet({ env }) {
  return json({ tasks: await getTasks(env.DB) });
}

export async function onRequestPost({ request, env }) {
  const parsed = await readJson(request);
  if (parsed.error) return json({ error: parsed.error }, 400);

  const validated = validateTask(parsed.value);
  if (validated.error) return json({ error: validated.error }, 400);

  const task = validated.value;
  const id = crypto.randomUUID();
  const statements = [
    env.DB.prepare(
      `INSERT INTO tasks
        (id, title, description, category, due_date, follow_up_date, status)
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      id,
      task.title,
      task.description,
      task.category,
      task.dueDate,
      task.followUpDate,
      task.status,
    ),
    ...insertSubtasks(env.DB, id, task.subtasks),
  ];
  await env.DB.batch(statements);

  return json({ task: await getTask(env.DB, id) }, 201);
}
