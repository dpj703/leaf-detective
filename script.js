
// ==================================
// LEAF DETECTIVE
// SYMPTOM CHECKER
// ==================================

// ==================================
// RESET PLANT HABIT QUESTIONNAIRE
// ==================================

localStorage.removeItem('plantHabits');
localStorage.removeItem('habitsCompleted');

// STEP 1: Find HTML elements

const symptomCheckboxes = document.querySelectorAll(
  '.symptom-option input'
);

const selectedCount = document.getElementById('selected-count');

const analyzeButton = document.getElementById('analyze-button');

const resultsContainer = document.getElementById('results');


// STEP 2: Update selected symptom count

function updateSymptomCount() {

  const selectedSymptoms = document.querySelectorAll(
      '.symptom-option input:checked'
  );

  const count = selectedSymptoms.length;

  if (selectedCount) {
      selectedCount.textContent =
          count + (count === 1
              ? ' symptom selected'
              : ' symptoms selected');
  }
}


// STEP 3: Listen for checkbox changes

symptomCheckboxes.forEach(function(checkbox) {
  checkbox.addEventListener('change', updateSymptomCount);
});


// STEP 4: Plant problem rules

const plantRules = [

  {
      symptoms: ['yellow', 'wetSoil'],
      cause: 'Possible overwatering',
      explanation:
          'Yellowing leaves combined with soil that stays wet may indicate excess moisture around the roots.',
      actions: [
          'Check the soil before watering again.',
          'Make sure the pot has drainage holes.',
          'Allow excess water to drain away.'
      ]
  },

  {
      symptoms: ['brownEdges'],
      cause: 'Possible underwatering or dry conditions',
      explanation:
          'Brown or crispy leaf edges can occur when a plant does not receive enough moisture or experiences dry air.',
      actions: [
          'Check the soil moisture.',
          'Review your watering routine.',
          'Check whether the plant is exposed to very dry air.'
      ]
  },

  {
      symptoms: ['drooping', 'wetSoil'],
      cause: 'Possible root stress',
      explanation:
          'Drooping despite wet soil may suggest that the roots are struggling to function properly.',
      actions: [
          'Check that the pot drains properly.',
          'Avoid adding more water while the soil is soggy.',
          'Check for soft or damaged roots if the problem continues.'
      ]
  },

  {
      symptoms: ['slowGrowth'],
      cause: 'Possible insufficient light or growing conditions',
      explanation:
          'Slow growth can be associated with insufficient light, seasonal changes, or unsuitable growing conditions.',
      actions: [
          'Review how much light your plant receives.',
          'Check whether the plant is growing during its active season.',
          'Review soil and watering conditions.'
      ]
  },

  {
      symptoms: ['brownSpots'],
      cause: 'Possible leaf damage or disease',
      explanation:
          'Brown spots can have several causes, including fungal or bacterial leaf problems, pests, and environmental stress.',
      actions: [
          'Inspect the affected leaves.',
          'Avoid unnecessarily wetting the foliage.',
          'Check for pests and whether the spots are spreading.'
      ]
  },

  {
      symptoms: ['mushyStems'],
      cause: 'Possible stem or root rot',
      explanation:
          'Soft, mushy stems can be a warning sign of tissue damage or rot, sometimes associated with excessive moisture.',
      actions: [
          'Check the soil and drainage.',
          'Inspect the affected stem and roots.',
          'Avoid watering until you understand the moisture conditions.'
      ]
  },

  {
      symptoms: ['falling'],
      cause: 'Possible environmental stress',
      explanation:
          'Falling leaves can occur because of watering changes, temperature changes, insufficient light, or natural aging.',
      actions: [
          'Check whether the falling leaves are old or new.',
          'Review recent changes in the plant environment.',
          'Check soil moisture and light conditions.'
      ]
  }

];


// STEP 5: Analyze selected symptoms

function analyzeSymptoms() {

  const selectedSymptoms = Array.from(
      document.querySelectorAll(
          '.symptom-option input:checked'
      )
  ).map(function(checkbox) {
      return checkbox.value;
  });

  const personalizedResults = document.getElementById(
      'personalized-results'
  );

  if (selectedSymptoms.length === 0) {

      resultsContainer.innerHTML = `
          <p class="no-results">
              Please select at least one symptom.
          </p>
      `;

      personalizedResults.innerHTML = '';

      return;
  }

  resultsContainer.innerHTML = '';
  personalizedResults.innerHTML = '';

  let matchingRules = [];

  plantRules.forEach(function(rule) {

      const hasAllSymptoms = rule.symptoms.every(
          function(symptom) {
              return selectedSymptoms.includes(symptom);
          }
      );

      if (hasAllSymptoms) {
          matchingRules.push(rule);
      }

  });


  // Display symptom results

  if (matchingRules.length > 0) {

      matchingRules.forEach(function(rule) {

          const resultCard = document.createElement('div');

          resultCard.className = 'result-card';

          resultCard.innerHTML = `
              <h3>${rule.cause}</h3>

              <p><strong>Why this might be happening:</strong></p>

              <p>${rule.explanation}</p>

              <p><strong>What you can do:</strong></p>

              <ul>
                  ${rule.actions.map(function(action) {
                      return `<li>${action}</li>`;
                  }).join('')}
              </ul>
          `;

          resultsContainer.appendChild(resultCard);

      });

  } else {

      resultsContainer.innerHTML = `
          <p class="no-results">
              No direct symptom combination matched
              our current rules. Let's look at your
              plant care habits for more clues.
          </p>
      `;

  }


  // PERSONALIZED PLANT ANALYSIS

  function analyzePlantHabits(selectedSymptoms) {

      const savedData = localStorage.getItem('plantHabits');

      const habitsCompleted = localStorage.getItem(
          'habitsCompleted'
      );

      if (!savedData || habitsCompleted !== 'true') {

          personalizedResults.innerHTML = `
              <div class="result-card">
                  <h3>🌿 Let's learn more about your plant!</h3>
                  <p>
                      Please complete the Plant Habit Questionnaire
                      to receive personalized recommendations.
                  </p>
              </div>
          `;

          return;
      }

      const habits = JSON.parse(savedData);

      let recommendations = [];


      if (
          habits.watering === 'daily' &&
          habits.soil === 'soggy'
      ) {

          recommendations.push({
              cause: 'Possible overwatering',
              explanation:
                  'You reported watering every day and soil that is often soggy. This combination may indicate excess moisture around the roots.',
              action:
                  'Check the soil moisture and drainage before watering again.'
          });

      }


      if (
          habits.watering === 'frequent' &&
          habits.soil === 'soggy'
      ) {

          recommendations.push({
              cause: 'Possible excess soil moisture',
              explanation:
                  'Watering every few days while the soil remains soggy may keep the roots too wet.',
              action:
                  'Check how quickly your soil dries and whether the pot drains properly.'
          });

      }


      if (
          selectedSymptoms.includes('slowGrowth') &&
          (habits.sunlight === 'low' ||
           habits.sunlight === 'none')
      ) {

          recommendations.push({
              cause: 'Possible insufficient light',
              explanation:
                  'Your plant has slow growth and receives limited sunlight. This could be contributing to the problem.',
              action:
                  'Check your plant species light requirements and consider a brighter suitable location.'
          });

      }


      if (
          selectedSymptoms.includes('brownEdges') &&
          habits.soil === 'dry'
      ) {

          recommendations.push({
              cause: 'Possible moisture stress',
              explanation:
                  'Brown or crispy leaf edges combined with consistently dry soil may indicate insufficient moisture.',
              action:
                  'Monitor soil moisture and adjust watering to your plant species.'
          });

      }


      if (
          selectedSymptoms.includes('yellow') &&
          habits.soil === 'soggy'
      ) {

          recommendations.push({
              cause: 'Possible overwatering',
              explanation:
                  'Yellowing leaves combined with consistently soggy soil may indicate that the roots are receiving too much moisture.',
              action:
                  'Check drainage, allow excess water to escape and avoid watering again while the soil remains soggy.'
          });

      }


      if (recommendations.length === 0) {

          personalizedResults.innerHTML = `
              <div class="result-card">
                  <h3>🔎 No strong habit-related match found</h3>
                  <p>
                      Your current answers do not match
                      our personalized rules yet. Consider
                      checking your plant species and
                      growing conditions.
                  </p>
              </div>
          `;

          return;
      }


      personalizedResults.innerHTML = `
          <div class="result-card">

              <h3>🌱 Your Personalized Plant Findings</h3>

              ${recommendations.map(function(item) {

                  return `
                      <h3>${item.cause}</h3>
                      <p>${item.explanation}</p>
                      <p>
                          <strong>What to do:</strong>
                          ${item.action}
                      </p>
                  `;

              }).join('')}

          </div>
      `;

  }


  analyzePlantHabits(selectedSymptoms);


  resultsContainer.innerHTML += `
      <p class="no-results">
          These are possible explanations, not
          definitive diagnoses. Other factors,
          including plant species and environment,
          may also affect plant health.
      </p>
  `;

}


// STEP 6: Connect symptom checker button

if (analyzeButton) {
  analyzeButton.addEventListener('click', analyzeSymptoms);
}

console.log('Leaf Detective symptom checker is ready!');

// ==================================
// PLANT HABIT QUESTIONNAIRE
// ==================================

const habitForm = document.getElementById('habit-form');

const habitResults = document.getElementById('habit-results');


habitForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const habits = {

        watering: habitForm.elements['watering'].value,

        sunlight: habitForm.elements['sunlight'].value,

        soil: habitForm.elements['soil'].value,

        location: habitForm.elements['location'].value,

        fertilizer: habitForm.elements['fertilizer'].value

    };


    localStorage.setItem(
        'plantHabits',
        JSON.stringify(habits)
    );

    localStorage.setItem('habitsCompleted', 'true');


    habitResults.innerHTML = `
        <div class="result-card">

            <h3>🌿 Your plant habits have been saved!</h3>

            <p><strong>Watering:</strong> ${habits.watering}</p>

            <p><strong>Sunlight:</strong> ${habits.sunlight}</p>

            <p><strong>Soil:</strong> ${habits.soil}</p>

            <p><strong>Location:</strong> ${habits.location}</p>

            <p><strong>Fertilizer:</strong> ${habits.fertilizer}</p>

        </div>
    `;

});


// ==================================
// MY PLANT COLLECTION
// ==================================

const plantForm = document.getElementById('plant-form');

const plantList = document.getElementById('plant-list');

const plantNameInput = document.getElementById('plant-name');

const plantTypeInput = document.getElementById('plant-type');


let plants = JSON.parse(
    localStorage.getItem('myPlants')
) || [];


// Display plants

function displayPlants() {

    plantList.innerHTML = '';

    if (plants.length === 0) {

        plantList.innerHTML = `
            <p>You haven't added any plants yet. 🌱</p>
        `;

        return;
    }

    plants.forEach(function(plant) {

        const plantCard = document.createElement('div');

        plantCard.className = 'plant-card';

        plantCard.innerHTML = `
            <div class="plant-illustration">
                ${plant.emoji}
            </div>

            <h3>${plant.name}</h3>

            <p>${plant.type}</p>

            <button
                type="button"
                class="delete-plant"
                data-id="${plant.id}"
            >
                Remove Plant
            </button>
        `;

        plantList.appendChild(plantCard);

    });

}


// Add a new plant

plantForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const name = plantNameInput.value.trim();

    const type = plantTypeInput.value;

    if (!name || !type) {
        return;
    }

    const emoji = type.split(' ')[0];

    const newPlant = {

        id: Date.now(),

        name: name,

        type: type,

        emoji: emoji

    };

    plants.push(newPlant);

    localStorage.setItem(
        'myPlants',
        JSON.stringify(plants)
    );

    displayPlants();

    updateJournalPlants();

    updateRecoveryPlants();

    plantForm.reset();

});


// Remove a plant

plantList.addEventListener('click', function(event) {

    const button = event.target.closest('.delete-plant');

    if (!button) {
        return;
    }

    const plantId = Number(button.dataset.id);

    plants = plants.filter(function(plant) {
        return plant.id !== plantId;
    });

    localStorage.setItem(
        'myPlants',
        JSON.stringify(plants)
    );

    displayPlants();

    updateJournalPlants();

    updateRecoveryPlants();

});


// Display plants when page loads

displayPlants();


// ==================================
// CARE JOURNAL
// ==================================

const journalForm = document.getElementById('journal-form');

const journalPlant = document.getElementById('journal-plant');

const journalType = document.getElementById('journal-type');

const journalNote = document.getElementById('journal-note');

const journalEntries = document.getElementById('journal-entries');


let entries = JSON.parse(
    localStorage.getItem('journalEntries')
) || [];


// Populate plant selection

function updateJournalPlants() {

    journalPlant.innerHTML = `
        <option value="">Choose a plant</option>
    `;

    plants.forEach(function(plant) {

        const option = document.createElement('option');

        option.value = plant.id;

        option.textContent = plant.name;

        journalPlant.appendChild(option);

    });

}


// Display journal entries

function displayJournalEntries() {

    journalEntries.innerHTML = '';

    if (entries.length === 0) {

        journalEntries.innerHTML = `
            <p>No journal entries yet. Start recording your plant's journey! 🌱</p>
        `;

        return;
    }

    const sortedEntries = [...entries].reverse();

    sortedEntries.forEach(function(entry) {

        const entryCard = document.createElement('div');

        entryCard.className = 'journal-entry';

        entryCard.innerHTML = `
            <h4>${entry.type}</h4>

            <p><strong>${entry.plantName}</strong></p>

            <p>${entry.note}</p>

            <p><small>${entry.date}</small></p>

            <button
                type="button"
                class="delete-entry"
                data-id="${entry.id}"
            >
                Delete Entry
            </button>
        `;

        journalEntries.appendChild(entryCard);

    });

}


// Save a new journal entry

journalForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const selectedPlant = plants.find(function(plant) {

        return plant.id === Number(journalPlant.value);

    });

    if (!selectedPlant) {
        return;
    }

    const newEntry = {

        id: Date.now(),

        plantId: selectedPlant.id,

        plantName: selectedPlant.name,

        type: journalType.value,

        note: journalNote.value.trim(),

        date: new Date().toLocaleDateString()

    };

    entries.push(newEntry);

    localStorage.setItem(
        'journalEntries',
        JSON.stringify(entries)
    );

    displayJournalEntries();

    journalForm.reset();

});


// Delete journal entries

journalEntries.addEventListener('click', function(event) {

    const button = event.target.closest('.delete-entry');

    if (!button) {
        return;
    }

    const entryId = Number(button.dataset.id);

    entries = entries.filter(function(entry) {

        return entry.id !== entryId;

    });

    localStorage.setItem(
        'journalEntries',
        JSON.stringify(entries)
    );

    displayJournalEntries();

});


// Load journal information

updateJournalPlants();

displayJournalEntries();


// ==================================
// PLANT RECOVERY JOURNEY
// ==================================

const recoveryForm = document.getElementById('recovery-form');

const recoveryPlant = document.getElementById('recovery-plant');

const recoveryIssue = document.getElementById('recovery-issue');

const recoveryList = document.getElementById('recovery-list');


let recoveryJourneys = JSON.parse(
    localStorage.getItem('recoveryJourneys')
) || [];


// Populate plant dropdown

function updateRecoveryPlants() {

    recoveryPlant.innerHTML = `
        <option value="">Choose a plant</option>
    `;

    plants.forEach(function(plant) {

        const option = document.createElement('option');

        option.value = plant.id;

        option.textContent = plant.name;

        recoveryPlant.appendChild(option);

    });

}


// Display recovery journeys and timeline

function displayRecoveryJourneys() {

    recoveryList.innerHTML = '';

    if (recoveryJourneys.length === 0) {

        recoveryList.innerHTML = `
            <p>No recovery journeys yet. Start one for a plant that needs extra care! 🌱</p>
        `;

        return;
    }

    recoveryJourneys.forEach(function(journey) {

        const card = document.createElement('div');

        card.className = 'recovery-card';


        // Recovery timeline

        const updates = journey.updates.map(function(update) {

            return `
                <div class="timeline-item">

                    <div class="timeline-dot"></div>

                    <div class="timeline-content">

                        <p class="timeline-date">
                            ${update.date}
                        </p>

                        <h4>${update.status}</h4>

                        <p>${update.note}</p>

                    </div>

                </div>
            `;

        }).join('');


        card.innerHTML = `

            <h4>🌿 ${journey.plantName}</h4>

            <p><strong>Issue:</strong> ${journey.issue}</p>

            <p><strong>Status:</strong> ${journey.status}</p>

            <p><strong>Started:</strong> ${journey.startDate}</p>


            <h4>🌱 Recovery Timeline</h4>

            <div class="recovery-timeline">

                ${updates || '<p>No updates recorded yet.</p>'}

            </div>


            ${journey.status !== 'Completed' ? `

                <select
                    class="recovery-status"
                    aria-label="Select recovery status"
                >

                    <option value="Improving">Improving</option>

                    <option value="Unchanged">Unchanged</option>

                    <option value="Worsening">Worsening</option>

                </select>


                <textarea
                    class="recovery-note"
                    placeholder="Describe how your plant is doing..."
                    rows="4"
                    aria-label="Describe recovery progress"
                ></textarea>


                <button
                    type="button"
                    class="save-progress"
                    data-id="${journey.id}"
                >
                    Save Update
                </button>


                <button
                    type="button"
                    class="finish-recovery"
                    data-id="${journey.id}"
                >
                    Complete Journey
                </button>

            ` : `

                <p>🎉 This recovery journey is complete!</p>

            `}


            <button
                type="button"
                class="delete-recovery"
                data-id="${journey.id}"
            >
                Delete Journey
            </button>

        `;

        recoveryList.appendChild(card);

    });

}


// Start a recovery journey

recoveryForm.addEventListener('submit', function(event) {

    event.preventDefault();

    const selectedPlant = plants.find(function(plant) {

        return plant.id === Number(recoveryPlant.value);

    });

    if (!selectedPlant) {

        alert('Please choose a plant first.');

        return;
    }

    const issue = recoveryIssue.value.trim();

    if (!issue) {

        alert('Please describe the plant problem.');

        return;
    }

    const newJourney = {

        id: Date.now(),

        plantId: selectedPlant.id,

        plantName: selectedPlant.name,

        issue: issue,

        status: 'Monitoring',

        startDate: new Date().toLocaleDateString(),

        updates: []

    };

    recoveryJourneys.push(newJourney);

    localStorage.setItem(
        'recoveryJourneys',
        JSON.stringify(recoveryJourneys)
    );

    displayRecoveryJourneys();

    recoveryForm.reset();

});


// Recovery journey button actions

recoveryList.addEventListener('click', function(event) {

    // Only respond to button clicks.
    // Do not rebuild the card when clicking inputs.

    const button = event.target.closest('button');

    if (!button || !recoveryList.contains(button)) {
        return;
    }

    const journeyId = Number(button.dataset.id);


    // DELETE JOURNEY

    if (button.classList.contains('delete-recovery')) {

        const confirmDelete = confirm(
            'Are you sure you want to delete this recovery journey?'
        );

        if (!confirmDelete) {
            return;
        }

        recoveryJourneys = recoveryJourneys.filter(function(journey) {

            return journey.id !== journeyId;

        });

        localStorage.setItem(
            'recoveryJourneys',
            JSON.stringify(recoveryJourneys)
        );

        displayRecoveryJourneys();

        return;

    }


    // SAVE PROGRESS UPDATE

    if (button.classList.contains('save-progress')) {

        const card = button.closest('.recovery-card');

        const journey = recoveryJourneys.find(function(item) {

            return item.id === journeyId;

        });

        if (!journey) {
            return;
        }

        const status = card.querySelector('.recovery-status').value;

        const note = card.querySelector('.recovery-note').value.trim();

        if (!note) {

            alert('Please write a progress update first.');

            return;
        }

        journey.status = status;

        journey.updates.push({

            date: new Date().toLocaleDateString(),

            status: status,

            note: note

        });

    }


    // COMPLETE JOURNEY

    else if (button.classList.contains('finish-recovery')) {

        const journey = recoveryJourneys.find(function(item) {

            return item.id === journeyId;

        });

        if (!journey) {
            return;
        }

        journey.status = 'Completed';

    }

    else {

        return;

    }


    // SAVE UPDATED JOURNEYS

    localStorage.setItem(
        'recoveryJourneys',
        JSON.stringify(recoveryJourneys)
    );

    displayRecoveryJourneys();

});


// Load saved recovery journeys

updateRecoveryPlants();

displayRecoveryJourneys();


// ==================================
// LEAF DETECTIVE READY
// ==================================

console.log('🌿 Leaf Detective is ready!');
