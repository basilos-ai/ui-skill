import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import {
  SegmentedControl,
  SegmentedControlIndicator,
  SegmentedControlItem,
} from '@ui-sdk/react/segmented-control'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectItemIndicator,
  SelectTrigger,
  SelectValue,
} from '@ui-sdk/react/select'
import { Check, ChevronDown, Search, X } from 'lucide-react'

type ChoiceProps = {
  label: string
  options: string[]
  value: string
  onChange: (value: string) => void
  className?: string
}

export function Choice({ label, options, value, onChange, className }: ChoiceProps) {
  return (
    <div data-example="oa/select" className={className}>
      <Select
        value={value || null}
        placeholder={label}
        onValueChange={(next) => {
          if (typeof next === 'string') onChange(next)
        }}
      >
        <SelectTrigger aria-label={label}>
          <SelectValue /> <ChevronDown />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
              <SelectItemIndicator>
                <Check />
              </SelectItemIndicator>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  )
}

export function Segments({
  label,
  options,
  value,
  onChange,
  className = '',
  counts = {},
}: ChoiceProps & {
  counts?: Record<string, number>
}) {
  return (
    <div data-example="oa/segments" className={className}>
      <SegmentedControl
        aria-label={label}
        value={value}
        onValueChange={(next) => {
          if (next) onChange(next)
        }}
      >
        <SegmentedControlIndicator />
        {options.map((option) => (
          <SegmentedControlItem key={option} value={option}>
            {option}
            {counts[option] ? (
              <span data-slot="badge" className="ml-2">
                {counts[option]}
              </span>
            ) : null}
          </SegmentedControlItem>
        ))}
      </SegmentedControl>
    </div>
  )
}

export function SearchBox({
  label,
  value,
  onChange,
  shortcut = false,
}: Pick<ChoiceProps, 'label' | 'value' | 'onChange'> & { shortcut?: boolean }) {
  return (
    <div data-example="oa/search" className="min-w-0 flex-1">
      <InputGroup>
        <Search />
        <Input
          type="search"
          id={shortcut ? 'oa-search' : undefined}
          aria-label={label}
          placeholder={label}
          value={value}
          onValueChange={onChange}
        />
        {shortcut && !value ? (
          <kbd data-slot="kbd">/</kbd>
        ) : (
          <InputClear aria-label="清空搜索">
            <X />
          </InputClear>
        )}
      </InputGroup>
    </div>
  )
}
