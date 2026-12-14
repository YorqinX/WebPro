(function () {
  "use strict";
  // Address of the deployed Node.js server (node-lab). Leave empty until it is deployed.
  var NODE_API = "https://node-lab-0mcu.onrender.com";

  var out = document.getElementById("node-out");
  var nameInput = document.getElementById("node-name");
  var gradesLink = document.getElementById("node-grades-link");
  if (!out) return;
  if (NODE_API) gradesLink.href = NODE_API + "/grades";

  function show(text) { out.textContent = text; }

  function call(kind) {
    if (!NODE_API) {
      show("The Node.js server is not running online yet.\nRun it locally with: npm start (in the node-lab repo), then open http://localhost:3000");
      return;
    }
    var name = nameInput.value.trim() || "stranger";
    var url, options = {};
    if (kind === "greet") {
      url = NODE_API + "/greet?name=" + encodeURIComponent(name);
    } else if (kind === "echo") {
      url = NODE_API + "/echo";
      options = { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: name, from: "my portfolio" }) };
    } else {
      url = NODE_API + "/api/students";
    }
    show("Waiting for the server…");
    fetch(url, options)
      .then(function (r) { return r.json().then(function (d) { return { status: r.status, data: d }; }); })
      .then(function (r) { show("HTTP " + r.status + "\n" + JSON.stringify(r.data, null, 2)); })
      .catch(function () { show("Could not reach the server. It may be starting up; try again in a minute."); });
  }

  document.querySelectorAll("[data-call]").forEach(function (b) {
    b.addEventListener("click", function () { call(b.getAttribute("data-call")); });
  });
})();
