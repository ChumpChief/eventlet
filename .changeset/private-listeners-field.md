---
"eventlet": patch
---

Eventlet now stores its listeners in a true private (#-prefixed) field, which hides the field from property enumeration, cloning, and serialization.
