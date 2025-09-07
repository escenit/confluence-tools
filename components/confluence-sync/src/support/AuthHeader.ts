import { ConfluenceAuth } from "../confluence/CustomConfluenceClient.types";

export function authHeader(auth: ConfluenceAuth): string {
  if (!auth || typeof auth !== "object") {
    throw new Error("Authentication not provided");
  }

  const isBasic = (
    a: ConfluenceAuth,
  ): a is { basic: { email: string; apiToken: string } } =>
    "basic" in a &&
    typeof a.basic?.email === "string" &&
    typeof a.basic?.apiToken === "string";

  const isOAuth2 = (
    a: ConfluenceAuth,
  ): a is { oauth2: { accessToken: string } } =>
    "oauth2" in a && typeof a.oauth2?.accessToken === "string";

  const isJwt = (
    a: ConfluenceAuth,
  ): a is {
    jwt: { issuer: string; secret: string; expiryTimeSeconds?: number };
  } => "jwt" in a;

  if (isBasic(auth)) {
    const email = auth.basic.email.trim();
    const apiToken = auth.basic.apiToken.trim();
    if (!email || !apiToken) throw new Error("Invalid BASIC credentials");
    return (
      "Basic " + Buffer.from(`${email}:${apiToken}`, "utf8").toString("base64")
    );
  }

  if (isOAuth2(auth)) {
    const token = auth.oauth2.accessToken.trim();
    if (!token) throw new Error("Empty access token");
    return `Bearer ${token}`;
  }

  if (isJwt(auth)) {
    throw new Error(
      "JWT is not supported via a static Authorization header; generate the token per Atlassian docs and use it where applicable.",
    );
  }

  throw new Error("Unsupported authentication type");
}
