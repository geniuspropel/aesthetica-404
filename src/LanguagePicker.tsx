import { Dropdown } from './Dropdown'

const languages = [
  ['en', 'English'],
  ['fr', 'French'],
  ['de', 'German'],
  ['es', 'Spanish'],
  ['la', 'Latin'],
  ['eg', 'Ancient Egyptian'],
  ['tl', 'Klingon'],
  ['mix', 'Surprise me'],
] as const

export function LanguagePicker({
  value,
  onChange,
  label = 'Language',
  above = false,
}: {
  value: string
  onChange: (value: string) => void
  label?: string
  above?: boolean
}) {
  return (
    <Dropdown
      label={label}
      caption="Language"
      choices={languages}
      placeholder="Choose a language"
      value={value}
      onChange={onChange}
      above={above}
    />
  )
}
