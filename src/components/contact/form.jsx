"use client";

export default function ContactForm({ copy }) {
  return (
    <form
      className="contact-form"
      action="https://formspree.io/f/xrbybnbz"
      method="POST"
      onInvalid={({ target }) => {
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
          target.setCustomValidity(target.validity.valueMissing ? copy.required : copy.invalidEmail);
        }
      }}
      onInput={({ target }) => {
        if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
          target.setCustomValidity("");
        }
      }}
    >
      <label>{copy.name}<input name="name" autoComplete="name" required /></label>
      <label>{copy.email}<input type="email" name="email" autoComplete="email" required /></label>
      <label>{copy.subject}<input name="subject" required /></label>
      <label>{copy.message}<textarea name="message" rows={5} required /></label>
      <button type="submit" className="btn-primary">{copy.send}</button>
    </form>
  );
}
