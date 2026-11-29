let tasks: Task[] = [];

type Task = {
  taskId: number;
  status: 'open' | 'in progress' | 'in review' | 'closed';
  assignee: string;
  title: string;
};

/**
 * Add a task to the board. New tasks always start with the status 'open'.
 * @param {string} title - The title of the task (must not be empty)
 * @param {string} assignee - The name of the person assigned to the task
 * @returns {{ taskId: number } | { error: string }} - The new taskId on success,
 * or an error object if the title is empty.
 */
export function addTask(title: string, assignee: string): { taskId: number } | { error: string } {
  if (title === '') {
    return { error: 'Title cannot be empty' };
  }
  const taskId = tasks.length + 1;
  tasks.push({ taskId: taskId, title: title, assignee: assignee, status: 'open' });
  return { taskId: taskId };
}

/**
 * Move a task to a new status.
 * @param {number} taskId - The id of the task
 * @param {'open' | 'in progress' | 'in review' | 'closed'} status - The new status
 * @returns {{} | { error: string }} - An empty object on success,
 * or an error object if the task does not exist.
 */
export function moveTask(taskId: number, status: 'open' | 'in progress' | 'in review' | 'closed'): object | { error: string } {
  const task = tasks.find(t => t.taskId === taskId);
  if (!task) {
    return { error: 'Invalid task id' };
  }
  task.status = status;
  return {};
}

/**
 * List the titles of every task assigned to a person that has the given status.
 * @param {string} assignee - The name of the person
 * @param {'open' | 'in progress' | 'in review' | 'closed'} status - The status to match
 * @returns {string[]} - Titles of the matching tasks, in creation order.
 */
export function listTitles(assignee: string, status: 'open' | 'in progress' | 'in review' | 'closed'): string[] {
  return tasks.filter(t => t.assignee === assignee && t.status === status).map(t => t.title);
}

/**
 * Clear the board
 * @returns {{}} - empty object
 */
export function clear() {
  tasks = [];
  return {};
}
