/* Card-back section UI. Saves one shared object to the current Trello card. */
(function () {
  "use strict";

  var t = window.TrelloPowerUp.iframe();
  var STORAGE_KEY = "avScreenInformation";
  var form = document.getElementById("info-form");
  var saveButton = document.getElementById("save-button");
  var status = document.getElementById("status");
  var fields = [
    ["screenid", ""],
    ["floorImage", "floor-image"],
    ["trussImage", "truss-image"],
	["floorFrame", "floor-frame"],
	["trussFrame", "truss-frame"],
	["framecl", "frame-CL"],
	["frameeot", "frame-eot"],
	["imageLens", "image-lens"]
  ];

  function setStatus(message, state) {
    status.textContent = message || "";
    status.dataset.state = state || "";
  }

  function populate(data) {
    data = data || {};
    fields.forEach(function (pair) {
      var value = data[pair[0]];
      document.getElementById(pair[1]).value =
        typeof value === "string" ? value : "";
    });
  }

  function readForm() {
    var result = {};
    fields.forEach(function (pair) {
      result[pair[0]] = document.getElementById(pair[1]).value;
    });
    return result;
  }

  function load() {
    setStatus("Loading…");
    return t.get("card", "shared", STORAGE_KEY, {})
      .then(function (data) {
        populate(data);
        setStatus("Loaded", "success");
      })
      .catch(function (error) {
        console.error("Could not load card information:", error);
        setStatus("Could not load saved information. Reload the card to try again.", "error");
      });
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    saveButton.disabled = true;
    setStatus("Saving…");

    // Store the complete form in one write to reduce shared-data write collisions.
    return t.set("card", "shared", STORAGE_KEY, readForm())
      .then(function () {
        setStatus("Saved and shared with the board", "success");
      })
      .catch(function (error) {
        console.error("Could not save card information:", error);
        setStatus("Save failed. Check your Trello permissions and try again.", "error");
      })
      .finally(function () {
        saveButton.disabled = false;
      });
  });

  t.render(function () {
    return load().then(function () {
      return t.sizeTo("#screen-info").done();
    });
  });
}());
