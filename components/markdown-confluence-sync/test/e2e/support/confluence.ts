// SPDX-FileCopyrightText: 2024 Telefónica Innovación Digital
// SPDX-License-Identifier: Apache-2.0

import { ConfluenceClient } from "confluence.js";

const README_PAGE_ID = process.env.CONFLUENCE_ROOT_PAGE_ID as string;

/**
 * Create a new Confluence client instance.
 * @returns New Confluence client
 */
function createConfluenceClient() {
  const authMode = process.env.CONFLUENCE_AUTH_MODE?.toLowerCase() || "basic";

  let authentication;

  switch (authMode) {
    case "basic":
      authentication = {
        basic: {
          email: process.env.CONFLUENCE_EMAIL as string,
          apiToken: process.env.CONFLUENCE_API_TOKEN as string,
        },
      };
      break;
    case "jwt":
      authentication = {
        jwt: {
          issuer: process.env.CONFLUENCE_JWT_ISSUER as string,
          secret: process.env.CONFLUENCE_JWT_SECRET as string,
          expiryTimeSeconds: process.env.CONFLUENCE_JWT_EXP
            ? parseInt(process.env.CONFLUENCE_JWT_EXP)
            : undefined,
        },
      };
      break;

    default:
      throw new Error(`Unsupported authentication mode: ${authMode}`);
  }

  return new ConfluenceClient({
    host: process.env.CONFLUENCE_URL as string,
    authentication,
    apiPrefix: "/rest/",
  });
}

/**
 * Returns the content of a Confluence page by its ID.
 * @param id Id of the page to get the content from
 * @returns Content of the page
 */
async function getPageContent(id: string) {
  const client = createConfluenceClient();
  return await client.content.getContentById({
    id,
    expand: ["body.view", "children.page"],
  });
}

/**
 * Returns the confluence content properties of the README page
 */
async function getReadmePageContent() {
  return getPageContent(README_PAGE_ID);
}

/**
 * Returns the Confluence children of the README page
 */
export async function getReadmePageChildren() {
  const content = await getReadmePageContent();
  return content.children?.page?.results;
}

/**
 * Returns the confluence content properties of the CHANGELOG page
 */
async function getChangelogPageContent() {
  const readmeChildren = await getReadmePageChildren();
  const changelogId = readmeChildren ? readmeChildren[0]?.id : undefined;

  if (!changelogId) {
    throw new Error("Readme page does not have any children");
  }

  const changelogContent = await getPageContent(changelogId);

  return changelogContent;
}

/**
 * Returns the body of the CHANGELOG page
 */
export async function getChangelogPageBody() {
  const content = await getChangelogPageContent();
  return content.body?.view?.value;
}

/**
 * Returns the title of the CHANGELOG page
 */
export async function getChangelogPageTitle() {
  const content = await getChangelogPageContent();
  return content.title;
}

/**
 * Returns the title of the README page
 */
export async function getReadmePageTitle() {
  const content = await getReadmePageContent();
  return content.title;
}
