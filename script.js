const taskList = document.querySelector("#task-list");
const taskFeedback = document.querySelector("#task-feedback");
const taskDialog = document.querySelector("#task-dialog");
const deleteConfirmationDialog = document.querySelector("#delete-confirmation-dialog");
const deleteConfirmationMessage = document.querySelector("#delete-confirmation-message");
const taskForm = document.querySelector("#task-form");
const taskSearch = document.querySelector("#task-search");
const authEmail = document.querySelector("#auth-email");
const authOpen = document.querySelector("#auth-open");
const guestNotice = document.querySelector("#guest-notice");
const sortButton = document.querySelector("#sort-tasks");
const sortMenu = document.querySelector("#sort-menu");
const sortControl = sortButton.closest(".sort-control");
const i18n = window.DeadlineI18n;

let tasks = [];
let selectedStatus = "in_progress";
let selectedCategory = "all";
let sortMode = "due-ascending";
let currentUser = null;
let feedbackTimer;

const categoryTranslationKeys = {
  Personal: "category_personal",
  Jobs: "category_jobs",
  Study: "category_study",
  Finance: "category_finance",
};

function formatDateInputValue(date) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

function createPreviewTasks() {
  const dateAfterDays = (days) => {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return formatDateInputValue(date);
  };

  return [
    {
      id: "preview-task-2-days",
      title: i18n.t("preview_task_title"),
      description: i18n.t("preview_task_description"),
      category: "Study",
      dueDate: dateAfterDays(2),
      followUpDate: dateAfterDays(1),
      status: "in_progress",
      subtasks: [
        { id: "preview-subtask-1", title: i18n.t("preview_subtask_plan"), completed: true },
        { id: "preview-subtask-2", title: i18n.t("preview_subtask_dashboard"), completed: false },
        { id: "preview-subtask-3", title: i18n.t("preview_subtask_test"), completed: false },
      ],
    },
    {
      id: "preview-task-6-days",
      title: i18n.t("preview_task_6_days"),
      description: i18n.t("preview_task_6_days_description"),
      category: "Jobs",
      dueDate: dateAfterDays(6),
      followUpDate: dateAfterDays(3),
      status: "in_progress",
      subtasks: [
        { id: "preview-launch-subtask-1", title: i18n.t("preview_subtask_assets"), completed: true },
        { id: "preview-launch-subtask-2", title: i18n.t("preview_subtask_schedule"), completed: false },
        { id: "preview-launch-subtask-3", title: i18n.t("preview_subtask_announce"), completed: false },
      ],
    },
    {
      id: "preview-task-14-days",
      title: i18n.t("preview_task_14_days"),
      description: i18n.t("preview_task_14_days_description"),
      category: "Finance",
      dueDate: dateAfterDays(14),
      followUpDate: dateAfterDays(7),
      status: "in_progress",
      subtasks: [
        { id: "preview-budget-subtask-1", title: i18n.t("preview_subtask_expenses"), completed: false },
        { id: "preview-budget-subtask-2", title: i18n.t("preview_subtask_draft"), completed: false },
        { id: "preview-budget-subtask-3", title: i18n.t("preview_subtask_review"), completed: false },
      ],
    },
    {
      id: "preview-task-completed",
      title: i18n.t("preview_completed_task"),
      description: i18n.t("preview_completed_task_description"),
      category: "Study",
      dueDate: dateAfterDays(-1),
      followUpDate: null,
      status: "completed",
      subtasks: [],
    },
  ];
}

async function request(path, options) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "content-type": "application/json",
      ...options?.headers,
    },
  });
  const result = await response.json();
  if (!response.ok) {
    throw new Error(result.error || i18n.t("request_failed", { status: response.status }));
  }
  return result;
}

function showFeedback(message = "", state = "success", duration = 3200) {
  clearTimeout(feedbackTimer);
  taskFeedback.textContent = message;
  taskFeedback.dataset.state = state;
  taskFeedback.hidden = !message;
  if (message && duration > 0) {
    feedbackTimer = window.setTimeout(() => {
      taskFeedback.hidden = true;
      taskFeedback.textContent = "";
    }, duration);
  }
}

function showFailure(error) {
  showFeedback(
    error instanceof Error ? i18n.error(error.message) : i18n.t("something_went_wrong"),
    "error",
    6000,
  );
}

function confirmTaskDeletion(task) {
  deleteConfirmationMessage.textContent = i18n.t("task_delete_confirmation", {
    title: task.title,
  });
  deleteConfirmationDialog.returnValue = "";
  document.body.classList.add("dialog-open");

  const confirmation = new Promise((resolve) => {
    deleteConfirmationDialog.addEventListener(
      "close",
      () => {
        document.body.classList.remove("dialog-open");
        resolve(deleteConfirmationDialog.returnValue === "confirm");
      },
      { once: true },
    );
  });

  deleteConfirmationDialog.showModal();
  return confirmation;
}

deleteConfirmationDialog.addEventListener("click", (event) => {
  if (event.target !== deleteConfirmationDialog) return;
  const rect = deleteConfirmationDialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) deleteConfirmationDialog.close("cancel");
});

function daysUntil(date) {
  if (!date) return null;
  const due = new Date(`${date}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((due - today) / 86400000);
}

function formatDate(date) {
  if (!date) return "";
  return new Date(`${date}T00:00:00`).toLocaleDateString(i18n.getLocale(), {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function categoryLabel(category) {
  const translationKey = categoryTranslationKeys[category];
  return translationKey ? i18n.t(translationKey) : category;
}

function createTag(text) {
  const tag = document.createElement("span");
  tag.className = "task-tag";
  tag.textContent = text;
  return tag;
}

function createDateTag(date, iconName = "calendar", label = "") {
  const tag = document.createElement("span");
  tag.className = "task-tag task-date-tag";
  const icon = document.createElement("span");
  icon.className = `icon icon-${iconName}`;
  icon.setAttribute("aria-hidden", "true");
  const text = label ? `${label} ${formatDate(date)}` : formatDate(date);
  tag.append(icon, document.createTextNode(text));
  return tag;
}

function createActionButton(action, text, iconName) {
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.action = action;
  const icon = document.createElement("span");
  icon.className = `icon icon-${iconName}`;
  icon.setAttribute("aria-hidden", "true");
  const label = document.createElement("span");
  label.textContent = text;
  button.append(icon, label);
  return button;
}

function renderTask(task) {
  const item = document.createElement("article");
  item.className = "task-item";
  item.dataset.taskId = task.id;

  const remaining = daysUntil(task.dueDate);
  const isFinished = task.status === "completed";
  if (isFinished) item.classList.add("completed");
  const badge = document.createElement("div");
  badge.className = "days-badge";
  if (isFinished) {
    badge.classList.add("completed");
    const finishedIcon = document.createElement("span");
    finishedIcon.className = "icon icon-check days-complete-icon";
    finishedIcon.setAttribute("aria-hidden", "true");
    badge.append(finishedIcon);
  } else {
    badge.classList.add(
      remaining === null || remaining > 7
        ? "normal"
        : remaining <= 3
          ? "urgent"
          : "warning",
    );
    const daysNumber = document.createElement("span");
    daysNumber.className = "days-num";
    daysNumber.textContent = remaining === null ? "—" : String(Math.max(remaining, 0));
    badge.append(daysNumber);
  }
  const daysLabel = document.createElement("span");
  daysLabel.className = "days-text";
  daysLabel.textContent = isFinished
    ? i18n.t("finished")
    : remaining === null
      ? i18n.t("no_deadline")
      : i18n.t("days_left");
  badge.append(daysLabel);

  const header = document.createElement("div");
  header.className = "task-header";
  const tagStack = document.createElement("div");
  tagStack.className = "task-tag-stack";
  if (isFinished) tagStack.classList.add("completed");
  const badgeState = ["urgent", "warning", "normal"].find((state) =>
    badge.classList.contains(state),
  );
  if (badgeState) tagStack.classList.add(badgeState);
  const tags = document.createElement("div");
  tags.className = "task-tags";
  if (task.dueDate) {
    tags.append(createDateTag(task.dueDate));
  }
  tags.append(createTag(categoryLabel(task.category)));
  tagStack.append(tags);
  if (task.followUpDate) {
    tagStack.append(
      createDateTag(task.followUpDate, "bell", i18n.t("follow_up_label")),
    );
  }

  const actions = document.createElement("details");
  actions.className = "task-menu";
  const summary = document.createElement("summary");
  summary.className = "more-btn";
  summary.setAttribute("aria-label", i18n.t("task_options"));
  const menuIcon = document.createElement("span");
  menuIcon.className = "icon icon-ellipsis-vertical";
  menuIcon.setAttribute("aria-hidden", "true");
  summary.append(menuIcon);
  const menu = document.createElement("div");
  menu.className = "task-menu-items";
  menu.append(
    createActionButton("edit", i18n.t("edit"), "pencil"),
    createActionButton("delete", i18n.t("delete"), "trash-2"),
    createActionButton(
      "toggle-status",
      task.status === "completed" ? i18n.t("reopen") : i18n.t("mark_complete"),
      task.status === "completed" ? "rotate-ccw" : "check",
    ),
  );
  actions.append(summary, menu);
  header.append(tagStack, actions);

  const textGroup = document.createElement("div");
  textGroup.className = "task-text-group";
  const title = document.createElement("h4");
  title.className = "task-title";
  title.textContent = task.title;
  textGroup.append(title);
  if (task.description) {
    const description = document.createElement("p");
    description.className = "task-subtitle";
    description.textContent = task.description;
    textGroup.append(description);
  }
  const headerRow = document.createElement("div");
  headerRow.className = "task-header-row";
  headerRow.append(badge, header);
  const content = document.createElement("div");
  content.className = "task-content";
  content.append(textGroup);

  if (task.subtasks.length > 0) {
    const progress = document.createElement("section");
    progress.className = "task-progress";
    const heading = document.createElement("h5");
    heading.className = "task-progress-title";
    const completedSubtasks = task.subtasks.filter((subtask) => subtask.completed).length;
    heading.textContent = `${i18n.t("sub_progress")} ${completedSubtasks}/${task.subtasks.length}`;
    const subtaskList = document.createElement("div");
    subtaskList.className = "task-progress-list";
    for (const subtask of task.subtasks) {
      const row = document.createElement("div");
      row.className = "sub-progress-item";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = subtask.completed;
      checkbox.dataset.subtaskId = subtask.id;
      const text = document.createElement("span");
      text.textContent = subtask.title;
      row.append(checkbox, text);
      subtaskList.append(row);
    }
    progress.append(heading, subtaskList);
    content.append(progress);
  }

  item.append(headerRow, content);
  return item;
}

function updateStatusCounts() {
  const active = tasks.filter((task) => task.status === "in_progress");
  document.querySelector("#status-in-progress").textContent = String(active.length);
  document.querySelector("#status-finished").textContent = String(
    tasks.filter((task) => task.status === "completed").length,
  );
  document.querySelector("#status-due-soon").textContent = String(
    active.filter((task) => {
      const remaining = daysUntil(task.dueDate);
      return remaining !== null && remaining >= 0 && remaining <= 3;
    }).length,
  );
}

function visibleTasks() {
  const query = taskSearch.value.trim().toLocaleLowerCase(i18n.getLocale());
  return tasks
    .filter((task) => task.status === selectedStatus)
    .filter((task) => {
      if (selectedCategory === "all") return true;
      if (selectedCategory === "due-soon") {
        const remaining = daysUntil(task.dueDate);
        return remaining !== null && remaining >= 0 && remaining <= 3;
      }
      return task.category === selectedCategory;
    })
    .filter((task) =>
      `${task.title} ${task.description} ${task.category} ${categoryLabel(task.category)}`
        .toLocaleLowerCase(i18n.getLocale())
        .includes(query),
    )
    .sort((a, b) => {
      if (sortMode.startsWith("due-") || sortMode.startsWith("follow-up-")) {
        const dateField = sortMode.startsWith("due-") ? "dueDate" : "followUpDate";
        const dateA = a[dateField];
        const dateB = b[dateField];
        if (!dateA) return dateB ? 1 : 0;
        if (!dateB) return -1;
        const order = dateA.localeCompare(dateB);
        return sortMode.endsWith("ascending") ? order : -order;
      }

      const order = a.title.localeCompare(b.title, i18n.getLocale(), {
        sensitivity: "base",
      });
      return sortMode === "title-ascending" ? order : -order;
    });
}

function renderTasks() {
  taskList.replaceChildren();
  const shownTasks = visibleTasks();
  for (const task of shownTasks) taskList.append(renderTask(task));
  if (shownTasks.length === 0) {
    const empty = document.createElement("p");
    empty.className = "task-empty";
    empty.textContent = i18n.t("no_tasks_found");
    taskList.append(empty);
  }
  updateStatusCounts();
}

async function loadTasks() {
  showFeedback(i18n.t("loading_tasks"), "info", 0);
  const result = await request("/api/tasks");
  tasks = result.tasks;
  renderTasks();
  showFeedback();
}

function openTaskDialog(task) {
  taskForm.reset();
  document.querySelector("#task-dialog-title").textContent = task
    ? i18n.t("task_edit")
    : i18n.t("task_add");
  document.querySelector("#task-id").value = task?.id ?? "";
  document.querySelector("#task-title-input").value = task?.title ?? "";
  document.querySelector("#task-description-input").value = task?.description ?? "";
  document.querySelector("#task-category-input").value = task?.category ?? "Personal";
  document.querySelector("#task-due-date-input").value = task
    ? task.dueDate ?? ""
    : formatDateInputValue(new Date());
  document.querySelector("#task-follow-up-input").value = task?.followUpDate ?? "";
  document.querySelector("#task-subtasks-input").value =
    task?.subtasks.map((subtask) => subtask.title).join("\n") ?? "";
  document.body.classList.add("dialog-open");
  taskDialog.showModal();
  resizeTaskTextareas();
}

function resizeTaskTextareas() {
  if (!taskDialog.open) return;

  document.querySelectorAll("#task-description-input, #task-subtasks-input").forEach((textarea) => {
    textarea.style.height = "auto";
    const styles = window.getComputedStyle(textarea);
    const bordersHeight =
      Number.parseFloat(styles.borderTopWidth) + Number.parseFloat(styles.borderBottomWidth);
    textarea.style.height = `${textarea.scrollHeight + bordersHeight}px`;
  });
}

document.querySelectorAll("#task-description-input, #task-subtasks-input").forEach((textarea) => {
  textarea.addEventListener("input", resizeTaskTextareas);
});
window.addEventListener("resize", resizeTaskTextareas);

document.querySelector("#add-task").addEventListener("click", () => openTaskDialog());
document.querySelector("#close-task-dialog").addEventListener("click", () => taskDialog.close());
document.querySelector("#cancel-task").addEventListener("click", () => taskDialog.close());
taskDialog.addEventListener("close", () => {
  document.body.classList.remove("dialog-open");
});

taskDialog.addEventListener("click", (event) => {
  if (event.target !== taskDialog) return;
  const rect = taskDialog.getBoundingClientRect();
  const inside =
    event.clientX >= rect.left &&
    event.clientX <= rect.right &&
    event.clientY >= rect.top &&
    event.clientY <= rect.bottom;
  if (!inside) taskDialog.close();
});

taskForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const id = document.querySelector("#task-id").value;
  const original = tasks.find((task) => task.id === id);
  const payload = {
    title: document.querySelector("#task-title-input").value,
    description: document.querySelector("#task-description-input").value,
    category: document.querySelector("#task-category-input").value,
    dueDate: document.querySelector("#task-due-date-input").value || null,
    followUpDate: document.querySelector("#task-follow-up-input").value || null,
    status: original?.status ?? "in_progress",
    subtasks: document
      .querySelector("#task-subtasks-input")
      .value.split("\n")
      .map((title) => title.trim())
      .filter(Boolean)
      .map((title, index) => ({
        id: original?.subtasks[index]?.id,
        title,
        completed: original?.subtasks[index]?.completed ?? false,
      })),
  };

  if (!currentUser) {
    if (id) {
      tasks = tasks.map((task) =>
        task.id === id
          ? {
              ...task,
              ...payload,
              subtasks: payload.subtasks.map((subtask) => ({
                ...subtask,
                id: subtask.id ?? crypto.randomUUID(),
              })),
            }
          : task,
      );
    } else {
      tasks = [
        {
          id: crypto.randomUUID(),
          ...payload,
          subtasks: payload.subtasks.map((subtask) => ({
            ...subtask,
            id: subtask.id ?? crypto.randomUUID(),
          })),
        },
        ...tasks,
      ];
    }
    taskDialog.close();
    renderTasks();
    showFeedback(i18n.t("preview_unsaved"));
    return;
  }

  try {
    const result = await request(id ? `/api/tasks/${encodeURIComponent(id)}` : "/api/tasks", {
      method: id ? "PUT" : "POST",
      body: JSON.stringify(payload),
    });
    if (id) {
      tasks = tasks.map((task) => (task.id === id ? result.task : task));
    } else {
      tasks = [result.task, ...tasks];
    }
    taskDialog.close();
    renderTasks();
    showFeedback(i18n.t("task_saved"));
  } catch (error) {
    showFailure(error);
  }
});

document.querySelector(".status-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("[data-status]");
  if (!button) return;
  selectedStatus = button.dataset.status;
  document.querySelectorAll(".tab-btn").forEach((tab) => {
    tab.classList.toggle("active", tab === button);
  });
  renderTasks();
});

document.querySelector(".category-tags").addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;
  selectedCategory = button.dataset.category;
  document.querySelectorAll(".tag-btn").forEach((tag) => {
    tag.classList.toggle("active", tag === button);
  });
  renderTasks();
});

function updateSortStatus() {
  sortControl.classList.toggle("has-active-sort", sortMode !== "due-ascending");
}

taskSearch.addEventListener("input", renderTasks);
sortButton.addEventListener("click", () => {
  const isExpanded = sortButton.getAttribute("aria-expanded") === "true";
  sortButton.setAttribute("aria-expanded", String(!isExpanded));
  sortMenu.hidden = isExpanded;
  if (!isExpanded) sortMenu.querySelector("button").focus();
});

sortMenu.addEventListener("click", (event) => {
  const button = event.target.closest("[data-sort]");
  if (!button) return;
  sortMode = button.dataset.sort;
  sortMenu.querySelectorAll("[data-sort]").forEach((option) => {
    const isSelected = option === button;
    option.classList.toggle("active", isSelected);
    option.setAttribute("aria-pressed", String(isSelected));
  });
  updateSortStatus();
  sortMenu.hidden = true;
  sortButton.setAttribute("aria-expanded", "false");
  sortButton.focus();
  renderTasks();
});

document.addEventListener("click", (event) => {
  const clickedMenu = event.target.closest(".task-menu");
  document.querySelectorAll(".task-menu[open]").forEach((menu) => {
    if (menu !== clickedMenu) menu.removeAttribute("open");
  });

  if (!event.target.closest(".sort-control")) {
    sortMenu.hidden = true;
    sortButton.setAttribute("aria-expanded", "false");
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape" || sortMenu.hidden) return;
  sortMenu.hidden = true;
  sortButton.setAttribute("aria-expanded", "false");
  sortButton.focus();
});

taskList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const item = button.closest("[data-task-id]");
  const task = tasks.find((entry) => entry.id === item.dataset.taskId);
  if (!task) return;

  if (button.dataset.action === "edit") {
    openTaskDialog(task);
    return;
  }
  if (button.dataset.action === "delete") {
    if (!(await confirmTaskDeletion(task))) return;
    if (!currentUser) {
      tasks = tasks.filter((entry) => entry.id !== task.id);
      renderTasks();
      showFeedback(i18n.t("task_deleted_preview"));
      return;
    }
    try {
      await request(`/api/tasks/${encodeURIComponent(task.id)}`, { method: "DELETE" });
      tasks = tasks.filter((entry) => entry.id !== task.id);
      renderTasks();
      showFeedback(i18n.t("task_deleted"));
    } catch (error) {
      showFailure(error);
    }
    return;
  }
  if (button.dataset.action === "toggle-status") {
    const nextStatus = task.status === "completed" ? "in_progress" : "completed";
    if (!currentUser) {
      tasks = tasks.map((entry) =>
        entry.id === task.id
          ? {
              ...entry,
              status: nextStatus,
            }
          : entry,
      );
      renderTasks();
      showFeedback(
        i18n.t(nextStatus === "completed" ? "task_completed_preview" : "task_reopened_preview"),
      );
      return;
    }
    try {
      const result = await request(`/api/tasks/${encodeURIComponent(task.id)}`, {
        method: "PUT",
        body: JSON.stringify({
          ...task,
          status: nextStatus,
        }),
      });
      tasks = tasks.map((entry) => (entry.id === task.id ? result.task : entry));
      renderTasks();
      showFeedback(
        i18n.t(result.task.status === "completed" ? "task_completed" : "task_reopened"),
      );
    } catch (error) {
      showFailure(error);
    }
  }
});

taskList.addEventListener("change", async (event) => {
  const checkbox = event.target.closest('input[type="checkbox"][data-subtask-id]');
  if (!checkbox) return;
  const item = checkbox.closest("[data-task-id]");
  const task = tasks.find((entry) => entry.id === item.dataset.taskId);
  if (!task) return;

  const updated = {
    ...task,
    subtasks: task.subtasks.map((subtask) =>
      subtask.id === checkbox.dataset.subtaskId
        ? { ...subtask, completed: checkbox.checked }
        : subtask,
    ),
  };
  if (!currentUser) {
    tasks = tasks.map((entry) => (entry.id === task.id ? updated : entry));
    renderTasks();
    showFeedback(i18n.t("preview_unsaved"));
    return;
  }
  try {
    const result = await request(`/api/tasks/${encodeURIComponent(task.id)}`, {
      method: "PUT",
      body: JSON.stringify(updated),
    });
    tasks = tasks.map((entry) => (entry.id === task.id ? result.task : entry));
    renderTasks();
    showFeedback(i18n.t("sub_progress_updated"));
  } catch (error) {
    checkbox.checked = !checkbox.checked;
    showFailure(error);
  }
});

async function loadSession() {
  try {
    const result = await request("/api/auth/me");
    currentUser = result.user;
    if (currentUser?.language) i18n.setLanguage(currentUser.language);
  } catch {
    currentUser = null;
  }
  authEmail.textContent = currentUser?.email ?? "";
  authOpen.hidden = Boolean(currentUser);
  guestNotice.hidden = Boolean(currentUser);
  if (currentUser) {
    await loadTasks();
  } else {
    tasks = createPreviewTasks().map((task) => ({
      ...task,
      subtasks: task.subtasks.map((subtask) => ({ ...subtask })),
    }));
    renderTasks();
    showFeedback(i18n.t("preview_unsaved"));
  }
}

authOpen.addEventListener("click", () => {
  window.location.href = "/";
});

loadSession();

window.addEventListener("app-language-change", () => {
  updateSortStatus();
  document.querySelector("#task-dialog-title").textContent = document.querySelector("#task-id").value
    ? i18n.t("task_edit")
    : i18n.t("task_add");
  renderTasks();
});
