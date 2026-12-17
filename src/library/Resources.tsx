import { Checkbox, CheckboxIndicator } from '@ui-sdk/react/checkbox'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { ArrowDown, ArrowUp, Brackets, Check, ChevronsUpDown, Ellipsis, Minus, Type } from 'lucide-react'
import { iconFor, type Asset } from './data'

export function Tick({
  label,
  checked,
  onChange,
}: {
  label: string
  checked: boolean | 'indeterminate'
  onChange: () => void
}) {
  return (
    <span className="inline-flex align-middle" data-example="library/checkbox">
      <Checkbox aria-label={label} checked={checked} onCheckedChange={onChange}>
        <CheckboxIndicator>
          {checked === 'indeterminate' ? <Minus /> : <Check />}
        </CheckboxIndicator>
      </Checkbox>
    </span>
  )
}

export type SortKey = 'name' | 'date'
export type ResourceAction = '打开' | '重命名' | '收藏' | '分享'
type Props = {
  items: Asset[]
  columns: string[]
  selected: string[]
  onSelect: (ids: string[]) => void
  sortKey: SortKey
  descending: boolean
  sortBy: (key: SortKey) => void
  onAction: (action: ResourceAction, item: Asset) => void
  view: string
}

export function Resources({
  items,
  columns,
  selected,
  onSelect,
  sortKey,
  descending,
  sortBy,
  onAction,
  view,
}: Props) {
  const full = items.length > 0 && selected.length === items.length
  const toggle = (id: string) =>
    onSelect(selected.includes(id) ? selected.filter((i) => i !== id) : [...selected, id])
  function check(item: Asset) {
    return (
      <Tick
        label={'选择 ' + item.name}
        checked={selected.includes(item.id)}
        onChange={() => toggle(item.id)}
      />
    )
  }
  function more(item: Asset) {
    return (
      <div data-example="library/menu" className="lib-menu">
        <Menu onAction={(value) => onAction(value as ResourceAction, item)}>
          <MenuTrigger data-variant="ghost" aria-label={item.name + ' 的更多操作'}>
            <Ellipsis />
          </MenuTrigger>
          <MenuContent>
            <MenuItem value="打开">打开</MenuItem>
            <MenuItem value="重命名">重命名</MenuItem>
            <MenuItem value="收藏">{item.favorite ? '取消收藏' : '收藏'}</MenuItem>
            <MenuItem value="分享">分享</MenuItem>
          </MenuContent>
        </Menu>
      </div>
    )
  }
  function heading(key: SortKey, title: string) {
    const Icon = sortKey !== key ? ChevronsUpDown : descending ? ArrowDown : ArrowUp
    return (
      <th
        scope="col"
        aria-sort={sortKey !== key ? 'none' : descending ? 'descending' : 'ascending'}
      >
        <button className="flex items-center gap-2" onClick={() => sortBy(key)}>
          {title}
          <Icon className={sortKey === key ? '' : 'text-muted-foreground'} />
        </button>
      </th>
    )
  }

  if (!items.length)
    return (
      <p role="status" className="rounded-md border py-12 text-center text-muted-foreground">
        暂无资源
      </p>
    )

  if (view !== '列表')
    return (
      <div className="lib-cards" data-view={view}>
        {items.map((item) => {
          const Icon = iconFor(item)
          return (
            <div key={item.id} className="lib-card" data-selected={selected.includes(item.id)}>
              <div className="flex items-center justify-between">
                {check(item)}
                {more(item)}
              </div>
              <button onClick={() => onAction('打开', item)} title={item.name}>
                <Icon />
                <span className="block truncate">{item.name}</span>
                {view === '卡片' && (
                  <span className="text-xs text-muted-foreground">{item.date}</span>
                )}
              </button>
            </div>
          )
        })}
      </div>
    )

  return (
    <div className="lib-table">
      <table aria-label="资源列表" style={{ width: 48 + 150 * (2 + columns.length) + 54 }}>
        <thead>
          <tr>
            <th scope="col">
              <Tick
                label="全选"
                checked={full || (selected.length ? 'indeterminate' : false)}
                onChange={() => onSelect(full ? [] : items.map((item) => item.id))}
              />
            </th>
            {heading('name', '名称')}
            {heading('date', '上传时间')}
            {columns.map((label) => (
              <th scope="col" key={label}>
                <span className="flex items-center gap-1">
                  {label === '业务版本' ? <Type /> : <Brackets />}
                  {label}
                </span>
              </th>
            ))}
            <th scope="col" aria-label="操作" />
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const Icon = iconFor(item)
            return (
              <tr key={item.id} aria-selected={selected.includes(item.id)}>
                <td>{check(item)}</td>
                <td>
                  <button
                    className="flex w-full items-center gap-2"
                    title={item.name}
                    onClick={() => onAction('打开', item)}
                  >
                    <Icon />
                    <span className="truncate hover:underline">{item.name}</span>
                  </button>
                </td>
                <td title={item.date}>
                  <span className="block truncate">{item.date}</span>
                </td>
                {columns.map((label) => (
                  <td key={label}>
                    {label === '图片类型' && /\.(png|jpe?g)$/i.test(item.name)
                      ? item.name.split('.').pop()
                      : '-'}
                  </td>
                ))}
                <td>{more(item)}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
