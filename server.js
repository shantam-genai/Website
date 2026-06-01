import express from "express";
import authRoute from './Route/auth.route';

const { default: authRoute } = require('./Route/auth.route');
const app = express();
const port = 3000;

app.get('/', (req, res) => {
  res.send('Hello World!');

});
app.use("/auth",authRoute);
app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
  console.log("Hello World");
});

app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));