class Place {
  constructor(location = '', landmarks = '', timeOfYear = '', notes = '') {
    this.location = location;
    this.landmarks = Array.isArray(landmarks) ? landmarks.slice() : [];
    this.timeOfYear = timeOfYear;
    this.notes = notes;
  }

  addLandmark(landmark) {
    if (!landmark) return;
    this.landmarks.push(landmark);
  }

  removeLandmark(landmark) {
    this.landmarks = this.landmarks.filter(l => l !== landmark);
  }

  updateTimeOfYear(newTime) {
    this.timeOfYear = newTime;
  }

  updateNotes(newNotes) {
    this.notes = newNotes;
  }

  getDetails() {
    return {
      location: this.location,
      landmarks: this.landmarks.slice(),
      timeOfYear: this.timeOfYear,
      notes: this.notes
    };
  }
}

module.exports = { Place };
console.log(Place
)

