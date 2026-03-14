// Lambda handler for Next.js SSR
const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");

const dev = false;
const hostname = "0.0.0.0";
const port = parseInt(process.env.PORT || "3000", 10);

let app;

async function initialize() {
  if (!app) {
    app = next({ dev, hostname, port });
    await app.prepare();
  }
  return app;
}

exports.handler = async (event, context) => {
  try {
    const nextApp = await initialize();
    const handle = nextApp.getRequestHandler();

    const { path, httpMethod, headers, body } = event;
    const parsedUrl = parse(path, true);

    const req = {
      url: path,
      method: httpMethod,
      headers: headers,
    };

    const res = {
      statusCode: 200,
      headers: {},
      body: "",
    };

    // Invoke the Next.js handler
    await handle(req, res);

    return {
      statusCode: res.statusCode || 200,
      headers: res.headers,
      body: res.body,
    };
  } catch (error) {
    console.error("Error:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: error.message }),
    };
  }
};
