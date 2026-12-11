import { describe, it, expect, afterAll } from "@jest/globals";
import pool from "../../config/database";

describe("PostgreSQL Connection", () => {
    afterAll(async () => {
        await pool.end();
    });

    it("should connect to the correct database", async () => {
        const result = await pool.query(
            "SELECT current_database() AS database, current_user AS username"
        );

        expect(result.rows[0].database).toBe("event_booking_db");
        expect(result.rows[0].username).toBe("event_booking_user");
    });
});