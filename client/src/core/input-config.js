// Shared tuning for the client pointer gestures (mouse, pen, touch)
const InputConfig = Object.freeze({

  // Pixels of pointer travel before a press becomes a drag rather than a click or hold
  "DRAG_THRESHOLD": 10,

  // Milliseconds a stationary touch or pen is held before the context menu opens
  "LONG_PRESS_DELAY": 500

});

export { InputConfig };
