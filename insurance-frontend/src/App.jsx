
import { useState } from "react";
import "./App.css";

const API_URL = "http://127.0.0.1:8000/predict";

function App() {
  const [started, setStarted] = useState(false);

  const [form, setForm] = useState({
    age: "",
    height: "",
    weight: "",
    income_lpa: "",
    smoker: "false",
    city: "",
    occupation: "private_job",
  });

  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setResult(null);
    setError("");
    setLoading(true);

    const payload = {
      ...form,
      age: Number(form.age),
      height: Number(form.height),
      weight: Number(form.weight),
      income_lpa: Number(form.income_lpa),
      smoker: form.smoker === "true",
    };

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(JSON.stringify(data.detail));
      }

      setResult(data["predicted category"]);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (!started) {
    return (
      <main className="welcome-page">
        <nav className="navbar">
          <div className="brand">
            <span className="brand-mark">P.</span>
            <span>PREMIA</span>
          </div>
          <span className="nav-label">INSURANCE INTELLIGENCE</span>
        </nav>

        <section className="welcome-content">
          <div className="welcome-left">
            <span className="eyebrow">
              A SMARTER WAY TO UNDERSTAND INSURANCE
            </span>

            <h1>
              Insurance decisions,
              <br />
              made <span>simpler.</span>
            </h1>

            <p className="welcome-description">
              Understand your estimated insurance premium category
              through a machine learning based prediction system.
              Just share a few details and let the model do the work.
            </p>

            <button
              className="start-button"
              onClick={() => setStarted(true)}
            >
              Get Started <span>→</span>
            </button>

            <p className="welcome-note">
              Simple inputs. Intelligent predictions.
            </p>
          </div>

          <div className="welcome-right">
            <div className="visual-card">
              <div className="visual-top">
                <span>PREMIUM ANALYSIS</span>
                <span className="status-dot">● SYSTEM READY</span>
              </div>

              <div className="visual-icon">↗</div>

              <h2>
                A clearer picture
                <br />
                starts here.
              </h2>

              <p>
                An intelligent approach to estimating your
                insurance premium category.
              </p>

              <div className="visual-divider"></div>

              <div className="visual-bottom">
                <span>01 — PERSONAL DETAILS</span>
                <span>02 — ML PREDICTION</span>
              </div>
            </div>
          </div>
        </section>

        <section className="features">
          <div className="feature">
            <span>01</span>
            <div>
              <h3>Personalised inputs</h3>
              <p>Provide basic information about yourself.</p>
            </div>
          </div>

          <div className="feature">
            <span>02</span>
            <div>
              <h3>Machine learning</h3>
              <p>Your details are processed by a trained ML model.</p>
            </div>
          </div>

          <div className="feature">
            <span>03</span>
            <div>
              <h3>Instant prediction</h3>
              <p>Get your predicted insurance premium category.</p>
            </div>
          </div>
        </section>

        <footer className="welcome-footer">
          <span>PREMIA © 2026</span>
          <span>BUILT WITH MACHINE LEARNING</span>
        </footer>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="container">
        <button
          className="back-button"
          type="button"
          onClick={() => setStarted(false)}
        >
          ← Back to home
        </button>

        <div className="header">
          <span className="tag">PREMIUM ANALYSIS</span>
          <h1>Tell us about yourself.</h1>
          <p>
            Enter your details to estimate your insurance
            premium category.
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="field">
              <label>Age</label>
              <input
                name="age"
                type="number"
                min="1"
                max="119"
                placeholder="e.g. 25"
                value={form.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Height (metres)</label>
              <input
                name="height"
                type="number"
                step="0.01"
                placeholder="e.g. 1.75"
                value={form.height}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Weight (kg)</label>
              <input
                name="weight"
                type="number"
                step="0.1"
                placeholder="e.g. 70"
                value={form.weight}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Annual Income (LPA)</label>
              <input
                name="income_lpa"
                type="number"
                step="0.1"
                placeholder="e.g. 8"
                value={form.income_lpa}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>City</label>
              <input
                name="city"
                type="text"
                placeholder="Enter your city"
                value={form.city}
                onChange={handleChange}
                required
              />
            </div>

            <div className="field">
              <label>Occupation</label>
              <select
                name="occupation"
                value={form.occupation}
                onChange={handleChange}
              >
                <option value="private_job">Private Job</option>
                <option value="government_job">Government Job</option>
                <option value="business_owner">Business Owner</option>
                <option value="freelancer">Freelancer</option>
                <option value="student">Student</option>
                <option value="unemployed">Unemployed</option>
                <option value="retired">Retired</option>
              </select>
            </div>

            <div className="field full">
              <label>Are you a smoker?</label>
              <select
                name="smoker"
                value={form.smoker}
                onChange={handleChange}
              >
                <option value="false">No</option>
                <option value="true">Yes</option>
              </select>
            </div>
          </div>

          <button type="submit" disabled={loading}>
            {loading ? "Predicting..." : "Predict Premium →"}
          </button>
        </form>

        {error && <div className="error">{error}</div>}

        {result !== null && (
          <div className="result">
            <span>YOUR PREDICTION</span>
            <h2>{String(result)}</h2>
            <p>Your predicted insurance premium category.</p>
          </div>
        )}
      </div>
    </main>
  );
}

export default App;
