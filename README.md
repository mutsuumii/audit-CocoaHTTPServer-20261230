# Security audit: robbiehanson/CocoaHTTPServer

Date: 2026-12-30 | Auditor: [mutsuumii](https://github.com/mutsuumii)

## Summary

Found 6 issue(s): 2 critical, 4 high.

## Findings

### 1. [HIGH] DOM XSS via innerHTML

**CWE-79** | `Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js` line 7

Setting innerHTML with user data allows script injection in other users' browsers.

```
document.getElementById('updateme').innerHTML = "connecting to websocket";
```

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
---

### 2. [HIGH] DOM XSS via innerHTML

**CWE-79** | `Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js` line 20

Setting innerHTML with user data allows script injection in other users' browsers.

```
document.getElementById('updateme').innerHTML = "websocket is open";
```

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
---

### 3. [HIGH] DOM XSS via innerHTML

**CWE-79** | `Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js` line 26

Setting innerHTML with user data allows script injection in other users' browsers.

```
document.getElementById('updateme').innerHTML = evt.data;
```

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
---

### 4. [HIGH] DOM XSS via innerHTML

**CWE-79** | `Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js` line 30

Setting innerHTML with user data allows script injection in other users' browsers.

```
document.getElementById('updateme').innerHTML = "websocket is closed";
```

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
---

### 5. [CRITICAL] Code injection via eval()

**CWE-95** | `Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js` line 22

eval() with dynamic input runs arbitrary JavaScript.

```
t=setTimeout("SendMessage()",1000);
```

**Fix:** Use JSON.parse() for data. Pass function references, not strings, to setTimeout.
---

### 6. [CRITICAL] Code injection via eval()

**CWE-95** | `Samples/SecureWebSocketServer/SecureWebSocketServer/Web/WebSocketTest2.js` line 50

eval() with dynamic input runs arbitrary JavaScript.

```
t=setTimeout("SendMessage()",1000);
```

**Fix:** Use JSON.parse() for data. Pass function references, not strings, to setTimeout.
---
