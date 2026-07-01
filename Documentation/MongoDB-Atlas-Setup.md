# MongoDB Atlas Setup

1. Create a MongoDB Atlas project.
2. Create a free or dedicated cluster.
3. Add a database user with read/write access.
4. Add your IP address to Network Access.
5. Copy the connection string.
6. Replace the username, password, and database name.
7. Store the string as `MONGO_URI` in `backend/.env`.

The portfolio, dashboard, contact messages, and resume all read from this one database.
