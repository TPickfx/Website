// Builds the website into the "public" folder. Vercel runs this automatically on every deploy.
// It reads index.template.html + content.json + the images folder and writes public/index.html.
const fs = require("fs");
const path = require("path");

const root = __dirname;
const out = path.join(root, "public");

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });
fs.cpSync(path.join(root, "images"), path.join(out, "images"), { recursive: true });
fs.cpSync(path.join(root, "admin"), path.join(out, "admin"), { recursive: true });

const content = JSON.parse(fs.readFileSync(path.join(root, "content.json"), "utf8"));
let html = fs.readFileSync(path.join(root, "index.template.html"), "utf8");

// Map the original image ids to the files in /images
const map = {};
for (const f of fs.readdirSync(path.join(root, "images"))) {
  const m = f.match(/^([0-9a-f]{32})\.[a-z0-9]+$/i);
  if (m) map[m[1]] = "/images/" + f;
}

// Images written straight into the page (Before/After, The Process)
html = html.replace(/\/_blob\/([0-9a-f]{32})/g, (a, id) => map[id] || a);

// Put content.json into the page
const json = JSON.stringify(content).replace(/</g, "\\u003c");
html = html.replace(
  /(<script type="application\/json" id="site-data"[^>]*>)[\s\S]*?(<\/script>)/,
  (m, a, b) => a + json + b
);

// The old in-page editor is replaced by the /admin editor, so hide it here
const extra =
  "<style>.pw,.board{display:none!important}</style><script>window.IMGMAP=" +
  JSON.stringify(map) +
  ";</script>";
html = html.replace("</head>", () => extra + "</head>");

fs.writeFileSync(path.join(out, "index.html"), html);
console.log("Built public/index.html (" + Math.round(html.length / 1024) + " KB)");
