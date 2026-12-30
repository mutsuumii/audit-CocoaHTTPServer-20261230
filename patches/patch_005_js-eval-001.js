# Code injection via eval()
# CWE-95 | Severity: CRITICAL
# File: Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js line 22

**Risk:** eval() with dynamic input runs arbitrary JavaScript.

**Fix:** Use JSON.parse() for data. Pass function references, not strings, to setTimeout.
