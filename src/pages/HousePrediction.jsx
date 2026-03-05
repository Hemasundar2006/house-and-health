import React, { useMemo, useState } from 'react'
import { Page } from '../components/Common/Page.jsx'
import { Button } from '../components/Common/Button.jsx'
import { predictHousePrice } from '../services/housePrediction.js'

export function HousePrediction() {
  const [form, setForm] = useState({
    bedrooms: 3,
    bathrooms: 2,
    square_feet: 1200,
    house_age: 10,
    location_rating: 4
  })
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState('')
  const [error, setError] = useState('')

  const canSubmit = useMemo(() => {
    const b = Number(form.bedrooms)
    const ba = Number(form.bathrooms)
    const sf = Number(form.square_feet)
    const age = Number(form.house_age)
    const lr = Number(form.location_rating)
    return b > 0 && ba > 0 && sf > 0 && age >= 0 && lr >= 1 && lr <= 5
  }, [form])

  async function onSubmit(e) {
    e.preventDefault()
    if (!canSubmit || loading) return
    setError('')
    setResult('')
    setLoading(true)
    try {
      const out = await predictHousePrice(form)
      setResult(String(out))
    } catch (err) {
      setError(err?.message || 'Prediction failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Page>
      <div className="mb-6">
        <h1 className="text-3xl font-semibold text-white">House Price Prediction</h1>
        <p className="mt-2 text-sm text-white/70">
          Frontend integration of Hugging Face Gradio API: <span className="text-white/85">`/predict_price`</span>.
        </p>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_420px]">
        <section className="rounded-card bg-white/5 p-6 ring-1 ring-white/10 shadow-heavy">
          <form onSubmit={onSubmit} className="grid gap-4">
            <Field
              label="Bedrooms"
              value={form.bedrooms}
              min={0}
              step={1}
              onChange={(v) => setForm((f) => ({ ...f, bedrooms: v }))}
            />
            <Field
              label="Bathrooms"
              value={form.bathrooms}
              min={0}
              step={1}
              onChange={(v) => setForm((f) => ({ ...f, bathrooms: v }))}
            />
            <Field
              label="Square Feet"
              value={form.square_feet}
              min={100}
              step={10}
              onChange={(v) => setForm((f) => ({ ...f, square_feet: v }))}
            />
            <Field
              label="House Age (years)"
              value={form.house_age}
              min={0}
              step={1}
              onChange={(v) => setForm((f) => ({ ...f, house_age: v }))}
            />
            <Field
              label="Location Rating (1-5)"
              value={form.location_rating}
              min={1}
              max={5}
              step={1}
              onChange={(v) => setForm((f) => ({ ...f, location_rating: v }))}
            />

            {error ? (
              <div className="rounded-md bg-accent/15 px-3 py-2 text-sm text-white ring-1 ring-accent/25">{error}</div>
            ) : null}

            <Button type="submit" disabled={!canSubmit || loading}>
              {loading ? 'Predicting…' : 'Predict price'}
            </Button>
          </form>
        </section>

        <aside className="rounded-card bg-white/5 p-6 ring-1 ring-white/10">
          <div className="text-sm font-semibold text-white">Prediction Output</div>
          <p className="mt-2 text-sm text-white/70">
            The Gradio Space returns a single <span className="text-white/85">string</span>.
          </p>
          <div className="mt-4 rounded-card bg-white/5 p-4 ring-1 ring-white/10">
            {result ? (
              <div className="text-lg font-semibold text-secondary">{result}</div>
            ) : (
              <div className="text-sm text-white/60">Submit inputs to see the predicted price.</div>
            )}
          </div>
{/* 
          <div className="mt-5 rounded-card bg-white/5 p-4 ring-1 ring-white/10">
            <div className="text-xs font-semibold text-white/60">Configuration</div>
            <div className="mt-2 text-sm text-white/75">
              Set <span className="font-semibold text-white">VITE_HF_SPACE</span> to change the Space (default:{' '}
              <span className="text-white/85">hemasundarprojs/House_pred</span>).
            </div>
          </div> */}
        </aside>
      </div>
    </Page>
  )
}

function Field({ label, value, onChange, min, max, step }) {
  const id = label.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  return (
    <label className="grid gap-1 text-sm text-white/80" htmlFor={id}>
      {label}
      <input
        id={id}
        type="number"
        inputMode="numeric"
        className="rounded-md bg-white/5 px-3 py-2 text-sm text-white ring-1 ring-white/10 focus:outline-none focus:ring-2 focus:ring-secondary/60"
        value={value}
        min={min}
        max={max}
        step={step}
        onChange={(e) => onChange(e.target.value)}
        aria-label={label}
        required
      />
    </label>
  )
}

