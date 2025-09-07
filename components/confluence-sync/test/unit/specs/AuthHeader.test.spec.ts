import { authHeader } from "@src/support/AuthHeader";
import { ConfluenceAuth } from "@src/confluence/CustomConfluenceClient.types";

describe("authHeader", () => {
  it("throws when auth is not provided or not an object", () => {
    // @ts-expect-error intentional bad inputs
    expect(() => authHeader(undefined)).toThrow("Authentication not provided");
    // @ts-expect-error intentional bad inputs
    expect(() => authHeader(null)).toThrow("Authentication not provided");
    // @ts-expect-error intentional bad inputs
    expect(() => authHeader(123)).toThrow("Authentication not provided");
  });

  it("builds Basic header", () => {
    const h = authHeader({ basic: { email: "user@x.com", apiToken: "tok" } });

    expect(h).toBe(
      "Basic " + Buffer.from("user@x.com:tok", "utf8").toString("base64"),
    );
  });

  it("trims Basic credentials", () => {
    const h = authHeader({
      basic: { email: " user@x.com ", apiToken: " tok " },
    });

    expect(h).toBe(
      "Basic " + Buffer.from("user@x.com:tok", "utf8").toString("base64"),
    );
  });

  it("throws on invalid Basic", () => {
    expect(() => authHeader({ basic: { email: "", apiToken: "" } })).toThrow(
      "Invalid BASIC credentials",
    );
  });

  it("builds Bearer header", () => {
    const h = authHeader({ oauth2: { accessToken: "AT123" } });

    expect(h).toBe("Bearer AT123");
  });

  it("throws on empty Bearer", () => {
    expect(() => authHeader({ oauth2: { accessToken: "  " } })).toThrow(
      "Empty access token",
    );
  });

  it("rejects JWT static usage", () => {
    expect(() => authHeader({ jwt: { issuer: "i", secret: "s" } })).toThrow(
      "JWT is not supported",
    );
  });

  it("throws on unsupported", () => {
    expect(() => authHeader({} as ConfluenceAuth)).toThrow(
      "Unsupported authentication type",
    );
  });
});
