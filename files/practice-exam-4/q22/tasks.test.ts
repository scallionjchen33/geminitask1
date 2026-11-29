import { describe, test, expect, beforeEach } from 'vitest';
import { addTask, moveTask, listTitles, clear } from './tasks.ts';

beforeEach(() => {
  clear();
});

describe('addTask()', () => {
  test('success > returns taskId', () => {
    expect(addTask('Write tests', 'Ana')).toStrictEqual({ taskId: expect.any(Number) });
  });

  test('error > empty title', () => {
    expect(addTask('', 'Ana')).toStrictEqual({ error: expect.any(String) });
  });

  test('new tasks start open', () => {
    addTask('Write tests', 'Ana');
    expect(listTitles('Ana', 'open')).toStrictEqual(['Write tests']);
  });
});

describe('moveTask()', () => {
  let taskId: number;
  beforeEach(() => {
    taskId = (addTask('Write tests', 'Ana') as { taskId: number }).taskId;
  });

  test('success > moves task', () => {
    expect(moveTask(taskId, 'in review')).toStrictEqual({});
    expect(listTitles('Ana', 'in review')).toStrictEqual(['Write tests']);
    expect(listTitles('Ana', 'open')).toStrictEqual([]);
  });

  test('error > invalid task id', () => {
    expect(moveTask(taskId + 1, 'closed')).toStrictEqual({ error: expect.any(String) });
  });
});

describe('listTitles()', () => {
  test('filters by assignee and status, in creation order', () => {
    addTask('A1', 'Ana');
    addTask('B1', 'Ben');
    addTask('A2', 'Ana');
    const { taskId } = addTask('A3', 'Ana') as { taskId: number };
    moveTask(taskId, 'closed');
    expect(listTitles('Ana', 'open')).toStrictEqual(['A1', 'A2']);
    expect(listTitles('Ana', 'closed')).toStrictEqual(['A3']);
    expect(listTitles('Ben', 'closed')).toStrictEqual([]);
  });
});
