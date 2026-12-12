import { createPool, sql } from "slonik";
import { databaseUrl } from "./database.js";

// BEGIN (write your solution here)
export default async () => {
  const pool = await createPool(databaseUrl);
  const title = "Первая статья";
  const description = "Пример статьи, добавленной через Slonik";

  try {
    await pool.transaction(async (connection) => {
      await connection.query(sql.unsafe`
        CREATE TABLE IF NOT EXISTS articles (
          id SERIAL PRIMARY KEY,
          title VARCHAR(255),
          description VARCHAR(255)
        )
      `);

      await connection.query(sql.unsafe`
        INSERT INTO articles (title, description)
        VALUES (${title}, ${description})
      `);
    });
  } finally {
    await pool.end();
  }
};
// END
