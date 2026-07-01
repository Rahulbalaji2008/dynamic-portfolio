# API Documentation

Base URL: `/api`

## Auth

- `POST /auth/login` - admin login, returns JWT
- `GET /auth/me` - current admin, protected

## Profile

- `GET /profile` - public profile
- `PUT /profile` - update profile, protected

## Projects

- `GET /projects?search=&category=&technology=&page=&limit=` - public project listing
- `POST /projects` - create project, protected
- `PUT /projects/:id` - update project, protected
- `DELETE /projects/:id` - delete project, protected

## Skills

- `GET /skills` - public skills
- `POST /skills` - create skill, protected
- `PUT /skills/:id` - update skill, protected
- `DELETE /skills/:id` - delete skill, protected

## Messages

- `POST /messages` - contact form submission
- `GET /messages` - list messages, protected
- `PATCH /messages/:id/read` - mark read, protected
- `DELETE /messages/:id` - delete, protected

## Settings

- `GET /settings` - public settings
- `PUT /settings` - update settings, protected

## Resume

- `GET /resume` - returns profile, featured projects, and skills for PDF generation

## Uploads

- `POST /uploads` - protected image upload using multipart field `image`
