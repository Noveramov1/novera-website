(function () {
  const SUPABASE_URL = "https://wxydfsgowpcckybtksqe.supabase.co";
  const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_Myz3FhPBOJx3Vwn8_mFxGQ_-Gteb0v4";
  const form = document.getElementById("novera-signup-form");
  if (!form) return;
  const status = document.getElementById("signup-status");
  const button = document.getElementById("signup-submit");
  if (!window.supabase || !window.supabase.createClient) {
    status.textContent = "The registration service did not load. Please refresh and try again later.";
    return;
  }
  const client = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
  form.addEventListener("submit", async function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;
    button.disabled = true;
    button.textContent = "Submitting…";
    status.textContent = "Sending your registration securely…";
    const values = new FormData(form);
    const record = {
      preferred_name: String(values.get("display-name") || "").trim(),
      email: String(values.get("email") || "").trim(),
      reason_for_joining: String(values.get("interest") || "").trim(),
      skills_to_contribute: String(values.get("skills") || "").trim() || null,
      contribution_area: String(values.get("area") || "").trim() || null,
      privacy_consent: document.getElementById("privacy-consent").checked
    };
    try {
      const { error } = await client.from("registrations").insert(record);
      if (error) throw error;
      form.reset();
      status.textContent = "Thank you. Your registration of interest has been received.";
      status.dataset.state = "success";
    } catch (error) {
      console.error("NOVERA registration submission failed:", error);
      status.textContent = "We couldn't submit your registration just now. Please try again later.";
      status.dataset.state = "error";
    } finally {
      button.disabled = false;
      button.innerHTML = 'Submit registration <span>↗</span>';
    }
  });
})();