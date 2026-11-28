# Assignment Tracker

Assignment Tracker is an INFR 3120 web app that helps students keep track of course deadlines. You can add, view, edit, and delete assignments. Each assignment has a title, course, and due date. The table shows the earliest due dates first and asks for confirmation before deleting a record.

## Run Locally

1. Open the project folder and run `npm install`.
2. Create a `.env` file beside `app.js` and add your MongoDB Atlas connection string.

   ```env
   MONGODB_URI=<your MongoDB Atlas connection string>
   ```

3. Run `npm start`. If you have nodemon installed, you can run `nodemon ./bin/www` to restart the app automatically when you save changes.
4. Open `http://localhost:3000` and click **View Assignments**.

The app uses the `assignments` collection in the `assignment-tracker` database. The `.gitignore` file keeps `.env` and `node_modules/` out of Git.

## Deployment

The app is hosted on Render. The `MONGODB_URI` environment variable is set in the Render dashboard.

- Live site: `https://assignment-3-uv15.onrender.com/`
- GitHub repo: `https://github.com/Skapsad/Assignment-3`
- Build command: `npm install`
- Start command: `npm start`

## Built With

- Node.js and Express for the server and routes
- EJS for the pages and shared header and footer
- MongoDB Atlas and Mongoose for storing assignments
- Bootstrap 5.3.3 for the navbar, form, table, and footer

## Stylesheet Credit

The shared header loads Bootstrap 5.3.3 from jsDelivr.

`https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css`