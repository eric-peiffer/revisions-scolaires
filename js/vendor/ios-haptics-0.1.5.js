// Runtime source of ios-haptics 0.1.5, with TypeScript-only declarations removed.
// https://github.com/tijnjh/ios-haptics/blob/f5272ef943a42c107bb80abf4a5d6ffd9367af21/src/index.ts
// MIT License Copyright (c) 2025 tijn
//
// Permission is hereby granted, free of
// charge, to any person obtaining a copy of this software and associated
// documentation files (the "Software"), to deal in the Software without
// restriction, including without limitation the rights to use, copy, modify, merge,
// publish, distribute, sublicense, and/or sell copies of the Software, and to
// permit persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice
// (including the next paragraph) shall be included in all copies or substantial
// portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF
// ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO
// EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR
// OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
// FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
// THE SOFTWARE.

export const supportsHaptics =
  typeof window === "undefined" || typeof window.matchMedia !== "function"
    ? false
    : window.matchMedia("(pointer: coarse)").matches;

function _haptic() {
  try {
    if (navigator.vibrate) {
      navigator.vibrate(50);
      return;
    }

    if (!supportsHaptics) return;

    const labelEl = document.createElement("label");
    labelEl.ariaHidden = "true";
    labelEl.style.display = "none";

    const inputEl = document.createElement("input");
    inputEl.type = "checkbox";
    inputEl.setAttribute("switch", "");
    labelEl.appendChild(inputEl);

    document.head.appendChild(labelEl);
    labelEl.click();
    document.head.removeChild(labelEl);
  } catch {
    // do nothing
  }
}

_haptic.confirm = () => {
  if (navigator.vibrate) {
    navigator.vibrate([50, 70, 50]);
    return;
  }

  _haptic();
  setTimeout(() => _haptic(), 120);
};

_haptic.error = () => {
  if (navigator.vibrate) {
    navigator.vibrate([50, 70, 50, 70, 50]);
    return;
  }

  _haptic();
  setTimeout(() => _haptic(), 120);
  setTimeout(() => _haptic(), 240);
};

const __haptic = _haptic;

export { __haptic as haptic };
