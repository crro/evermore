import db from './db';

export function getStories() {
  const stmt = db.prepare(
    `SELECT id, author, title, content, created_at AS createdAt
     FROM stories
     ORDER BY created_at DESC`
  );
  return stmt.all();
}

export function getRecipes() {
  const stmt = db.prepare(
    `SELECT id, author, title, ingredients, instructions, created_at AS createdAt
     FROM recipes
     ORDER BY created_at DESC`
  );
  return stmt.all();
}

export function createStory({ author, title, content }) {
  const stmt = db.prepare(
    `INSERT INTO stories (author, title, content)
     VALUES (@author, @title, @content)`
  );
  stmt.run({
    author: author || null,
    title: title || null,
    content,
  });
}

export function createRecipe({ author, title, ingredients, instructions }) {
  const stmt = db.prepare(
    `INSERT INTO recipes (author, title, ingredients, instructions)
     VALUES (@author, @title, @ingredients, @instructions)`
  );
  stmt.run({
    author: author || null,
    title,
    ingredients,
    instructions,
  });
}
