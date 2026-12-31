import{ useEffect, useMemo, useState } from "react";
import { updateData } from "../../utils/functions";
import { __, sprintf } from "@wordpress/i18n";
import { cleanHtml } from '../../../utils/security';
// Starting tasks come from the block settings (they were fixed in the code)
const toTasks = (list) =>
  (Array.isArray(list) ? list : []).map((t, i) => ({ id: String(i + 1), text: t.text || "", completed: !!t.completed }));

// small stable hash so a visitor's saved list resets when the site owner changes the starting tasks
const hash = (str) => {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
};

function generateId() {
  return Date.now().toString(36) + Math.random().toString(36).substring(2);
}

// RichTextComponent is passed in by the editor only: importing @wordpress/block-editor here loaded the whole
// block editor on the front end for visitors.
export default function ProgressDashboard({ attributes, isBackend = false, setAttributes, RichTextComponent = null, blockId = "" }) {
  const startTasks = useMemo(() => toTasks(attributes?.tasks), [attributes?.tasks]);
  const [tasks, setTasks] = useState(startTasks);
  // Each block keeps its own list per page (one shared key made every Progress block on the site show the same tasks)
  const storageKey =
    typeof window === "undefined"
      ? ""
      : `bpscProgressTasks:${window.location.pathname}:${blockId}:${hash(JSON.stringify(attributes?.tasks || []))}`;
  const RichText = RichTextComponent;
  isBackend = isBackend && !!RichTextComponent;
  const [currentFilter, setCurrentFilter] = useState("all");
  const [taskInput, setTaskInput] = useState("");
  const [flashMessage, setFlashMessage] = useState("");
  const { options, texts } = attributes || {};

  useEffect(() => {
    if (isBackend) {
      setTasks(startTasks);
      return;
    }
    let stored = null;
    try {
      stored = localStorage.getItem(storageKey);
    } catch (e) {
      stored = null;
    }

    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed)) {
          setTasks(parsed.map((t) => ({ ...t, id: t.id || generateId() })));
        }
      } catch {
        setTasks(startTasks);
      }
    }
  }, [isBackend, storageKey, startTasks]);

  useEffect(() => {
    if (isBackend) return;
    try {
      localStorage.setItem(storageKey, JSON.stringify(tasks));
    } catch (e) {
      // private mode / storage blocked: the list still works for this visit
    }
  }, [tasks, isBackend, storageKey]);

  const total = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const pending = total - completedTasks;
  const percent = total === 0 ? 0 : Math.round((completedTasks / total) * 100);

  const circumference = 2 * Math.PI * 52;
  const strokeDashoffset = circumference - (percent / 100) * circumference;

  const motivationText = useMemo(() => {
    if (flashMessage) return flashMessage;

    if (total === 0) {
      return __("💡 🌟 Add your first task — every big win starts small!", "section-collection");
    }
    if (percent === 100) {
      return __("💡 🏆 Perfect score! You crushed all goals. Archive or add new challenges!", "section-collection");
    }
    if (percent >= 70) {
      /* translators: 1: percent done, 2: tasks left */
      return sprintf(__("💡 🚀 Amazing momentum! %1$s%% done. Keep pushing to finish the remaining %2$s.", "section-collection"), percent, pending);
    }
    if (percent >= 30) {
      /* translators: 1: percent done, 2: tasks left */
      return sprintf(__("💡 📈 Great progress: %1$s%% completed. %2$s left — you got this!", "section-collection"), percent, pending);
    }
    if (percent > 0) {
      /* translators: %s: tasks left */
      return sprintf(__("💡 🌱 Good start! Keep going. %s remaining.", "section-collection"), pending);
    }
    return __("💡 ✨ Ready to grow? Tick items off and watch your progress soar!", "section-collection");
  }, [flashMessage, total, percent, pending]);

  const filteredTasks = useMemo(() => {
    if (currentFilter === "active") return tasks.filter((t) => !t.completed);
    if (currentFilter === "completed") return tasks.filter((t) => t.completed);
    return tasks;
  }, [tasks, currentFilter]);

  const showTempMessage = (message, delay = 1800) => {
    setFlashMessage(message);
    setTimeout(() => {
      setFlashMessage("");
    }, delay);
  };

  const addTask = () => {
    let newTaskText = taskInput.trim();

    if (!newTaskText) {
      showTempMessage(__("⚠️ Please type something to add.", "section-collection"));
      return;
    }

    if (newTaskText.length > 80) {
      newTaskText = `${newTaskText.slice(0, 80)}...`;
    }

    const newTask = {
      id: generateId(),
      text: newTaskText,
      completed: false,
    };

    setTasks((prev) => [...prev, newTask]);
    setTaskInput("");

    if (currentFilter === "completed") {
      setCurrentFilter("all");
    }

    /* translators: %s: the item just added */
    showTempMessage(sprintf(__('🎉 Added: "%s"', "section-collection"), newTaskText), 2000);
  };

  const toggleTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task.id !== id));
  };

  const clearCompleted = () => {
    const hadCompleted = tasks.some((t) => t.completed);

    if (!hadCompleted) {
      showTempMessage(__("✨ Nothing ticked off yet to clear.", "section-collection"), 1500);
      return;
    }

    setTasks((prev) => prev.filter((t) => !t.completed));
    showTempMessage(__("🧹 Cleared everything that was done.", "section-collection"));
  };

  const renderEmptyMessage = () => {
    if (currentFilter === "all") {
      return __("📭 Nothing here yet. Add one to start tracking!", "section-collection");
    }
    if (currentFilter === "active") {
      return __('🎉 Everything is done! Switch to "All" or add more.', "section-collection");
    }
    return __("✨ Nothing done yet. Tick some off!", "section-collection");
  };

  return (
    <div className="progress-dashboard-wrapper">
      <div className="progress-dashboard">
        <div className="progress-grid">
          {options?.isStatPanel && (
            <div className="stats-panel">
              {isBackend ? (
                <>
                  <RichText
                    tagName="h2"
                    value={texts.statTitle}
                    onChange={(value) =>
                      setAttributes({
                        texts: updateData(texts, value, "statTitle"),
                      })
                    }
                    placeholder={__("Stat Heading...", "section-collection")}
                  />
                  <RichText
                    tagName="div"
                    className="section-sub"
                    value={texts.statSub}
                    onChange={(value) =>
                      setAttributes({
                        texts: updateData(texts, value, "statSub"),
                      })
                    }
                    placeholder={__("Stat Sub Title...", "section-collection")}
                  />
                </>
              ) : (
                <>
                  <h2 dangerouslySetInnerHTML={{ __html: cleanHtml( texts?.statTitle ) }} />
                  <div
                    className="section-sub"
                    dangerouslySetInnerHTML={{ __html: cleanHtml( texts?.statSub ) }}
                  />
                </>
              )}

              <div className="circular-wrapper">
                <div>
                  <div className="progress-circle">
                    <svg viewBox="0 0 120 120" aria-hidden="true">

                      <circle
                        className="progress-circle-bg"
                        cx="60"
                        cy="60"
                        r="52"
                      />
                      <circle
                        className="progress-circle-fill"
                        cx="60"
                        cy="60"
                        r="52"
                        strokeDasharray={circumference}
                        strokeDashoffset={strokeDashoffset}
                      />
                    </svg>
                    <div className="circle-percent">{percent}%</div>
                  </div>
                  <div className="circle-label">{__("overall completion", "section-collection")}</div>
                </div>
              </div>

              <div className="stats-cards">
                <div className="stat-item">
                  <div className="stat-number">{total}</div>
                  <div className="stat-label">{__("Total", "section-collection")}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{completedTasks}</div>
                  <div className="stat-label">{__("Completed", "section-collection")}</div>
                </div>
                <div className="stat-item">
                  <div className="stat-number">{pending}</div>
                  <div className="stat-label">{__("Remaining", "section-collection")}</div>
                </div>
              </div>
              {options?.isNotice && (
                <div className="motivation" aria-live="polite">{motivationText}</div>
              )}
            </div>
          )}

          <div className="tasks-panel">
            <div className="task-header">
              {isBackend ? (
                <RichText
                  tagName="h2"
                  value={texts.taskTitle}
                  onChange={(value) =>
                    setAttributes({
                      texts: updateData(texts, value, "taskTitle"),
                    })
                  }
                  placeholder={__("Task Heading...", "section-collection")}
                />
              ) : (
                <h2 dangerouslySetInnerHTML={{ __html: cleanHtml( texts?.taskTitle ) }} />
              )}

              <div className="add-task-form">
                <input
                  className="bpsc-task-input"
                  type="text"
                  placeholder={texts?.inputPlaceholder || __("Add something...", "section-collection")}
                  aria-label={texts?.inputPlaceholder || __("Add something", "section-collection")}
                  autoComplete="off"
                  value={taskInput}
                  onChange={(e) => setTaskInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") addTask();
                  }}
                />
                <button type="button" className="bplsc-btn-primary" onClick={addTask}>
                  {texts?.addButton || __("+ Add", "section-collection")}
                </button>
              </div>
            </div>

            <div className="progress-filter">
              <button
                type="button"
                className={`filter-chip ${
                  currentFilter === "all" ? "active" : ""
                }`}
                aria-pressed={currentFilter === "all"}
                onClick={() => setCurrentFilter("all")}
              >
                {__("All", "section-collection")}
              </button>

              <button
                type="button"
                className={`filter-chip ${
                  currentFilter === "active" ? "active" : ""
                }`}
                aria-pressed={currentFilter === "active"}
                onClick={() => setCurrentFilter("active")}
              >
                {__("Active", "section-collection")}
              </button>

              <button
                type="button"
                className={`filter-chip ${
                  currentFilter === "completed" ? "active" : ""
                }`}
                aria-pressed={currentFilter === "completed"}
                onClick={() => setCurrentFilter("completed")}
              >
                {__("Completed", "section-collection")}
              </button>

              <button
                type="button"
                className="filter-chip"
                onClick={clearCompleted}
              >
                {__("Clear done", "section-collection")}
              </button>
            </div>

            <div className="task-list">
              {filteredTasks.length === 0 ? (
                <div className="empty-msg">{renderEmptyMessage()}</div>
              ) : (
                filteredTasks.map((task) => (
                  <div className="task-item" key={task.id}>
                    <label className="task-left">
                      <input
                        type="checkbox"
                        className="task-check"
                        checked={task.completed}
                        onChange={() => toggleTask(task.id)}
                      />
                      <span
                        className={`task-text ${
                          task.completed ? "completed" : ""
                        }`}
                      >
                        {task.text}
                      </span>
                    </label>

                    <button
                      className="delete-btn"
                      onClick={() => deleteTask(task.id)}
                      /* translators: %s: item text */
                      aria-label={sprintf(__("Delete %s", "section-collection"), task.text)}
                      type="button"
                    >
                      🗑️
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* <div className="helper-note">
              ✔️ Click checkbox to track progress
            </div> */}
          </div>
        </div>
      </div>
    </div>
  );
}
