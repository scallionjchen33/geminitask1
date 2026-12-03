# Sample answer (a different system: a to-do list app)

This shows the level of detail expected. It is NOT part of the exam.

### Mark a task as done

| | |
| --- | --- |
| Method + route | `PUT /tasks/{taskId}/done` |
| Request (params / query / body / headers) | Path param `taskId` (number). Header `token` (string). No body. |
| Success response (status + body) | `200` `{}` |
| Errors (status + when) | `401` token missing or invalid; `403` the task belongs to another user; `404` no task with that id; `409` the task is already done |

### List my tasks

| | |
| --- | --- |
| Method + route | `GET /tasks` |
| Request (params / query / body / headers) | Optional query param `done` (`true` or `false`). Header `token` (string). |
| Success response (status + body) | `200` `{ "tasks": [ { "taskId": 1, "title": "Buy milk", "done": false } ] }` |
| Errors (status + when) | `400` `done` is present but is not `true` or `false`; `401` token missing or invalid |

### Short question example

**Why is "mark as done" a PUT and not a POST?**
It replaces the state of an existing resource with a known value and repeating it gives the same result (idempotent); POST is for creating new resources or non-repeatable actions.
