const messages = {
  en: {
    auth_page_title: "Deadline - Task and deadline manager",
    auth_description: "Plan tasks, break work into subtasks, and keep track of upcoming deadlines with Deadline.",
    dashboard_page_title: "Deadline - Dashboard",
    settings_page_title: "Deadline - Settings",
    install_page_title: "Deadline - Install app",
    about_page_title: "Deadline - About",
    contact_page_title: "Deadline - Contact",
    faq_page_title: "Deadline - FAQ",
    privacy_page_title: "Deadline - Privacy",
    og_locale: "en_US",
    brand: "Deadline",
    account: "Account",
    auth_sign_in: "Sign in",
    auth_sign_up: "Sign up",
    auth_create_account: "Create account",
    auth_email: "Email",
    auth_password: "Password",
    auth_confirm_password: "Confirm password",
    auth_preview_dashboard: "Preview dashboard without saving",
    auth_waiting: "Please wait…",
    auth_failed: "Authentication failed.",
    serve_app_to_sign_in: "Sign-in requires the app server. Run `npx wrangler pages dev .` and open the local URL it prints.",
    auth_password_mismatch: "Passwords do not match.",
    menu: "Menu",
    settings: "Settings",
    settings_privacy: "Settings & Privacy",
    privacy: "Privacy",
    logout: "Logout",
    auth_open: "Sign in / Sign up",
    guest_notice: "Preview mode — changes are temporary. Sign in or sign up to save your tasks.",
    preview_task_title: "Finish Web Development project",
    preview_task_description: "Sample task for exploring the dashboard.",
    preview_subtask_plan: "Plan the web page structure",
    preview_subtask_dashboard: "Build the dashboard",
    in_progress: "In progress",
    due_in_three_days: "(≤ 3 days)",
    finished: "Finish",
    add_task: "+ Add",
    search_tasks: "Search for a schedule",
    sort_by_deadline: "Sort by deadline",
    category_all: "All",
    category_due_soon: "≤ 3 days",
    category_jobs: "Jobs",
    category_study: "Study",
    category_finance: "Finance",
    category_personal: "Personal",
    task_add: "Add task",
    task_edit: "Edit task",
    task_title: "Title",
    task_description: "Description",
    task_category: "Category",
    task_deadline: "Deadline",
    task_follow_up: "Follow-up",
    task_subtasks: "Sub progress (one item per line)",
    cancel: "Cancel",
    save: "Save",
    task_options: "Task options",
    edit: "Edit",
    delete: "Delete",
    reopen: "Reopen",
    mark_complete: "Mark complete",
    deadline_label: "Deadline",
    follow_up_label: "Follow-up",
    no_deadline: "No deadline",
    days_left: "days left",
    sub_progress: "Sub progress",
    no_tasks_found: "No tasks found.",
    loading_tasks: "Loading tasks…",
    preview_unsaved: "Preview mode: changes are temporary and are not saved.",
    task_saved: "Task saved.",
    task_deleted: "Task deleted.",
    task_deleted_preview: "Task deleted in preview only; it was not saved.",
    task_completed: "Task marked as complete.",
    task_completed_preview: "Task marked complete in preview only; it was not saved.",
    task_reopened: "Task reopened.",
    task_reopened_preview: "Task reopened in preview only; it was not saved.",
    task_status_updated: "Task status updated.",
    sub_progress_updated: "Sub progress updated.",
    task_delete_heading: "Delete this task?",
    task_delete_confirmation: 'Delete "{title}"?',
    something_went_wrong: "Something went wrong.",
    request_failed: "Request failed ({status}).",
    settings_heading: "Settings",
    settings_general: "General settings",
    settings_more: "More settings",
    switch_theme: "Switch theme",
    theme_light: "Light",
    theme_dark: "Dark",
    language: "Language",
    install_app: "Install app",
    app_installed: "App installed",
    about: "About",
    contact: "Contact",
    faq: "FAQ",
    sign_out: "Sign out",
    sign_out_heading: "Sign out?",
    sign_out_confirmation: "Are you sure you want to sign out?",
    sign_out_success: "You have signed out.",
    sign_out_failed: "Could not sign out. Please try again.",
    back: "Back",
    language_dialog_title: "Choose language",
    language_english: "English",
    language_thai: "ไทย",
    language_cancel: "Cancel",
    language_save: "Save language",
    language_saved_account: "Language preference saved to your account.",
    language_saved_device: "Language preference saved on this device.",
    language_load_failed: "Could not load your account language preference.",
    language_save_failed: "Could not save your language preference.",
    install_instructions: "To install Deadline, use your browser menu and choose “Install app” or “Add to Home Screen”.",
    api_invalid_json: "Request body must be valid JSON.",
    api_invalid_task: "Task must be a JSON object.",
    api_title_invalid: "Title is required and must be 200 characters or fewer.",
    api_description_invalid: "Description must be 2000 characters or fewer.",
    api_category_invalid: "Category is required and must be 50 characters or fewer.",
    api_dates_invalid: "Dates must use the YYYY-MM-DD format.",
    api_status_invalid: "Status must be in_progress or completed.",
    api_subtasks_invalid: "Subtasks must be an array.",
    api_too_many_subtasks: "A task can have at most 50 subtasks.",
    api_subtask_title_invalid: "Each subtask needs a title of 1 to 200 characters.",
    api_subtask_ids_invalid: "Subtask IDs must be unique within a task.",
    api_sign_in_required: "Please sign in.",
    api_task_not_found: "Task not found.",
    api_email_password_required: "Email and password are required.",
    api_credentials_invalid: "Email or password is incorrect.",
    api_password_mismatch: "Passwords do not match.",
    api_email_invalid: "Enter a valid email address.",
    api_password_length: "Password must be 8 to 128 characters.",
    api_email_exists: "This email is already registered.",
    api_language_invalid: "Language must be en or th.",
    api_network_error: "Unable to connect. Check your internet connection and try again.",
  },
  th: {
    auth_page_title: "Deadline - จัดการงานและติดตามกำหนดส่ง",
    auth_description: "วางแผนงาน แบ่งงานย่อย และติดตามกำหนดส่งที่ใกล้ถึงด้วย Deadline",
    dashboard_page_title: "Deadline - แดชบอร์ด",
    settings_page_title: "Deadline - ตั้งค่า",
    install_page_title: "Deadline - ติดตั้งแอป",
    about_page_title: "Deadline - เกี่ยวกับ",
    contact_page_title: "Deadline - ติดต่อ",
    faq_page_title: "Deadline - คำถามที่พบบ่อย",
    privacy_page_title: "Deadline - ความเป็นส่วนตัว",
    og_locale: "th_TH",
    brand: "Deadline",
    account: "บัญชี",
    auth_sign_in: "เข้าสู่ระบบ",
    auth_sign_up: "สมัครสมาชิก",
    auth_create_account: "สร้างบัญชี",
    auth_email: "อีเมล",
    auth_password: "รหัสผ่าน",
    auth_confirm_password: "ยืนยันรหัสผ่าน",
    auth_preview_dashboard: "ทดลองใช้แดชบอร์ดโดยไม่บันทึก",
    auth_waiting: "กำลังดำเนินการ…",
    auth_failed: "เข้าสู่ระบบไม่สำเร็จ",
    serve_app_to_sign_in: "การเข้าสู่ระบบต้องเปิดผ่านเซิร์ฟเวอร์แอป ให้รัน `npx wrangler pages dev .` แล้วเปิด URL ที่แสดง",
    auth_password_mismatch: "รหัสผ่านไม่ตรงกัน",
    menu: "เมนู",
    settings: "ตั้งค่า",
    settings_privacy: "Settings & Privacy",
    privacy: "ความเป็นส่วนตัว",
    logout: "ออกจากระบบ",
    auth_open: "เข้าสู่ระบบ / สมัครสมาชิก",
    guest_notice: "โหมดทดลอง — การเปลี่ยนแปลงจะไม่ถูกบันทึก เข้าสู่ระบบหรือสมัครสมาชิกเพื่อบันทึกงาน",
    preview_task_title: "ส่งโปรเจกต์วิชา Web Development",
    preview_task_description: "ตัวอย่างงานสำหรับทดลองใช้ Dashboard",
    preview_subtask_plan: "วางโครงสร้างหน้าเว็บ",
    preview_subtask_dashboard: "ทำหน้า Dashboard",
    in_progress: "กำลังทำ",
    due_in_three_days: "(≤ 3 วัน)",
    finished: "เสร็จแล้ว",
    add_task: "+ เพิ่มงาน",
    search_tasks: "ค้นหางาน",
    sort_by_deadline: "เรียงตามกำหนดส่ง",
    category_all: "ทั้งหมด",
    category_due_soon: "≤ 3 วัน",
    category_jobs: "งาน",
    category_study: "เรียน",
    category_finance: "การเงิน",
    category_personal: "ส่วนตัว",
    task_add: "เพิ่มงาน",
    task_edit: "แก้ไขงาน",
    task_title: "ชื่องาน",
    task_description: "รายละเอียด",
    task_category: "หมวดหมู่",
    task_deadline: "กำหนดส่ง",
    task_follow_up: "วันติดตาม",
    task_subtasks: "งานย่อย (หนึ่งรายการต่อบรรทัด)",
    cancel: "ยกเลิก",
    save: "บันทึก",
    task_options: "ตัวเลือกงาน",
    edit: "แก้ไข",
    delete: "ลบ",
    reopen: "เปิดงานอีกครั้ง",
    mark_complete: "ทำเครื่องหมายว่าเสร็จ",
    deadline_label: "กำหนดส่ง",
    follow_up_label: "ติดตาม",
    no_deadline: "ไม่มีกำหนดส่ง",
    days_left: "วันคงเหลือ",
    sub_progress: "ความคืบหน้างานย่อย",
    no_tasks_found: "ไม่พบงาน",
    loading_tasks: "กำลังโหลดงาน…",
    preview_unsaved: "โหมดทดลอง: การเปลี่ยนแปลงจะอยู่ชั่วคราวและไม่ถูกบันทึก",
    task_saved: "บันทึกงานแล้ว",
    task_deleted: "ลบงานแล้ว",
    task_deleted_preview: "ลบงานในโหมดทดลองแล้ว แต่ไม่ได้บันทึก",
    task_completed: "ทำเครื่องหมายงานว่าเสร็จแล้ว",
    task_completed_preview: "ทำเครื่องหมายว่าเสร็จในโหมดทดลองแล้ว แต่ไม่ได้บันทึก",
    task_reopened: "เปิดงานอีกครั้งแล้ว",
    task_reopened_preview: "เปิดงานอีกครั้งในโหมดทดลองแล้ว แต่ไม่ได้บันทึก",
    task_status_updated: "อัปเดตสถานะงานแล้ว",
    sub_progress_updated: "อัปเดตงานย่อยแล้ว",
    task_delete_heading: "ลบงานนี้?",
    task_delete_confirmation: 'ต้องการลบ "{title}" หรือไม่?',
    something_went_wrong: "เกิดข้อผิดพลาด",
    request_failed: "คำขอล้มเหลว ({status})",
    settings_heading: "ตั้งค่า",
    settings_general: "การตั้งค่าทั่วไป",
    settings_more: "การตั้งค่าเพิ่มเติม",
    switch_theme: "เปลี่ยนธีม",
    theme_light: "สว่าง",
    theme_dark: "มืด",
    language: "ภาษา",
    install_app: "ติดตั้งแอป",
    app_installed: "ติดตั้งแอปแล้ว",
    about: "เกี่ยวกับ",
    contact: "ติดต่อ",
    faq: "คำถามที่พบบ่อย",
    sign_out: "ออกจากระบบ",
    sign_out_heading: "ออกจากระบบ?",
    sign_out_confirmation: "ต้องการออกจากระบบหรือไม่?",
    sign_out_success: "ออกจากระบบแล้ว",
    sign_out_failed: "ออกจากระบบไม่สำเร็จ กรุณาลองอีกครั้ง",
    back: "ย้อนกลับ",
    language_dialog_title: "เลือกภาษา",
    language_english: "English",
    language_thai: "ไทย",
    language_cancel: "ยกเลิก",
    language_save: "บันทึกภาษา",
    language_saved_account: "บันทึกภาษาที่เลือกในบัญชีแล้ว",
    language_saved_device: "บันทึกภาษาที่เลือกในอุปกรณ์นี้แล้ว",
    language_load_failed: "โหลดค่าภาษาของบัญชีไม่สำเร็จ",
    language_save_failed: "บันทึกค่าภาษาไม่สำเร็จ",
    install_instructions: "ติดตั้ง Deadline ได้จากเมนูเบราว์เซอร์ โดยเลือก “Install app” หรือ “Add to Home Screen”",
    api_invalid_json: "รูปแบบข้อมูลคำขอไม่ถูกต้อง",
    api_invalid_task: "ข้อมูลงานต้องอยู่ในรูปแบบ JSON",
    api_title_invalid: "ต้องระบุชื่องานและต้องมีความยาวไม่เกิน 200 ตัวอักษร",
    api_description_invalid: "รายละเอียดต้องมีความยาวไม่เกิน 2,000 ตัวอักษร",
    api_category_invalid: "ต้องระบุหมวดหมู่และต้องมีความยาวไม่เกิน 50 ตัวอักษร",
    api_dates_invalid: "วันที่ต้องอยู่ในรูปแบบ YYYY-MM-DD",
    api_status_invalid: "สถานะงานไม่ถูกต้อง",
    api_subtasks_invalid: "รายการงานย่อยต้องอยู่ในรูปแบบอาร์เรย์",
    api_too_many_subtasks: "งานหนึ่งรายการมีงานย่อยได้ไม่เกิน 50 รายการ",
    api_subtask_title_invalid: "ชื่องานย่อยต้องมีความยาว 1 ถึง 200 ตัวอักษร",
    api_subtask_ids_invalid: "รหัสงานย่อยในงานเดียวกันต้องไม่ซ้ำกัน",
    api_sign_in_required: "กรุณาเข้าสู่ระบบ",
    api_task_not_found: "ไม่พบงานที่ต้องการ",
    api_email_password_required: "กรุณากรอกอีเมลและรหัสผ่าน",
    api_credentials_invalid: "อีเมลหรือรหัสผ่านไม่ถูกต้อง",
    api_password_mismatch: "รหัสผ่านไม่ตรงกัน",
    api_email_invalid: "กรุณากรอกอีเมลให้ถูกต้อง",
    api_password_length: "รหัสผ่านต้องมีความยาว 8 ถึง 128 ตัวอักษร",
    api_email_exists: "อีเมลนี้ลงทะเบียนแล้ว",
    api_language_invalid: "ภาษาที่เลือกไม่รองรับ",
    api_network_error: "เชื่อมต่อไม่สำเร็จ กรุณาตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้ง",
  },
};

const apiErrorKeys = {
  "Request body must be valid JSON.": "api_invalid_json",
  "Task must be a JSON object.": "api_invalid_task",
  "Title is required and must be 200 characters or fewer.": "api_title_invalid",
  "Description must be 2000 characters or fewer.": "api_description_invalid",
  "Category is required and must be 50 characters or fewer.": "api_category_invalid",
  "Dates must use the YYYY-MM-DD format.": "api_dates_invalid",
  "Status must be in_progress or completed.": "api_status_invalid",
  "Subtasks must be an array.": "api_subtasks_invalid",
  "A task can have at most 50 subtasks.": "api_too_many_subtasks",
  "Each subtask needs a title of 1 to 200 characters.": "api_subtask_title_invalid",
  "Subtask IDs must be unique within a task.": "api_subtask_ids_invalid",
  "Please sign in.": "api_sign_in_required",
  "Task not found.": "api_task_not_found",
  "Email and password are required.": "api_email_password_required",
  "Email or password is incorrect.": "api_credentials_invalid",
  "Passwords do not match.": "api_password_mismatch",
  "Enter a valid email address.": "api_email_invalid",
  "Password must be 8 to 128 characters.": "api_password_length",
  "This email is already registered.": "api_email_exists",
  "Language must be en or th.": "api_language_invalid",
  "Failed to fetch": "api_network_error",
  "Load failed": "api_network_error",
  "Network request failed": "api_network_error",
  "NetworkError when attempting to fetch resource.": "api_network_error",
};

const supportedLanguages = ["en", "th"];
function readStoredLanguage() {
  try {
    return localStorage.getItem("deadline-language");
  } catch (error) {
    if (error?.name !== "SecurityError") throw error;
    console.warn("Browser storage is unavailable; using English until a language is selected.", error);
    return null;
  }
}

function storeLanguage(language) {
  try {
    localStorage.setItem("deadline-language", language);
  } catch (error) {
    if (!["SecurityError", "QuotaExceededError"].includes(error?.name)) throw error;
    console.warn("Browser storage is unavailable; the language preference may not persist locally.", error);
  }
}

const storedLanguage = readStoredLanguage();
let currentLanguage = supportedLanguages.includes(storedLanguage) ? storedLanguage : "en";

function translate(key, values = {}) {
  const message = messages[currentLanguage][key] ?? messages.en[key] ?? key;
  return message.replace(/\{(\w+)\}/g, (match, name) =>
    Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
  );
}

function applyTranslations() {
  document.documentElement.lang = currentLanguage;
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.setAttribute("placeholder", translate(element.dataset.i18nPlaceholder));
  });
  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", translate(element.dataset.i18nAriaLabel));
  });
  document.querySelectorAll("[data-i18n-content]").forEach((element) => {
    element.setAttribute("content", translate(element.dataset.i18nContent));
  });
}

function setLanguage(language) {
  if (!supportedLanguages.includes(language)) {
    throw new RangeError(`Unsupported language: ${language}`);
  }
  storeLanguage(language);
  currentLanguage = language;
  applyTranslations();
  window.dispatchEvent(
    new CustomEvent("app-language-change", { detail: { language } }),
  );
}

window.DeadlineI18n = {
  t: translate,
  error(message) {
    const key = apiErrorKeys[message];
    return key ? translate(key) : message;
  },
  getLanguage() {
    return currentLanguage;
  },
  getLocale() {
    return currentLanguage === "th" ? "th-TH" : "en-US";
  },
  setLanguage,
};

applyTranslations();
