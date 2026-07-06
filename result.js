document.addEventListener('DOMContentLoaded', function () {

  // Read the text string we saved earlier in localStorage from script.js.
  const raw = localStorage.getItem('studentData');

  // Grab references to the two containers declared in result.html.
  const mount = document.getElementById('cardMount');
  const emptyState = document.getElementById('emptyState');

  // If nothing was saved (raw is null), show the "no data" message and stop here.
  if (!raw) {
    mount.hidden = true;
    emptyState.hidden = false;
    return;
  }

  // Convert the saved text string back into a real JavaScript object.
  const data = JSON.parse(raw);

  // Small helper: returns the value for a key, or a placeholder dash if it's missing.
  // This stops the page from showing the word "undefined" if a field was somehow empty.
  function val(key) {
    return data[key] && data[key].trim() !== '' ? data[key] : '—';
  }

  // Build the full name once since we use it in two places (photo initials + heading).
  const fullName = val('firstName') + ' ' + val('lastName');

  // Initials for the circular avatar, e.g. "Ananya Sharma" -> "AS"
  const initials = (val('firstName')[0] || '') + (val('lastName')[0] || '');

  // Template literals (backticks ``) let us build one big HTML string,
  // inserting variables with ${ }. This whole string becomes the ID card's markup.
  const cardHTML = `
    <div class="id-card">

      <div class="id-card__band">
        <span class="id-card__brand">STUDENT REGISTRY</span>
        <span class="id-card__status">CONFIRMED</span>
      </div>

      <div class="id-card__main">
        <div class="id-card__avatar">${initials.toUpperCase()}</div>

        <div class="id-card__identity">
          <h1>${fullName}</h1>
          <p class="id-card__course">${val('course')} · ${val('year')}</p>
          <p class="id-card__roll">Roll No. ${val('rollNumber')} &nbsp;|&nbsp; Section ${val('section')}</p>
        </div>
      </div>

      <div class="id-card__grid">

        <div class="id-card__section">
          <h3>Bio Data</h3>
          <dl>
            <dt>Date of Birth</dt><dd>${val('dob')}</dd>
            <dt>Gender</dt><dd>${val('gender')}</dd>
            <dt>Email</dt><dd>${val('email')}</dd>
            <dt>Phone</dt><dd>${val('phone')}</dd>
            <dt>Address</dt><dd>${val('address')}</dd>
          </dl>
        </div>

        <div class="id-card__section">
          <h3>Academic Details</h3>
          <dl>
            <dt>Course</dt><dd>${val('course')}</dd>
            <dt>Year of Study</dt><dd>${val('year')}</dd>
            <dt>Roll Number</dt><dd>${val('rollNumber')}</dd>
            <dt>Section</dt><dd>${val('section')}</dd>
          </dl>
        </div>

        <div class="id-card__section">
          <h3>Guardian Details</h3>
          <dl>
            <dt>Name</dt><dd>${val('guardianName')}</dd>
            <dt>Phone</dt><dd>${val('guardianPhone')}</dd>
          </dl>
        </div>

      </div>

      <div class="id-card__footer">
        <span>Submitted: ${val('submittedAt')}</span>
        <a href="index.html" class="id-card__link">Submit another response</a>
      </div>

    </div>
  `;

  // Insert the built HTML string into the page. innerHTML replaces whatever
  // was inside #cardMount (which was empty) with our new card markup.
  mount.innerHTML = cardHTML;
});
