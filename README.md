# Profile API

## Connect to MongoDB Atlas

1. Create a MongoDB Atlas cluster and database user.
2. In Atlas Network Access, allow the IP address of the machine running this API.
3. Copy the cluster connection string and put it in the project-root `.env` file:

   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/<database-name>?retryWrites=true&w=majority
   ```

   Replace the placeholders with your Atlas values. URL-encode special characters in the username or password. Keep `.env` private; it is excluded from Git.
4. Install dependencies and start the API:

   ```sh
   npm install
   npm run dev
   ```

The server connects to MongoDB before it starts listening. Order endpoints are available under `/api/orders`.
