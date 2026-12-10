import { useEffect, useRef, useState } from 'react'
import FormField from './FormField.jsx'

const initialForm = {
  name: '',
  email: '',
  source: '',
  rating: 'great',
  interests: [],
  message: '',
}

const ratingOptions = [
  { value: 'great', label: 'Great' },
  { value: 'good', label: 'Good' },
  { value: 'okay', label: 'Okay' },
]

const interestOptions = ['Web development', 'Mobile apps', 'Databases', 'Cloud computing']

const ContactForm = () => {
  const [form, setForm] = useState(initialForm)
  const nameRef = useRef(null)

  useEffect(() => {
    nameRef.current?.focus()
  }, [])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((previous) => ({ ...previous, [name]: value }))
  }

  const handleInterest = (event) => {
    const { value, checked } = event.target
    setForm((previous) => ({
      ...previous,
      interests: checked
        ? [...previous.interests, value]
        : previous.interests.filter((item) => item !== value),
    }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const { name, email, source, rating, interests, message } = form
    alert(
      `Thanks for signing the guestbook, ${name}.\n\n` +
        `Email: ${email}\n` +
        `Found this site: ${source || 'not specified'}\n` +
        `Rating: ${rating}\n` +
        `Interests: ${interests.length ? interests.join(', ') : 'none selected'}\n` +
        `Message: ${message}`,
    )
    setForm(initialForm)
    nameRef.current?.focus()
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <FormField
        ref={nameRef}
        id="name"
        name="name"
        label="Your name"
        type="text"
        value={form.name}
        onChange={handleChange}
        required
      />
      <FormField
        id="email"
        name="email"
        label="Email"
        type="email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <div className="field">
        <label htmlFor="source">How did you find this site?</label>
        <select id="source" name="source" value={form.source} onChange={handleChange}>
          <option value="">Choose one...</option>
          <option value="classmate">From a classmate</option>
          <option value="teacher">From a teacher</option>
          <option value="github">On GitHub</option>
          <option value="other">Somewhere else</option>
        </select>
      </div>

      <fieldset className="field">
        <legend>How would you rate this site?</legend>
        <div className="choices">
          {ratingOptions.map(({ value, label }) => (
            <label key={value} className="choice">
              <input
                type="radio"
                name="rating"
                value={value}
                checked={form.rating === value}
                onChange={handleChange}
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="field">
        <legend>Topics you like</legend>
        <div className="choices">
          {interestOptions.map((option) => (
            <label key={option} className="choice">
              <input
                type="checkbox"
                name="interests"
                value={option}
                checked={form.interests.includes(option)}
                onChange={handleInterest}
              />
              {option}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="field">
        <label htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          rows="5"
          value={form.message}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit" className="btn">
        Sign the guestbook
      </button>
    </form>
  )
}

export default ContactForm
