import { useFormContext, Controller } from 'react-hook-form'
import DatePicker from 'react-datepicker'
import { format, parse, isValid } from 'date-fns'
import { IoCloseOutline } from 'react-icons/io5'
import 'react-datepicker/dist/react-datepicker.css'

export type TDateFormat =
  | 'yyyy'
  | 'MM'
  | 'dd'
  | 'yyyy-MM'
  | 'yyyy-MM-dd'
  | 'HH:mm:ss'
  | 'HH:mm'
  | 'mm:ss'
  | 'HH'
  | 'mm'
  | 'ss'
  | 'yyyy-MM-dd HH:mm:ss'
  | 'yyyy-MM-dd HH:mm'

export type TDateRangeValue = [string | null, string | null]

type FormDateProps = {
  name?: string
  label?: string
  required?: boolean
  placeholder?: string
  dateFormat?: TDateFormat
  timeIntervals?: number
  minDate?: Date | string | null
  maxDate?: Date | string | null
  clearable?: boolean
  disabled?: boolean
  className?: string
  selectsRange?: boolean
  value?: string | Date | TDateRangeValue | null
  onChange?: (value: any) => void
  error?: string
}

const TIME_ONLY_FORMATS: TDateFormat[] = [
  'HH:mm:ss',
  'HH:mm',
  'mm:ss',
  'HH',
  'mm',
  'ss'
]

const getPickerConfig = (dateFormat: TDateFormat) => {
  const hasYearDropdown = dateFormat.includes('yyyy') && dateFormat !== 'yyyy'
  const yearDropdownConfig = hasYearDropdown
    ? {
      showYearDropdown: true,
      showMonthDropdown: dateFormat.includes('MM') && dateFormat !== 'yyyy-MM',
      dropdownMode: 'select' as const
    }
    : {}

  switch (dateFormat) {
    case 'yyyy':
      return { showYearPicker: true }

    case 'MM':
    case 'yyyy-MM':
      return {
        showMonthYearPicker: true,
        ...yearDropdownConfig
      }

    case 'HH:mm:ss':
    case 'HH:mm':
    case 'mm:ss':
    case 'HH':
    case 'mm':
    case 'ss':
      return {
        showTimeSelect: true,
        showTimeSelectOnly: true,
        timeFormat: dateFormat
      }

    case 'yyyy-MM-dd HH:mm:ss':
      return {
        showTimeSelect: true,
        timeFormat: 'HH:mm:ss',
        ...yearDropdownConfig
      }

    case 'yyyy-MM-dd HH:mm':
      return {
        showTimeSelect: true,
        timeFormat: 'HH:mm',
        ...yearDropdownConfig
      }

    case 'dd':
    case 'yyyy-MM-dd':
    default:
      return yearDropdownConfig
  }
}

const parseValueToDate = (value: unknown, dateFormat: string): Date | null => {
  if (!value) return null
  if (value instanceof Date) return isValid(value) ? value : null
  if (typeof value === 'string') {
    const parsed = parse(value, dateFormat, new Date())
    if (isValid(parsed)) return parsed
    const fallback = new Date(value)
    return isValid(fallback) ? fallback : null
  }
  return null
}

type BaseDateInputProps = Omit<FormDateProps, 'value' | 'onChange' | 'error'> & {
  value?: unknown
  onChange: (value: any) => void
  error?: string
}

const BaseDateInput = ({
  name,
  label,
  required,
  placeholder,
  dateFormat = 'yyyy-MM-dd',
  timeIntervals = 15,
  minDate,
  maxDate,
  clearable = true,
  disabled = false,
  className = '',
  selectsRange = false,
  value,
  onChange,
  error
}: BaseDateInputProps) => {
  const pickerConfig = getPickerConfig(dateFormat)
  const isTimeOnly = TIME_ONLY_FORMATS.includes(dateFormat)
  const parsedMinDate = parseValueToDate(minDate, dateFormat) ?? undefined
  const parsedMaxDate = parseValueToDate(maxDate, dateFormat) ?? undefined

  // Parse value untuk mode range vs single
  const rangeArray = Array.isArray(value) ? value : [null, null]
  const startDate = selectsRange ? parseValueToDate(rangeArray[0], dateFormat) : null
  const endDate = selectsRange ? parseValueToDate(rangeArray[1], dateFormat) : null
  const selectedDate = selectsRange ? null : parseValueToDate(value, dateFormat)

  const hasValue = selectsRange ? Boolean(startDate || endDate) : Boolean(selectedDate)

  const baseInputClass = (hasClear: boolean) =>
    `h-9 w-full rounded border bg-theme-surface pl-2 ${hasClear ? 'pr-7' : 'pr-2'
    } text-sm text-theme-text placeholder:text-theme-text-muted outline-none transition-colors duration-300 ${error
      ? 'border-danger animate-shake'
      : 'border-theme-border hover:border-theme-accent focus:border-theme-accent'
    } ${disabled ? 'cursor-not-allowed bg-theme-hover opacity-60' : 'cursor-pointer'}`

  return (
    <div className={`flex w-full flex-col gap-1 ${className}`}>
      {label && (
        <label
          htmlFor={name}
          className={`text-sm font-medium transition-colors duration-300 ${error ? 'text-danger' : 'text-theme-text'
            }`}
        >
          {label} {required && <span className="text-danger">*</span>}
        </label>
      )}

      {/* Mode RANGE khusus TIME ONLY (Jam A sampai Jam B) */}
      {selectsRange && isTimeOnly ? (
        <div className="flex w-full items-center gap-2">
          <div className="relative flex-1">
            <DatePicker
              id={name}
              selected={startDate}
              portalId="root"
              onChange={(date: Date | null) => {
                const startStr = date ? format(date, dateFormat) : null
                const endStr = endDate ? format(endDate, dateFormat) : null
                onChange([startStr, endStr])
              }}
              dateFormat={dateFormat}
              placeholderText={placeholder ?? `${dateFormat} (Awal)`}
              timeIntervals={timeIntervals}
              timeCaption="Mulai"
              maxTime={endDate ?? undefined}
              disabled={disabled}
              wrapperClassName="w-full block"
              className={baseInputClass(clearable && Boolean(startDate) && !disabled)}
              {...pickerConfig}
            />
            {clearable && startDate && !disabled && (
              <button
                type="button"
                aria-label="Clear start time"
                onClick={() => onChange([null, endDate ? format(endDate, dateFormat) : null])}
                className="absolute right-0 top-0 flex h-9 w-7 shrink-0 cursor-pointer items-center justify-center text-theme-text-secondary transition-colors duration-300 hover:text-danger"
              >
                <IoCloseOutline />
              </button>
            )}
          </div>

          <span className="text-sm text-theme-text-muted">-</span>

          <div className="relative flex-1">
            <DatePicker
              selected={endDate}
              portalId="root"
              onChange={(date: Date | null) => {
                const startStr = startDate ? format(startDate, dateFormat) : null
                const endStr = date ? format(date, dateFormat) : null
                onChange([startStr, endStr])
              }}
              dateFormat={dateFormat}
              placeholderText={placeholder ?? `${dateFormat} (Akhir)`}
              timeIntervals={timeIntervals}
              timeCaption="Selesai"
              minTime={startDate ?? undefined}
              disabled={disabled}
              wrapperClassName="w-full block"
              className={baseInputClass(clearable && Boolean(endDate) && !disabled)}
              {...pickerConfig}
            />
            {clearable && endDate && !disabled && (
              <button
                type="button"
                aria-label="Clear end time"
                onClick={() => onChange([startDate ? format(startDate, dateFormat) : null, null])}
                className="absolute right-0 top-0 flex h-9 w-7 shrink-0 cursor-pointer items-center justify-center text-theme-text-secondary transition-colors duration-300 hover:text-danger"
              >
                <IoCloseOutline />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Mode SINGLE atau RANGE untuk Tanggal / Bulan / Tahun */
        <div className="relative w-full">
          {selectsRange ? (
            <DatePicker
              id={name}
              selectsRange
              startDate={startDate}
              endDate={endDate}
              portalId="root"
              onChange={(dates: [Date | null, Date | null]) => {
                const [start, end] = dates
                if (!start && !end) {
                  onChange([null, null])
                  return
                }
                onChange([
                  start ? format(start, dateFormat) : null,
                  end ? format(end, dateFormat) : null
                ])
              }}
              dateFormat={dateFormat}
              placeholderText={placeholder ?? `${dateFormat} - ${dateFormat}`}
              timeIntervals={timeIntervals}
              timeCaption="Waktu"
              minDate={parsedMinDate}
              maxDate={parsedMaxDate}
              disabled={disabled}
              wrapperClassName="w-full block"
              className={baseInputClass(clearable && hasValue && !disabled)}
              {...pickerConfig}
            />
          ) : (
            <DatePicker
              id={name}
              selected={selectedDate}
              portalId="root"
              onChange={(date: Date | null) => {
                if (!date) {
                  onChange('')
                  return
                }
                onChange(format(date, dateFormat))
              }}
              dateFormat={dateFormat}
              placeholderText={placeholder ?? dateFormat}
              timeIntervals={timeIntervals}
              timeCaption="Waktu"
              minDate={parsedMinDate}
              maxDate={parsedMaxDate}
              disabled={disabled}
              wrapperClassName="w-full block"
              className={baseInputClass(clearable && hasValue && !disabled)}
              {...pickerConfig}
            />
          )}

          {clearable && hasValue && !disabled && (
            <button
              type="button"
              aria-label="Clear"
              onClick={() => onChange(selectsRange ? [null, null] : '')}
              className="absolute right-0 top-0 flex h-9 w-7 shrink-0 cursor-pointer items-center justify-center text-theme-text-secondary transition-colors duration-300 hover:text-danger"
            >
              <IoCloseOutline />
            </button>
          )}
        </div>
      )}

      {error && <p className="text-sm text-danger">{error}</p>}
    </div>
  )
}

const FormDate = (props: FormDateProps) => {
  const formContext = useFormContext()

  if (formContext?.control && props.name) {
    return (
      <Controller
        name={props.name}
        control={formContext.control}
        render={({ field, fieldState: { error } }) => (
          <BaseDateInput
            {...props}
            value={field.value}
            onChange={(val) => {
              field.onChange(val)
              props.onChange?.(val)
            }}
            error={props.error ?? error?.message}
          />
        )}
      />
    )
  }

  return (
    <BaseDateInput
      {...props}
      value={props.value}
      onChange={(val) => props.onChange?.(val)}
      error={props.error}
    />
  )
}

export default FormDate