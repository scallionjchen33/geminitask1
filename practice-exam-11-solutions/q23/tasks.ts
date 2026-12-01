import { Task } from './util';

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

/**
 * Checks a list of tasks, throwing an Error with the EXACT message (checked in this order):
 *  - `Duplicate task '<id>'`                         the first task whose id appeared earlier in the list
 *  - `Unknown dependency '<dep>' in task '<id>'`     the first dependency (scanning tasks in order, then each
 *                                                    task's deps in order) that is not the id of any task
 */
export function validate(tasks: Task[]): void {
  const ids = new Set<string>();
  for (const task of tasks) {
    if (ids.has(task.id)) {
      throw new Error(`Duplicate task '${task.id}'`);
    }
    ids.add(task.id);
  }
  for (const task of tasks) {
    for (const dep of task.deps) {
      if (!ids.has(dep)) {
        throw new Error(`Unknown dependency '${dep}' in task '${task.id}'`);
      }
    }
  }
}

/**
 * The ids of the tasks that can start right now: tasks that are not in `done` and whose
 * dependencies are ALL in `done`, in the order they appear in `tasks`.
 */
export function canStart(tasks: Task[], done: string[]): string[] {
  return tasks
    .filter(t => !done.includes(t.id) && t.deps.every(d => done.includes(d)))
    .map(t => t.id);
}

/**
 * An order in which every task can be run so that its dependencies always run first.
 * First it calls `validate` (so its errors can be thrown). Then, at every step, it picks the
 * EARLIEST task in the list that hasn't been placed yet and whose dependencies have all been placed.
 * Throws Error('Cycle detected') if there is a point where tasks remain but none can be placed.
 */
export function executionOrder(tasks: Task[]): string[] {
  validate(tasks);

  const order: string[] = [];
  while (order.length < tasks.length) {
    const next = tasks.find(t => !order.includes(t.id) && t.deps.every(d => order.includes(d)));
    if (next === undefined) {
      throw new Error('Cycle detected');
    }
    order.push(next.id);
  }
  return order;
}
