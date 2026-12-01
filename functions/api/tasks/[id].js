import {
  getTask,
  insertSubtasks,
  json,
  readJson,
  validateTask,
} from "../../_shared/tasks.js";

export async function onRequestGet({ env, params }) {
  const task = await getTask(env.DB, params.id);
  return task ? json({ task }) : json({ error: "Task not found." }, 404);
}

export async function onRequestPut({ request, env, params }) {
  const parsed = await readJson(request);
  if (parsed.error) return json({ error: parsed.error }, 400);

  const validated = validateTask(parsed.value);
  if (validated.error) return json({ error: validated.error }, 400);

  const existing = await getTask(env.DB, params.id);
  if (!existing) return json({ error: "Task not found." }, 404);

  const task = validated.value;
  const statements = [
    env.DB.prepare(
      `UPDATE tasks
       SET title = ?, description = ?, category = ?, due_date = ?,
           follow_up_date = ?, status = ?, updated_at = CURRENT_TIMESTAMP
       WHERE id = ?`,
    ).bind(
      task.title,
      task.description,
      task.category,
      task.dueDate,
      task.followUpDate,
      task.status,
      params.id,
    ),
    env.DB.prepare("DELETE FROM task_subtasks WHERE task_id = ?").bind(params.id),
    ...insertSubtasks(env.DB, params.id, task.subtasks),
  ];
  await env.DB.batch(statements);

  return json({ task: await getTask(env.DB, params.id) });
}

export async function onRequestDelete({ env, params }) {
  const existing = await getTask(env.DB, params.id);
  if (!existing) return json({ error: "Task not found." }, 404);

  await env.DB.batch([
    env.DB.prepare("DELETE FROM task_subtasks WHERE task_id = ?").bind(params.id),
    env.DB.prepare("DELETE FROM tasks WHERE id = ?").bind(params.id),
  ]);
  return json({ deleted: true, id: params.id });
}
