const { Place } = require('./places');

describe('Place business logic', () => {
  test('creates a place with given properties', () => {
    const p = new Place('Paris', ['Eiffel Tower'], 'Summer', 'Brought my camera');
    expect(p.location).toBe('Paris');
    expect(p.landmarks).toEqual(['Eiffel Tower']);
    expect(p.timeOfYear).toBe('Summer');
    expect(p.notes).toBe('Brought my camera');
  });

  test('addLandmark adds a landmark to the list', () => {
    const p = new Place('Tokyo', [], 'Spring', 'Sushi everywhere');
    p.addLandmark('Shibuya Crossing');
    expect(p.landmarks).toContain('Shibuya Crossing');
  });

  test('removeLandmark removes an existing landmark', () => {
    const p = new Place('Rome', ['Colosseum', 'Vatican'], 'Autumn', 'Historic');
    p.removeLandmark('Vatican');
    expect(p.landmarks).toEqual(['Colosseum']);
  });

  test('updateTimeOfYear updates the timeOfYear property', () => {
    const p = new Place('Reykjavik', [], 'Winter', 'Cold');
    p.updateTimeOfYear('Summer');
    expect(p.timeOfYear).toBe('Summer');
  });

  test('updateNotes replaces notes text', () => {
    const p = new Place('Sydney', [], 'Spring', 'Opera House visit');
    p.updateNotes('Also saw the Harbour Bridge');
    expect(p.notes).toBe('Also saw the Harbour Bridge');
  });

  test('getDetails returns an object with all properties', () => {
    const p = new Place('Cairo', ['Pyramids'], 'Winter', 'Desert heat');
    const details = p.getDetails();
    expect(details).toEqual({
      location: 'Cairo',
      landmarks: ['Pyramids'],
      timeOfYear: 'Winter',
      notes: 'Desert heat'
    });
  });
});
