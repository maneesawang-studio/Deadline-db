import { onRequestDelete as __api_tasks__id__js_onRequestDelete } from "C:\\Users\\gges6\\Documents\\GitHub\\Deadline-db\\functions\\api\\tasks\\[id].js"
import { onRequestGet as __api_tasks__id__js_onRequestGet } from "C:\\Users\\gges6\\Documents\\GitHub\\Deadline-db\\functions\\api\\tasks\\[id].js"
import { onRequestPut as __api_tasks__id__js_onRequestPut } from "C:\\Users\\gges6\\Documents\\GitHub\\Deadline-db\\functions\\api\\tasks\\[id].js"
import { onRequestGet as __api_tasks_js_onRequestGet } from "C:\\Users\\gges6\\Documents\\GitHub\\Deadline-db\\functions\\api\\tasks.js"
import { onRequestPost as __api_tasks_js_onRequestPost } from "C:\\Users\\gges6\\Documents\\GitHub\\Deadline-db\\functions\\api\\tasks.js"

export const routes = [
    {
      routePath: "/api/tasks/:id",
      mountPath: "/api/tasks",
      method: "DELETE",
      middlewares: [],
      modules: [__api_tasks__id__js_onRequestDelete],
    },
  {
      routePath: "/api/tasks/:id",
      mountPath: "/api/tasks",
      method: "GET",
      middlewares: [],
      modules: [__api_tasks__id__js_onRequestGet],
    },
  {
      routePath: "/api/tasks/:id",
      mountPath: "/api/tasks",
      method: "PUT",
      middlewares: [],
      modules: [__api_tasks__id__js_onRequestPut],
    },
  {
      routePath: "/api/tasks",
      mountPath: "/api",
      method: "GET",
      middlewares: [],
      modules: [__api_tasks_js_onRequestGet],
    },
  {
      routePath: "/api/tasks",
      mountPath: "/api",
      method: "POST",
      middlewares: [],
      modules: [__api_tasks_js_onRequestPost],
    },
  ]