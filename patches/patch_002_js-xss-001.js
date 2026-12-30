# DOM XSS via innerHTML
# CWE-79 | Severity: HIGH
# File: Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js line 20

**Risk:** Setting innerHTML with user data allows script injection in other users' browsers.

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
