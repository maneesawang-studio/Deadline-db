import {
  getTask,
  getTasks,
  insertSubtasks,
  json,
  readJson,
  validateTask,
} from "../_shared/tasks.js";
import { getCurrentUser, json as authJson } from "../_shared/auth.js";

export async function onRequestGet({ request, env }) {
  const user = await getCurrentUser(env.DB, request);
  if (!user) return authJson({ error: "Please sign in." }, 401);
  return json({ tasks: await getTasks(env.DB, user.id) });
}

export async function onRequestPost({ request, env }) {
  const user = await getCurrentUser(env.DB, request);
  if (!user) return authJson({ error: "Please sign in." }, 401);
  const parsed = await readJson(request);
  if (parsed.error) return json({ error: parsed.error }, 400);

  const validated = validateTask(parsed.value);
  if (validated.error) return json({ error: validated.error }, 400);

  const task = validated.value;
  const id = crypto.randomUUID();
  const statements = [
    env.DB.prepare(
      `INSERT INTO tasks
        (id, title, description, category, due_date, follow_up_date, status, user_id)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    ).bind(
      id,
      task.title,
      task.description,
      task.category,
      task.dueDate,
      task.followUpDate,
      task.status,
      user.id,
    ),
    ...insertSubtasks(env.DB, id, task.subtasks),
  ];
  await env.DB.batch(statements);

  return json({ task: await getTask(env.DB, id, user.id) }, 201);
}
