
import { useState } from 'react'
import {
  Controller,
  useFormContext,
  type UseFormReturn,
} from 'react-hook-form'

import FormInput from '~/components/formInput'
import FormSelect from '~/components/formSelect'

export type PhoneCodeOption = {
  label: string
  value: string
}

type BasePhoneProps = Omit<FormPhoneProps, 'name'> & {
  phoneCodeError?: string
  phoneNumberError?: string
}

export type PhoneValue = {
  phoneCode: string
  phoneNumber: string
}

type FormPhoneProps = {
  name?: string
  label?: string
  required?: boolean
  error?: string
  placeholder?: string
  options: PhoneCodeOption[]
  value?: PhoneValue | null
  onChange?: (value: PhoneValue) => void
  disabled?: boolean
  searchable?: boolean
}

const BasePhone = ({
  label,
  required,
  phoneCodeError,
  phoneNumberError,
  placeholder = 'Phone Number',
  options,
  value,
  onChange,
  disabled = false,
  searchable = true,
}: BasePhoneProps) => {
  const [inner, setInner] = useState<PhoneValue>({
    phoneCode: options[0]?.value ?? '',
    phoneNumber: '',
  })

  const current = value !== undefined ? value ?? {
    phoneCode: options[0]?.value ?? '',
    phoneNumber: '',
  } : inner

  const handleChange = (changes: Partial<PhoneValue>) => {
    const nextValue = {
      ...current,
      ...changes,
    }

    setInner(nextValue)
    onChange?.(nextValue)
  }

  const error = phoneCodeError || phoneNumberError

  return (
    <div className="flex w-full flex-col gap-1">
      {label && (
        <span className={`text-sm font-medium transition-colors duration-300 ${error ? 'text-danger' : 'text-theme-text'}`}>
          {label} {required && <span className="text-danger">*</span>}
        </span>
      )}

      <div className="flex w-full items-stretch gap-2">
        <div className="w-[35%] shrink-0">
          <FormSelect<PhoneCodeOption, string>
            options={options}
            value={current.phoneCode}
            onChange={(v) => handleChange({ phoneCode: v ?? '' })}
            placeholder="Select..."
            searchable={searchable}
            disabled={disabled}
            error={phoneCodeError}
          />
        </div>

        <div className="min-w-0 flex-1">
          <FormInput
            type="tel"
            inputMode="numeric"
            autoComplete="tel-national"
            placeholder={placeholder}
            value={current.phoneNumber}
            disabled={disabled}
            onChange={(e) => {
              handleChange({
                phoneNumber: e.target.value.replace(/\D/g, ''),
              })
            }}
            error={phoneNumberError}
          />
        </div>
      </div>
    </div>
  )
}

const FormPhone = ({
  name,
  error,
  ...props
}: FormPhoneProps) => {
  const form = useFormContext() as UseFormReturn | null

  if (!form || !name) {
    return <BasePhone {...props} error={error} />
  }


  return (
    <Controller
      name={name}
      control={form.control}
      render={({ field, fieldState }) => {
        const phoneCodeError = form.getFieldState(
          `${name}.phoneCode`,
          form.formState
        ).error?.message

        const phoneNumberError = form.getFieldState(
          `${name}.phoneNumber`,
          form.formState
        ).error?.message

        return (
          <BasePhone
            {...props}
            value={field.value ?? null}
            onChange={field.onChange}
            phoneCodeError={phoneCodeError}
            phoneNumberError={phoneNumberError}
            error={fieldState.error?.message ?? error}
          />
        )
      }}
    />
  )

}

export default FormPhone
