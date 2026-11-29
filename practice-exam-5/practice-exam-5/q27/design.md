# API Design: Course Forum

## POST /post/create

### Header

```
SESSION: number
```

### Body

```json
{
  "title": "Running Microsoft Windows NT Server 4.0",
  "body": "hello",
  "postId": 12,
  "author": "Ben",
  "isPrivate": true,
}
```

### 200

```json
{
  "postId": 12
}
```

### 400

Error object:

* INVALID_TITLE
  Post title is empty, or greater than 100 characters in length.
* INVALID_AUTHOR
  post author is empty.
* INVALID_BODY
  body is empty.
* INVALID_PRIVATE
  isPrivate is not boolean true or false

### 401

Error object:

* UNAUTHORISED
  Session is empty or invalid

## GET /post/list

### Header

```
SESSION: number
```

### Query
unresolved: boolean

### 200

```json
teacher view
{
  "posts": [
    {
    "title": "Running Microsoft Windows NT Server 4.0",
    "body": "hello",
    "postId": 12,
    "resolved": true,
    "author": "Ben",
    "isPrivate": true,
    }
  ]
}

student view
{
  "posts": [
    {
    "title": "Running Microsoft Windows NT Server 4.0",
    "body": "hello",
    "postId": 12,
    "resolved": true,
    "isPrivate": true,
    }
  ]
}
```

### 401

Error object:

* UNAUTHORISED
  Session is empty or invalid

## PUT /post/{postId}



## DELETE /post/{postId}

