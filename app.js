(function () {
  "use strict";

  var storageKey = "immichframe-tizenbrew.serverUrl";
  var frame = document.getElementById("frame");
  var settings = document.getElementById("settings");
  var form = document.getElementById("settings-form");
  var urlInput = document.getElementById("server-url");
  var error = document.getElementById("error");
  var cancel = document.getElementById("cancel");
  var openDirectly = document.getElementById("open-directly");
  var settingsToggle = document.getElementById("settings-toggle");
  var hasServerUrl = false;

  function showSettings(focusInput) {
    settings.hidden = false;
    cancel.hidden = !hasServerUrl;
    openDirectly.hidden = !hasServerUrl;
    error.hidden = true;
    if (focusInput) {
      urlInput.focus();
    }
  }

  function hideSettings() {
    if (hasServerUrl) {
      settings.hidden = true;
    }
  }

  function normalizeUrl(value) {
    var url;

    try {
      url = new URL(value.trim());
    } catch (e) {
      throw new Error("Enter a complete URL, including http:// or https://.");
    }

    if (url.protocol !== "http:" && url.protocol !== "https:") {
      throw new Error("The server URL must start with http:// or https://.");
    }
    if (url.username || url.password) {
      throw new Error("Do not include a username or password in the URL.");
    }

    url.hash = "";
    return url.toString().replace(/\/$/, "");
  }

  function connect(value) {
    var serverUrl = normalizeUrl(value);
    window.localStorage.setItem(storageKey, serverUrl);
    hasServerUrl = true;
    frame.src = serverUrl;
    hideSettings();
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    try {
      connect(urlInput.value);
    } catch (e) {
      error.textContent = e.message;
      error.hidden = false;
    }
  });

  settingsToggle.addEventListener("click", function () {
    showSettings(true);
  });

  cancel.addEventListener("click", hideSettings);

  openDirectly.addEventListener("click", function () {
    if (frame.src) {
      window.location.assign(frame.src);
    }
  });

  window.addEventListener("keydown", function (event) {
    if (event.key === "ColorF0Red" || event.keyCode === 403) {
      event.preventDefault();
      if (settings.hidden) {
        showSettings(true);
      } else {
        hideSettings();
      }
    }
  });

  try {
    var savedUrl = window.localStorage.getItem(storageKey);
    if (savedUrl) {
      urlInput.value = savedUrl;
      connect(savedUrl);
    } else {
      showSettings(true);
    }
  } catch (e) {
    showSettings(true);
    error.textContent = "Could not load the saved server URL: " + e.message;
    error.hidden = false;
  }
})();
