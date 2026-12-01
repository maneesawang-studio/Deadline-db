import {
  getTask,
  insertSubtasks,
  json,
  readJson,
  validateTask,
} from "../../_shared/tasks.js";
import { getCurrentUser, json as authJson } from "../../_shared/auth.js";

export async function onRequestGet({ request, env, params }) {
  const user = await getCurrentUser(env.DB, request);
  if (!user) return authJson({ error: "Please sign in." }, 401);
  const task = await getTask(env.DB, params.id, user.id);
  return task ? json({ task }) : json({ error: "Task not found." }, 404);
}

export async function onRequestPut({ request, env, params }) {
  const user = await getCurrentUser(env.DB, request);
  if (!user) return authJson({ error: "Please sign in." }, 401);
  const parsed = await readJson(request);
  if (parsed.error) return json({ error: parsed.error }, 400);

  const validated = validateTask(parsed.value);
  if (validated.error) return json({ error: validated.error }, 400);

  const existing = await getTask(env.DB, params.id, user.id);
  if (!existing) return json({ error: "Task not found." }, 404);

  const task = validated.value;
  const statements = [
    env.DB.prepare(
      `UPDATE tasks
       SET title = ?, description = ?, category = ?, due_date = ?,
           follow_up_date = ?, status = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ? AND user_id = ?`,
    ).bind(
      task.title,
      task.description,
      task.category,
      task.dueDate,
      task.followUpDate,
      task.status,
      params.id,
      user.id,
    ),
    env.DB.prepare(
      `DELETE FROM task_subtasks
       WHERE task_id = ?
         AND EXISTS (
           SELECT 1 FROM tasks
           WHERE tasks.id = ? AND tasks.user_id = ?
         )`,
    ).bind(params.id, params.id, user.id),
    ...insertSubtasks(env.DB, params.id, task.subtasks),
  ];
  await env.DB.batch(statements);

  return json({ task: await getTask(env.DB, params.id, user.id) });
}

export async function onRequestDelete({ request, env, params }) {
  const user = await getCurrentUser(env.DB, request);
  if (!user) return authJson({ error: "Please sign in." }, 401);
  const existing = await getTask(env.DB, params.id, user.id);
  if (!existing) return json({ error: "Task not found." }, 404);

  await env.DB.batch([
    env.DB.prepare(
      `DELETE FROM task_subtasks
       WHERE task_id = ?
         AND EXISTS (
           SELECT 1 FROM tasks
           WHERE tasks.id = ? AND tasks.user_id = ?
         )`,
    ).bind(params.id, params.id, user.id),
    env.DB.prepare("DELETE FROM tasks WHERE id = ? AND user_id = ?").bind(params.id, user.id),
  ]);
  return json({ deleted: true, id: params.id });
}
