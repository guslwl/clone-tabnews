import migrationRunner from "node-pg-migrate";
import { resolve } from "node:path";
import database from "infra/database.js";
import { ServiceError } from "infra/errors";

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
  } catch (error) {
    const serviceErrorObject = new ServiceError({
      cause: error,
      message: "Migrations unavailable",
    });

    console.error(serviceErrorObject);

    throw serviceErrorObject;
  } finally {
    await dbClient?.end();
  }
}

async function listPendingMigrations() {
  return migrations({ dryRun: true });
}

async function runPendingMigrations() {
  return migrations({ dryRun: false });
}

const migrator = {
  listPendingMigrations,
  runPendingMigrations,
};

export default migrator;
