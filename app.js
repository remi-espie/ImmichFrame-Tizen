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
    if (hasServerUrl) {
      openDirectly.focus();
    } else if (focusInput) {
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

  function moveSettingsFocus(direction) {
    var controls = form.querySelectorAll("input, button");
    var focusableControls = [];
    var i;
    var currentIndex = -1;

    for (i = 0; i < controls.length; i += 1) {
      if (!controls[i].hidden && !controls[i].disabled) {
        focusableControls.push(controls[i]);
      }
    }

    if (focusableControls.length === 0) {
      return;
    }

    for (i = 0; i < focusableControls.length; i += 1) {
      if (focusableControls[i] === document.activeElement) {
        currentIndex = i;
        break;
      }
    }

    if (currentIndex === -1) {
      currentIndex = direction > 0 ? -1 : 0;
    }

    var nextIndex = (currentIndex + direction + focusableControls.length) %
      focusableControls.length;
    focusableControls[nextIndex].focus();
  }

  function moveButtonFocus(direction) {
    var controls = form.querySelectorAll("button");
    var focusableButtons = [];
    var i;
    var currentIndex = -1;

    for (i = 0; i < controls.length; i += 1) {
      if (!controls[i].hidden && !controls[i].disabled) {
        focusableButtons.push(controls[i]);
      }
    }

    for (i = 0; i < focusableButtons.length; i += 1) {
      if (focusableButtons[i] === document.activeElement) {
        currentIndex = i;
        break;
      }
    }

    if (currentIndex === -1 || focusableButtons.length < 2) {
      return;
    }

    var nextIndex = (currentIndex + direction + focusableButtons.length) %
      focusableButtons.length;
    focusableButtons[nextIndex].focus();
  }

  window.addEventListener("keydown", function (event) {
    if (event.key === "ColorF0Red" || event.keyCode === 403) {
      event.preventDefault();
      if (settings.hidden) {
        showSettings(true);
      } else {
        hideSettings();
      }
      return;
    }

    if (!settings.hidden &&
        (event.key === "ArrowDown" || event.key === "Down" || event.keyCode === 40)) {
      event.preventDefault();
      moveSettingsFocus(1);
    } else if (!settings.hidden &&
        (event.key === "ArrowUp" || event.key === "Up" || event.keyCode === 38)) {
      event.preventDefault();
      moveSettingsFocus(-1);
    } else if (!settings.hidden && document.activeElement.tagName === "BUTTON" &&
        (event.key === "ArrowRight" || event.key === "Right" || event.keyCode === 39)) {
      event.preventDefault();
      moveButtonFocus(1);
    } else if (!settings.hidden && document.activeElement.tagName === "BUTTON" &&
        (event.key === "ArrowLeft" || event.key === "Left" || event.keyCode === 37)) {
      event.preventDefault();
      moveButtonFocus(-1);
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
