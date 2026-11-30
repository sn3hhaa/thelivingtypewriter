# Typecheck fix — `koiGeometry.ts` (attached). Copy verbatim except line 62:

`paint()` does not accept a `transparent` option (it sets transparency itself when opacity < 1). Remove `transparent` from that call. Nothing else changes.
