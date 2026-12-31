# eventlet

## 0.2.0

### Minor Changes

- c800dd4: Package entry points now use the package.json `exports` field (replacing `main`/`types`).
- c800dd4: Published packages now include source files and sourcemaps; test directories remain excluded.

### Patch Changes

- c4aef8d: Switch npm publishing from granular auth tokens to OIDC trusted publishing
- 47ad538: Eventlet now stores its listeners in a true private (#-prefixed) field, which hides the field from property enumeration, cloning, and serialization.

## 0.1.0

### Minor Changes

- 5d0823c: Initial release
