import pg from "pg";

const { Pool } = pg;

function validateDatabaseConfig() {
    const requiredVariables = [
        "DB_HOST",
        "DB_PORT",
        "DB_NAME",
        "DB_USER",
        "DB_PASSWORD",
    ];

    const missingVariables = requiredVariables.filter((key) => {
        const value = process.env[key];
        return typeof value !== "string" || value.trim() === "";
    });

    if (missingVariables.length > 0) {
        throw new Error(
            `Database configuration error: Missing required environment variables: ${missingVariables.join(", ")}`
        );
    }

    const port = Number(process.env.DB_PORT);

    if (
        !/^\d+$/.test(process.env.DB_PORT) ||
        !Number.isInteger(port) ||
        port < 1 ||
        port > 65535
    ) {
        throw new Error(
            "Database configuration error: DB_PORT must be an integer between 1 and 65535."
        );
    }

    return {
        host: process.env.DB_HOST,
        port,
        database: process.env.DB_NAME,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
    };
}

// Validate configuration before creating the pool
const databaseConfig = validateDatabaseConfig();

// Create PostgreSQL connection pool
const pool = new Pool({
    ...databaseConfig,
    max: 10,
    idleTimeoutMillis: 30000,
    connectionTimeoutMillis: 5000,
});

// Handle unexpected pool errors
pool.on("error", (error) => {
    console.error("Unexpected PostgreSQL pool error:", error.message);
});

export default pool;