import { createRouter } from "next-connect";
import migrationRunner from "node-pg-migrate";
import { resolve } from "node:path";
import database from "infra/database.js";
import controller from "infra/controller.js";

const router = createRouter();

router.get(getHandler).post(postHandler);

export default router.handler(controller.errorHandlers);

async function getHandler(request, response) {
  const pendingMigrations = await migrations({ dryRun: true });
  response.status(200).json(pendingMigrations);
}

async function postHandler(request, response) {
  const migratedMigrations = await migrations({
    dryRun: false,
  });

  const statusCode = migratedMigrations.length > 0 ? 201 : 200;
  response.status(statusCode).json(migratedMigrations);
}

async function migrations({ dryRun }) {
  let dbClient;

  try {
    dbClient = await database.getNewClient();

    const migrationOptions = {
      dbClient: dbClient,
      dryRun,
      dir: resolve("infra", "migrations"),
      direction: "up",
      verbose: true,
      migrationsTable: "pgmigrations",
    };

    const migrations = await migrationRunner(migrationOptions);
    return migrations;
  } finally {
    await dbClient?.end();
  }
}
