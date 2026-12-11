import request from "supertest";
import { describe, it, expect } from "@jest/globals";
import app from "../../src/app.js";

describe("GET /api/health", () => {
    it("should return 200 and API health status", async () => {
        const response = await request(app).get("/api/health");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            success: true,
            message: "Event Booking Platform API is running",
        });
    });
});