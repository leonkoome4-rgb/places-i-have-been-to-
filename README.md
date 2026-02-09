# places-i-have-been-to-

This project tracks places you've been. It includes a `Place` business object
with properties like `location`, `landmarks`, `timeOfYear`, and `notes`.

Running tests

Install dev dependencies and run tests:

```bash
npm install
npm test
```

Tests included (TDD):

- `places.test.js` — tests for the `Place` class behavior

Sample tests (from `places.test.js`):

```js
const { Place } = require('./places');

describe('Place business logic', () => {
  test('creates a place with given properties', () => {
    const p = new Place('Paris', ['Eiffel Tower'], 'Summer', 'Brought my camera');
    expect(p.location).toBe('Paris');
    expect(p.landmarks).toEqual(['Eiffel Tower']);
  });
});
```

After tests pass, commit each passing change.
# places-i-have-been-to-