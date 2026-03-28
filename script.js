// ===== ENROLMENT FORM HANDLER =====
    // Function: handleEnrolmentSubmit()
    // Purpose: Capture parent enquiries and show a friendly confirmation message
    // Triggers: Form submission on the enrolment form
    document.getElementById('enrolment-form').addEventListener('submit', function (e) {
      e.preventDefault();

      var formData = new FormData(e.target);
      var parentName = formData.get('parent_name') || '';
      var childName = formData.get('child_name') || '';

      var messageEl = document.getElementById('form-message');
      messageEl.classList.remove('hidden');
      messageEl.textContent = 'Thank you, ' + parentName + '! Your registration interest for ' + childName + ' has been received. Our team will contact you soon.';
      e.target.reset();
      messageEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    });