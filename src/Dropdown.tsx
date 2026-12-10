import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'

export function Dropdown({
  value,
  onChange,
  label,
  caption = label,
  choices,
  placeholder = 'Choose an option',
  above = false,
}: {
  value: string
  onChange: (value: string) => void
  label: string
  caption?: string
  choices: readonly (readonly [string, string])[]
  placeholder?: string
  above?: boolean
}) {
  const [open, setOpen] = useState(false)
  const picker = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)
  const options = useRef<HTMLDivElement>(null)
  const id = useId()
  const selected = choices.find(([code]) => code === value)?.[1]

  useEffect(() => {
    if (!open) return
    const buttons = options.current?.querySelectorAll('button')
    const current = options.current?.querySelector<HTMLButtonElement>(
      '[aria-pressed="true"]',
    )
    const first = current ?? buttons?.[0]
    first?.focus()

    const dismissOutside = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !picker.current?.contains(event.target)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('pointerdown', dismissOutside)
    return () => document.removeEventListener('pointerdown', dismissOutside)
  }, [open])

  const close = () => {
    setOpen(false)
    trigger.current?.focus()
  }

  return (
    <div
      className="dropdown"
      data-placement={above ? 'above' : 'below'}
      ref={picker}
      onBlur={(event) => {
        if (
          event.relatedTarget &&
          !event.currentTarget.contains(event.relatedTarget)
        ) {
          setOpen(false)
        }
      }}
      onKeyDown={(event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return
        if (open) event.stopPropagation()
        if (open && event.key === 'Escape') {
          event.preventDefault()
          close()
          return
        }
        if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
        event.preventDefault()
        if (!open) {
          setOpen(true)
          return
        }
        const buttons = Array.from(
          options.current?.querySelectorAll('button') ?? [],
        )
        const index = buttons.findIndex(
          (button) => button === document.activeElement,
        )
        const step = event.key === 'ArrowDown' ? 1 : -1
        buttons[(index + step + buttons.length) % buttons.length]?.focus()
      }}
    >
      <span id={id + '-label'}>{caption}</span>
      <button
        type="button"
        ref={trigger}
        className="dropdown__trigger"
        aria-label={label + ', ' + (selected ?? placeholder)}
        aria-expanded={open}
        aria-controls={id + '-options'}
        onClick={() => setOpen(!open)}
      >
        {selected ?? placeholder}
        <ChevronDown size={16} aria-hidden="true" />
      </button>
      <div
        id={id + '-options'}
        ref={options}
        className="dropdown__options"
        role="group"
        aria-labelledby={id + '-label'}
        hidden={!open}
      >
        {choices.map(([code, name]) => (
          <button
            type="button"
            key={code}
            data-value={code}
            aria-pressed={value === code}
            onClick={() => {
              onChange(code)
              close()
            }}
          >
            {name}
            {value === code && <Check size={15} aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  )
}
