// SPDX-FileCopyrightText: 2024 Telefónica Innovación Digital
// SPDX-License-Identifier: MIT

module.exports = {
  logLevel: "info",
  confluence: {
    url: "http://127.0.0.1:3100",
    authorization: {
      basic: {
        email: "foo@email.com",
        apiToken: "token",
      },
    },
    spaceKey: "foo-space-id",
    rootPageId: "foo-root-id",
    rootPageName: "foo-root-name",
  },
};
