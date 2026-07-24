import app from './app.ts';

const PORT = 3010;

app.listen(PORT, () => {
  console.log(`Acutis running on http://localhost:${PORT}`);
});
