# Courses API (Node.js / Express)

## Installation

npm install

## Lancer le serveur

npm start

## Routes

GET /api/v1/health

GET /api/v1/courses

GET /api/v1/courses?q=node
GET /api/v1/courses?category=web
GET /api/v1/courses?level=beginner

POST /api/v1/courses
Header:
x-user-role: INSTRUCTOR

Body:
{
"title":"Node API",
"category":"web",
"level":"beginner"
}

DELETE /api/v1/courses/:id
Header:
x-user-role: ADMIN

GET /api/v1/me
Header:
x-user-role: STUDENT | INSTRUCTOR | ADMIN

GET /api/v1/courses/stats