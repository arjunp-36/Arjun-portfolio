// ============================================================
//  contact-form.js  –  EmailJS contact form handler
//
//  SETUP INSTRUCTIONS (read once, then fill in the three
//  values below):
//
//  1. Go to https://www.emailjs.com and create a free account.
//  2. Add a Service:
//       Dashboard → Email Services → Add New Service
//       Choose Gmail → connect your arjunsrb36@gmail.com account
//       Note the Service ID  (e.g. "service_abc123")
//  3. Create a Template:
//       Dashboard → Email Templates → Create New Template
//       Paste this template body:
//       ─────────────────────────────────────────────
//       From: {{from_name}} <{{reply_to}}>
//       Subject: {{subject}}
//
//       {{message}}
//       ─────────────────────────────────────────────
//       In "To email" put:  arjunsrb36@gmail.com
//       In "Reply To"  put: {{reply_to}}
//       Save → note the Template ID (e.g. "template_xyz789")
//  4. Get your Public Key:
//       Dashboard → Account → General → Public Key
//  5. Fill the three constants below and save.
// ============================================================

var EMAILJS_CONFIG = {
  publicKey:   'YOUR_PUBLIC_KEY',    // ← paste from EmailJS Dashboard → Account
  serviceId:   'YOUR_SERVICE_ID',    // ← paste from EmailJS Dashboard → Email Services
  templateId:  'YOUR_TEMPLATE_ID',   // ← paste from EmailJS Dashboard → Email Templates
};

// ── Validation helpers ──────────────────────────────────────
function cfIsValidEmail(val) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim());
}

function cfShowError(fieldId, msg) {
  var input = document.getElementById(fieldId);
  var errEl = document.getElementById(fieldId + '-err');
  if (input) input.classList.add('cf-input--error');
  if (errEl) errEl.textContent = msg;
}

function cfClearError(fieldId) {
  var input = document.getElementById(fieldId);
  var errEl = document.getElementById(fieldId + '-err');
  if (input) input.classList.remove('cf-input--error');
  if (errEl) errEl.textContent = '';
}

function cfClearAllErrors() {
  ['cf_name','cf_email','cf_subject','cf_message'].forEach(cfClearError);
}

function cfValidate(name, email, subject, message) {
  var ok = true;
  if (!name.trim()) {
    cfShowError('cf_name', 'Please enter your full name.'); ok = false;
  }
  if (!email.trim()) {
    cfShowError('cf_email', 'Please enter your Gmail address.'); ok = false;
  } else if (!cfIsValidEmail(email)) {
    cfShowError('cf_email', 'Please enter a valid email address.'); ok = false;
  }
  if (!subject.trim()) {
    cfShowError('cf_subject', 'Please enter a subject.'); ok = false;
  }
  if (!message.trim()) {
    cfShowError('cf_message', 'Please write your message.'); ok = false;
  } else if (message.trim().length < 10) {
    cfShowError('cf_message', 'Message is too short (at least 10 characters).'); ok = false;
  }
  return ok;
}

// ── UI state helpers ────────────────────────────────────────
function cfSetLoading(isLoading) {
  var btn     = document.getElementById('cf-submit');
  var txtSpan = document.getElementById('cf-btn-text');
  var ldSpan  = document.getElementById('cf-btn-loading');
  if (!btn) return;
  btn.disabled = isLoading;
  if (txtSpan) txtSpan.style.display = isLoading ? 'none'   : 'inline-flex';
  if (ldSpan)  ldSpan.style.display  = isLoading ? 'inline-flex' : 'none';
}

function cfShowStatus(msg, type) {
  // type: 'success' | 'error'
  var el = document.getElementById('cf-status');
  if (!el) return;
  el.textContent  = msg;
  el.className    = 'cf-status cf-status--' + type;
  el.style.display = 'block';
  if (type === 'success') {
    // Auto-hide success after 6 s
    setTimeout(function() {
      el.style.display = 'none';
      el.textContent = '';
    }, 6000);
  }
}

// ── Main init ───────────────────────────────────────────────
function initContactForm() {
  var form = document.getElementById('contact-form');
  if (!form) return;

  // Check EmailJS is configured
  if (
    EMAILJS_CONFIG.publicKey  === 'YOUR_PUBLIC_KEY'  ||
    EMAILJS_CONFIG.serviceId  === 'YOUR_SERVICE_ID'  ||
    EMAILJS_CONFIG.templateId === 'YOUR_TEMPLATE_ID'
  ) {
    // Show a helpful notice instead of a silent failure
    var status = document.getElementById('cf-status');
    if (status) {
      status.textContent = '⚙️ EmailJS not configured yet — see contact-form.js for setup instructions.';
      status.className   = 'cf-status cf-status--warning';
      status.style.display = 'block';
    }
    return;
  }

  // Initialise EmailJS with the public key (safe — not a secret)
  if (typeof emailjs !== 'undefined') {
    emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
  }

  // Live-clear field errors on input
  ['cf_name','cf_email','cf_subject','cf_message'].forEach(function(id) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('input', function() { cfClearError(id); });
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    var statusEl = document.getElementById('cf-status');
    if (statusEl) { statusEl.style.display = 'none'; statusEl.textContent = ''; }

    var name    = (document.getElementById('cf_name')    || {}).value || '';
    var email   = (document.getElementById('cf_email')   || {}).value || '';
    var subject = (document.getElementById('cf_subject') || {}).value || '';
    var message = (document.getElementById('cf_message') || {}).value || '';
    var honey   = (form.querySelector('[name="_honey"]')  || {}).value || '';

    // Spam trap
    if (honey) return;

    cfClearAllErrors();
    if (!cfValidate(name, email, subject, message)) return;

    if (typeof emailjs === 'undefined') {
      cfShowStatus('❌ EmailJS failed to load. Please check your internet connection.', 'error');
      return;
    }

    cfSetLoading(true);

    var templateParams = {
      from_name: name.trim(),
      reply_to:  email.trim(),
      subject:   subject.trim(),
      message:   message.trim(),
    };

    emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, templateParams)
      .then(function() {
        cfSetLoading(false);
        cfShowStatus('✅ Message sent! I\'ll get back to you soon.', 'success');
        form.reset();
        cfClearAllErrors();
      })
      .catch(function(err) {
        cfSetLoading(false);
        var detail = (err && err.text) ? (' (' + err.text + ')') : '';
        cfShowStatus('❌ Sending failed' + detail + '. Please email me directly at arjunsrb36@gmail.com', 'error');
        console.error('EmailJS error:', err);
      });
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initContactForm);
} else {
  setTimeout(initContactForm, 200); // allow main.js to finish building the DOM first
}
