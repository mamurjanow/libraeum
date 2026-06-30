import { useForm } from "../hooks/useForm";
import { MailIcon, GlobeIcon, GithubIcon, CheckIcon } from "../components/ui/Icons";
import styles from "./Contact.module.css";

const INITIAL = { name: "", email: "", message: "" };

function validate(values) {
  const errors = {};
  if (!values.name.trim())    errors.name    = "Name is required.";
  if (!values.email.trim())   errors.email   = "Email is required.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
                              errors.email   = "Enter a valid email address.";
  if (!values.message.trim()) errors.message = "Message cannot be empty.";
  return errors;
}

export default function Contact() {
  const { values, errors, touched, submitted, handleChange, handleBlur, handleSubmit, reset } =
    useForm(INITIAL, validate);

  if (submitted) {
    return (
      <div className={styles.page}>
        <div className={styles.success}>
          <div className={styles.successIcon}><CheckIcon size={28} /></div>
          <h2>Message sent!</h2>
          <p>Thanks for reaching out. We'll get back to you within 24 hours.</p>
          <button className={styles.sendAgain} onClick={reset}>Send another message</button>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Contact Us</h1>
        <p className={styles.sub}>
          Have a question, found a bug, or just want to say hello?<br />
          We'd love to hear from you.
        </p>
      </div>

      <div className={styles.layout}>
        {/* Form */}
        <div className={styles.formCard}>
          <Field
            label="Full Name"
            type="text"
            value={values.name}
            error={touched.name ? errors.name : ""}
            placeholder="Ada Lovelace"
            onChange={(v) => handleChange("name", v)}
            onBlur={() => handleBlur("name")}
          />
          <Field
            label="Email Address"
            type="email"
            value={values.email}
            error={touched.email ? errors.email : ""}
            placeholder="ada@example.com"
            onChange={(v) => handleChange("email", v)}
            onBlur={() => handleBlur("email")}
          />
          <Field
            label="Message"
            type="textarea"
            value={values.message}
            error={touched.message ? errors.message : ""}
            placeholder="Tell us what's on your mind…"
            rows={5}
            onChange={(v) => handleChange("message", v)}
            onBlur={() => handleBlur("message")}
          />
          <button
            className={styles.submitBtn}
            onClick={() => handleSubmit()}
          >
            <MailIcon size={17} /> Send Message
          </button>
        </div>

        {/* Info */}
        <div className={styles.infoCol}>
          {[
            { icon: <MailIcon />,   label: "Email",   value: "hello@libraeum.app" },
            { icon: <GlobeIcon />,  label: "Website", value: "libraeum.app" },
            { icon: <GithubIcon />, label: "GitHub",  value: "github.com/libraeum" },
          ].map(({ icon, label, value }) => (
            <div key={label} className={styles.infoCard}>
              <span className={styles.infoIcon}>{icon}</span>
              <div>
                <p className={styles.infoLabel}>{label}</p>
                <p className={styles.infoValue}>{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Field({ label, type, value, error, placeholder, rows, onChange, onBlur }) {
  return (
    <div className={styles.field}>
      <label className={styles.label}>{label}</label>
      {type === "textarea" ? (
        <textarea
          className={`${styles.input} ${error ? styles.inputError : ""}`}
          value={value}
          placeholder={placeholder}
          rows={rows}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
        />
      ) : (
        <input
          className={`${styles.input} ${error ? styles.inputError : ""}`}
          type={type}
          value={value}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          onBlur={onBlur}
        />
      )}
      {error && <span className={styles.fieldError}>{error}</span>}
    </div>
  );
}
