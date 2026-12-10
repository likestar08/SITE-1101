const copyEmailButton = document.querySelector("[data-copy-email]");
const copyEmailStatus = document.querySelector("#copy-email-status");

if (!copyEmailButton || !copyEmailStatus) {
  throw new Error("The contact page is missing its email copy controls.");
}

const contactEmail = copyEmailButton.dataset.copyEmail;

if (!contactEmail) {
  throw new Error("The contact email is missing.");
}

const copyWithLegacyApi = (email) => {
  const field = document.createElement("textarea");
  field.value = email;
  field.setAttribute("readonly", "");
  field.setAttribute("aria-hidden", "true");
  field.style.position = "fixed";
  field.style.opacity = "0";
  field.style.pointerEvents = "none";
  document.body.appendChild(field);
  field.select();
  field.setSelectionRange(0, field.value.length);

  let copied = false;
  try {
    copied = document.execCommand("copy");
  } finally {
    field.remove();
  }

  return copied;
};

const copyEmail = async (email) => {
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(email);
      return;
    } catch (clipboardError) {
      if (copyWithLegacyApi(email)) {
        return;
      }

      throw clipboardError;
    }
  }

  if (!copyWithLegacyApi(email)) {
    throw new Error("The browser could not copy the email address.");
  }
};

copyEmailButton.addEventListener("click", async () => {
  copyEmailStatus.textContent = "";

  try {
    await copyEmail(contactEmail);
    copyEmailStatus.textContent = "Email copied to clipboard.";
  } catch (error) {
    copyEmailStatus.textContent = "Copy failed. Select and copy the address above.";
    console.error("Could not copy the contact email.", error);
  }
});
