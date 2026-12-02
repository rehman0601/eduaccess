const { spawn } = require("child_process");
const http = require("http");

function waitForBackend(url, timeoutMs = 15000) {
  const start = Date.now();
  return new Promise((resolve, reject) => {
    function check() {
      const req = http.get(url, (res) => {
        res.resume();
        if (res.statusCode === 200) {
          resolve();
        } else if (Date.now() - start > timeoutMs) {
          reject(new Error(`Backend returned status ${res.statusCode}`));
        } else {
          setTimeout(check, 300);
        }
      });
      req.on("error", () => {
        if (Date.now() - start > timeoutMs) {
          reject(new Error("Timed out waiting for backend API"));
        } else {
          setTimeout(check, 300);
        }
      });
    }
    check();
  });
}

async function main() {
  const args = process.argv.slice(2);
  await waitForBackend("http://localhost:4000/api/health");

  const cleanEnv = { ...process.env };
  delete cleanEnv.ELECTRON_RUN_AS_NODE;

  const cypressBin = process.platform === "win32" ? "npx.cmd" : "npx";
  const child = spawn(cypressBin, ["cypress", ...args], {
    stdio: "inherit",
    env: cleanEnv
  });

  child.on("exit", (code) => {
    process.exit(code ?? 1);
  });
}

main().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
