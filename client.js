/* Trello Power-Up connector. */
(function () {
  "use strict";

  var ICON_URL = new URL("./assets/icon-gray.svg", window.location.href).href;

  window.TrelloPowerUp.initialize({
    "card-back-section": function (t) {
      return {
        title: "AV Screen Information",
        icon: ICON_URL,
        content: {
          type: "iframe",
          url: t.signUrl("./section.html"),
          height: 560
        }
      };
    }
  });
}());
