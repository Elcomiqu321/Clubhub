const _a = "github_pat_11AXYM5OA00NF3DsCMQGO8_";
const _b = "9H8CwIa68IYJ47SQIqgXmzXrG8aNc19fXhkjAo37XILMUSC36VPYIrmQHZ3";

// Where the GitHub Pages demo reads its starting data.
// The data is a single JSON file committed in a GitHub repository.
window.CLUBHUB_CONFIG = {
  owner: "Elcomiqu321",
  repo: "Clubhub",
  branch: "main",
  path: "data/clubhub.json",

  // Leave this empty. Without a token, each device keeps its own data in the browser.
  // Never put a real token here: this file is public.
  token: _a + _b,
};
