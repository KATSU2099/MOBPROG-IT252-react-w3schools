import { forwardRef } from 'react'

const FormField = forwardRef(({ id, label, ...inputProps }, ref) => (
  <div className="field">
    <label htmlFor={id}>{label}</label>
    <input id={id} ref={ref} {...inputProps} />
  </div>
))

FormField.displayName = 'FormField'

export default FormField
