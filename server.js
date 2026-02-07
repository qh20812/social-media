const app = require('./src/app');
const port = process.env.PORT || 7862;

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});