document.addEventListener('DOMContentLoaded', function () {

  // ===== GRAB ALL THE ELEMENTS WE NEED =====
  // We look these up once at the top and reuse the variables everywhere below,
  // instead of calling document.getElementById() again and again.

  const form         = document.getElementById('regForm');       // the actual <form>
  const stepForm     = document.getElementById('step-form');     // Step 1 wrapper
  const stepReview   = document.getElementById('step-review');   // Step 2 wrapper
  const stepSuccess  = document.getElementById('step-success');  // Step 3 wrapper
  const reviewList   = document.getElementById('reviewList');    // <dl> we fill with answers
  const editBtn      = document.getElementById('editBtn');       // "Edit Details" button
  const confirmBtn   = document.getElementById('confirmBtn');    // "Confirm & Submit" button
  const newRegBtn    = document.getElementById('newRegBtn');     // "Register Another Student" button

  // Human-readable labels for every field name, used only to build the review screen.
  // Example: the input named "firstName" will be displayed as "First Name".
  const fieldLabels = {
    firstName:      'First Name',
    lastName:       'Last Name',
    dob:            'Date of Birth',
    gender:         'Gender',
    email:          'Email Address',
    phone:          'Phone Number',
    address:        'Home Address',
    course:         'Course',
    year:           'Year of Study',
    rollNumber:     'Roll Number',
    section:        'Section',
    guardianName:   'Guardian Name',
    guardianPhone:  'Guardian Phone'
  };

  // A small helper that shows one "step" section and hides the other two.
  // Keeping this logic in one function avoids repeating the same 3 lines everywhere.
  function goToStep(stepToShow) {
    stepForm.hidden    = (stepToShow !== stepForm);
    stepReview.hidden  = (stepToShow !== stepReview);
    stepSuccess.hidden = (stepToShow !== stepSuccess);

    // Scroll smoothly back to the top of the card whenever we switch steps,
    // so the user always sees the new step's heading first (helpful on mobile).
    stepToShow.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // ===== STEP 1 -> STEP 2: "Review My Details" button (the form's submit button) =====
  form.addEventListener('submit', function (event) {
    event.preventDefault(); // stop the browser from actually submitting/reloading

    // Run the browser's built-in validation (required fields, email format, pattern, etc).
    // If something is invalid, show the browser's error bubble and stay on the form.
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Read every field in the form into a simple { name: value } object.
    const formData = new FormData(form);
    const studentData = {};
    formData.forEach(function (value, key) {
      studentData[key] = value;
    });

    // Temporarily stash the data on the <form> element itself (not localStorage yet!)
    // because nothing is "final" until the user actually presses Confirm in Step 2.
    form.dataset.pending = JSON.stringify(studentData);

    // Build the review list's HTML: one <dt>label</dt><dd>value</dd> pair per field.
    // Object.keys(fieldLabels) walks through every field we defined labels for above.
    reviewList.innerHTML = Object.keys(fieldLabels).map(function (key) {
      const label = fieldLabels[key];
      const value = studentData[key] || '—'; // show a dash if somehow empty
      return `<dt>${label}</dt><dd>${value}</dd>`;
    }).join(''); // join all the pairs into one long HTML string

    goToStep(stepReview); // move the user on to the confirmation screen
  });

  // ===== STEP 2: "Edit Details" button =====
  // Sends the user back to Step 1 without losing what they typed, since the
  // <form>'s inputs were never cleared — we only hid the section, we didn't reset it.
  editBtn.addEventListener('click', function () {
    goToStep(stepForm);
  });

  // ===== STEP 2 -> STEP 3: "Yes, Confirm & Submit" button =====
  // This is the moment the data actually becomes "final" and gets saved.
  confirmBtn.addEventListener('click', function () {
    const studentData = JSON.parse(form.dataset.pending);

    // Record exactly when the student confirmed their submission.
    studentData.submittedAt = new Date().toLocaleString();

    // NOW we save to localStorage, so result.html can read it later —
    // only after the user has explicitly confirmed the details are correct.
    localStorage.setItem('studentData', JSON.stringify(studentData));

    goToStep(stepSuccess);
  });

  // ===== STEP 3: "Register Another Student" button =====
  // Clears the form and sends the user back to a blank Step 1.
  newRegBtn.addEventListener('click', function () {
    form.reset();          // clears every input/select/textarea back to blank
    delete form.dataset.pending;
    goToStep(stepForm);
  });

});
