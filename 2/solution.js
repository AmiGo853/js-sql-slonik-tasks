import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async (articles) => {
  if (articles.length === 0) {
    return [];
  }

  const pool = await createPool(databaseUrl);

  try {
    return await pool.transaction(async (connection) => {
      const ids = [];

      for (const { title, description } of articles) {
        const id = await connection.oneFirst(sql.unsafe`
          INSERT INTO articles (title, description)
          VALUES (${title}, ${description})
          RETURNING id
        `);
        ids.push(id);
      }

      return ids;
    });
  } finally {
    await pool.end();
  }
};
// END
