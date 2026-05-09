const request = require("supertest");
const app = require("../src/app");
const bcrypt = require("bcryptjs");
const User = require("../src/models/User");

jest.mock("../src/models/User");
jest.mock("bcryptjs");

beforeAll(() => {
  process.env.NODE_ENV = "test";
  process.env.JWT_SECRET = process.env.JWT_SECRET || "test_secret_key";
  process.env.JWT_EXPIRES_IN = "15m";
  process.env.REFRESH_TOKEN_EXPIRES_IN = "7d";
});

beforeEach(() => {
  jest.clearAllMocks();
});

describe("Auth API", () => {
  it("registers a new user", async () => {
    User.findOne.mockResolvedValue(null);
    bcrypt.hash.mockResolvedValue("hashed-password");

    const savedUser = {
      _id: "681d2ea4b5f5292a3f7e1001",
      name: "Test User",
      email: "test@example.com",
      refreshToken: null,
      save: jest.fn().mockResolvedValue(true),
    };
    User.create.mockResolvedValue(savedUser);

    const response = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "test@example.com",
      password: "secret123",
    });

    expect(response.statusCode).toBe(201);
    expect(response.body.token).toBeDefined();
    expect(response.body.refreshToken).toBeDefined();
    expect(response.body.user.email).toBe("test@example.com");
  });

  it("logs in existing user", async () => {
    bcrypt.compare.mockResolvedValue(true);

    User.findOne.mockResolvedValue({
      _id: "681d2ea4b5f5292a3f7e1002",
      name: "Test User",
      email: "login@example.com",
      password: "hashed-password",
      refreshToken: null,
      save: jest.fn().mockResolvedValue(true),
    });

    const response = await request(app).post("/api/auth/login").send({
      email: "login@example.com",
      password: "secret123",
    });

    expect(response.statusCode).toBe(200);
    expect(response.body.token).toBeDefined();
  });
});
