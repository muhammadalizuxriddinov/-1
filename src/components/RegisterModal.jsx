import { useState } from "react";

export default function RegisterModal({ isOpen, t, onClose, onRegister }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    if (!username.trim() || !email.trim()) return;
    if (password.length < 6) {
      setError(t.regPasswordLabel);
      return;
    }

    setError("");
    onRegister({
      username: username.trim(),
      email: email.trim(),
    });
    setUsername("");
    setEmail("");
    setPassword("");
    onClose();
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3 className="modal-title">{t.regModalTitle}</h3>
            <p className="modal-subtitle">{t.regModalSubtitle}</p>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="reg-username">{t.regUsernameLabel}</label>
            <input
              id="reg-username"
              type="text"
              placeholder={t.regUsernamePlaceholder}
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-email">{t.regEmailLabel}</label>
            <input
              id="reg-email"
              type="email"
              placeholder={t.regEmailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="reg-password">{t.regPasswordLabel}</label>
            <input
              id="reg-password"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && <p className="form-error">{error}</p>}

          <button type="submit" className="submit-btn modal-submit">
            {t.regSubmitBtn}
          </button>
        </form>
      </div>
    </div>
  );
}
