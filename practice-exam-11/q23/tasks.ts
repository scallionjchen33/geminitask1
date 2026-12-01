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
// TODO: complete me!
return;
}

/**
 * The ids of the tasks that can start right now: tasks that are not in `done` and whose
 * dependencies are ALL in `done`, in the order they appear in `tasks`.
 */
export function canStart(tasks: Task[], done: string[]): string[] {
// TODO: complete me!
return [];
}

/**
 * An order in which every task can be run so that its dependencies always run first.
 * First it calls `validate` (so its errors can be thrown). Then, at every step, it picks the
 * EARLIEST task in the list that hasn't been placed yet and whose dependencies have all been placed.
 * Throws Error('Cycle detected') if there is a point where tasks remain but none can be placed.
 */
export function executionOrder(tasks: Task[]): string[] {
// TODO: complete me!
return [];
}
