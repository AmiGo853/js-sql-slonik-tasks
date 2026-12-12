import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

export default async (book) => {
  // BEGIN (write your solution here)
  const { title, author } = book;
  const pool = await createPool(databaseUrl);

  try {
    await pool.query(sql.unsafe`
      INSERT INTO books (title, author)
      VALUES (${title}, ${author})
    `);
  } finally {
    await pool.end();
  }
  // END
};
