require("dotenv").config();

function mustGet(name) {
  const v = process.env[name];
  if (!v || !v.trim()) throw new Error(`Missing required env var: ${name}`);
  return v;
}

function resolveAuth() {
  const mode = (process.env.CONFLUENCE_AUTH_MODE || "basic").toLowerCase();

  switch (mode) {
    case "basic":
      return {
        basic: {
          email: mustGet("CONFLUENCE_EMAIL"),
          apiToken: mustGet("CONFLUENCE_API_TOKEN"),
        },
      };
    case "jwt":
      return {
        jwt: {
          issuer: mustGet("CONFLUENCE_JWT_ISSUER"),
          secret: mustGet("CONFLUENCE_JWT_SECRET"),
          expiryTimeSeconds: process.env.CONFLUENCE_JWT_EXP
            ? parseInt(process.env.CONFLUENCE_JWT_EXP, 10)
            : undefined,
        },
      };
    case "oauth2":
      return {
        oauth2: {
          accessToken: mustGet("CONFLUENCE_ACCESS_TOKEN"),
        },
      };
    default:
      throw new Error(`Unsupported CONFLUENCE_AUTH_MODE="${mode}"`);
  }
}

module.exports = {
  mode: "flat",
  docsDir: ".",
  filesPattern: "*(README.md|CHANGELOG.md)",
  filesMetadata: [
    {
      path: "README.md",
      title: "[Markdown Confluence Sync] TypeScript",
      id: mustGet("CONFLUENCE_README_ID"),
      sync: true,
    },
    {
      path: "CHANGELOG.md",
      title: "[Markdown Confluence Sync] [TypeScript] Releases",
      sync: true,
    },
  ],
  confluence: {
    url: mustGet("CONFLUENCE_URL"),
    authentication: resolveAuth(),
    spaceKey: mustGet("CONFLUENCE_SPACE_KEY"),
    rootPageId: mustGet("CONFLUENCE_ROOT_PAGE_ID"),
    rootPageName: "Cross",
  },
  logLevel: process.env.LOG_LEVEL || "debug",
};
