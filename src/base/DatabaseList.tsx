import { useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogContent,
  DialogTitle,
} from '@ui-sdk/react/dialog'
import { Field, FieldLabel } from '@ui-sdk/react/field'
import { Input, InputClear, InputGroup } from '@ui-sdk/react/input'
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@ui-sdk/react/menu'
import { Textarea } from '@ui-sdk/react/textarea'
import {
  ArrowDown,
  ArrowUp,
  Bot,
  ChevronRight,
  Database as DatabaseIcon,
  Ellipsis,
  GripVertical,
  Pencil,
  Plus,
  Search,
  Table2,
  Trash2,
  X,
} from 'lucide-react'
import { initialDatabases, timestamp, type Database } from './databases'

type Action = { type: 'create' } | { type: 'edit' | 'delete'; row: Database }

function DatabaseDialog({
  action,
  rows,
  onChange,
  onClose,
}: {
  action: Action
  rows: Database[]
  onChange: (rows: Database[]) => void
  onClose: () => void
}) {
  const row = action.type === 'create' ? undefined : action.row
  const [name, setName] = useState(row?.name ?? '')
  const [description, setDescription] = useState(row?.description ?? '')
  const duplicate = rows.some(
    (entry) => entry !== row && entry.name.toLowerCase() === name.trim().toLowerCase(),
  )

  function save() {
    if (!name.trim() || duplicate) return
    const values = { name: name.trim(), description: description.trim(), edited: timestamp() }
    if (row) {
      onChange(rows.map((item) => (item === row ? { ...row, ...values } : item)))
    } else {
      onChange([
        ...rows,
        { ...values, id: crypto.randomUUID(), created: values.edited, tables: [] },
      ])
    }
  }

  return (
    <div data-example="base/dialog">
      <Dialog
        open
        onOpenChange={(open) => {
          if (!open) onClose()
        }}
      >
        <DialogBackdrop />
        <DialogContent className="base-dialog">
          {action.type === 'delete' ? (
            <>
              <DialogTitle className="wrap-anywhere">删除数据库「{action.row.name}」？</DialogTitle>
              <div data-slot="row">
                <DialogClose>取消</DialogClose>
                <Button
                  data-variant="destructive"
                  onClick={() => onChange(rows.filter((item) => item !== row))}
                >
                  删除
                </Button>
              </div>
            </>
          ) : (
            <>
              <DialogTitle>{row ? '编辑数据库' : '新建数据库'}</DialogTitle>
              <form
                onSubmit={(event) => {
                  event.preventDefault()
                  save()
                }}
              >
                <Field>
                  <FieldLabel>数据库名称</FieldLabel>
                  <Input
                    required
                    autoComplete="off"
                    value={name}
                    onValueChange={setName}
                    placeholder="请输入数据库名称"
                    aria-invalid={duplicate}
                  />
                  {duplicate && (
                    <span className="text-xs text-destructive" role="alert">
                      数据库名称已存在
                    </span>
                  )}
                </Field>
                <Field>
                  <FieldLabel>描述</FieldLabel>
                  <Textarea
                    value={description}
                    onValueChange={setDescription}
                    placeholder="请输入描述"
                  />
                </Field>
                <div data-slot="row">
                  <DialogClose type="button">取消</DialogClose>
                  <Button type="submit" disabled={!name.trim() || duplicate}>
                    {row ? '保存' : '创建'}
                  </Button>
                </div>
              </form>
            </>
          )}
          <DialogClose aria-label="关闭">
            <X />
          </DialogClose>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function DataTables({ database }: { database: Database }) {
  return (
    <div className="base-detail space-y-2 px-6 py-3 wrap-anywhere">
      <div className="base-detail-description text-muted-foreground">
        描述　{database.description || '-'}
      </div>
      <div className="base-detail-dates text-muted-foreground">
        <div>创建时间　{database.created}</div>
        <div>编辑时间　{database.edited}</div>
      </div>
      <div className="base-subtable overflow-x-auto rounded-md border bg-background">
        <table aria-label={database.name + ' 的数据表'} className="w-full table-fixed text-left">
          <thead>
            <tr>
              <th scope="col">数据表名称</th>
              <th scope="col">描述</th>
              <th scope="col">创建时间</th>
              <th scope="col">编辑时间</th>
            </tr>
          </thead>
          <tbody>
            {database.tables.map((table) => (
              <tr key={table.name} className="hover:bg-muted/50">
                <td>
                  <span className="flex items-center gap-2">
                    <Table2 className="shrink-0" size="var(--icon-md)" />
                    <span className="truncate" title={table.name}>
                      {table.name}
                    </span>
                  </span>
                </td>
                <td className="truncate" title={table.description}>
                  {table.description || '-'}
                </td>
                <td>{table.created}</td>
                <td>{table.edited}</td>
              </tr>
            ))}
            {!database.tables.length && (
              <tr>
                <td colSpan={4} className="base-empty">
                  <div className="sticky left-0 w-[100cqi] text-center">暂无数据</div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export function DatabaseList() {
  const [rows, setRows] = useState(initialDatabases)
  const [search, setSearch] = useState('')
  const [expanded, setExpanded] = useState<string[]>([])
  const [action, setAction] = useState<Action | null>(null)
  const [dragging, setDragging] = useState<string | null>(null)
  const [target, setTarget] = useState<string | null>(null)
  const query = search.trim().toLowerCase()
  const visible = rows.filter(({ name, description }) =>
    [name, description].some((value) => value.toLowerCase().includes(query)),
  )

  function move(from: number, to: number) {
    if (from < 0 || to < 0 || from === to || to >= visible.length) return
    const ordered = [...visible]
    const [moved] = ordered.splice(from, 1)
    ordered.splice(to, 0, moved)
    // Only reorder matching rows, preserving the slots of filtered-out databases.
    let index = 0
    setRows(rows.map((row) => (visible.includes(row) ? ordered[index++] : row)))
  }

  return (
    <div className="base-list">
      <div data-example="base/toolbar" className="mb-4 flex flex-wrap items-center gap-3">
        <Button onClick={() => setAction({ type: 'create' })}>
          <Plus />
          新建数据库
        </Button>
        <InputGroup>
          <Search />
          <Input
            aria-label="搜索数据库名称或描述"
            placeholder="搜索数据库名称或描述"
            value={search}
            onValueChange={setSearch}
          />
          <InputClear aria-label="清空搜索">
            <X />
          </InputClear>
        </InputGroup>
      </div>
      <div className="rounded-md border">
        <table aria-label="数据库" className="base-table w-full table-fixed text-left">
          <thead>
            <tr>
              <th className="w-18" aria-label="排序和展开" />
              <th className="base-name" scope="col">
                数据库名称
              </th>
              <th className="base-description" scope="col">
                描述
              </th>
              <th className="base-date" scope="col">
                创建时间
              </th>
              <th className="base-date" scope="col">
                编辑时间
              </th>
              <th className="w-12" aria-label="操作" />
            </tr>
          </thead>
          {visible.map((row, index) => {
            const open = expanded.includes(row.id)
            const toggle = () =>
              setExpanded(open ? expanded.filter((id) => id !== row.id) : [...expanded, row.id])
            return (
              <tbody key={row.id}>
                <tr
                  className="hover:bg-muted/50"
                  data-drop={target === row.id && dragging !== row.id}
                  onDragOver={(event) => {
                    if (!dragging) return
                    event.preventDefault()
                    setTarget(row.id)
                  }}
                  onDrop={(event) => {
                    event.preventDefault()
                    move(
                      visible.findIndex((item) => item.id === dragging),
                      index,
                    )
                    setTarget(null)
                    setDragging(null)
                  }}
                >
                  <td>
                    <div className="flex items-center pl-1">
                      <span
                        className="grid size-8 shrink-0 cursor-grab place-items-center text-muted-foreground active:cursor-grabbing"
                        draggable
                        title="拖动排序"
                        onDragStart={(event) => {
                          event.dataTransfer.effectAllowed = 'move'
                          event.dataTransfer.setData('text/plain', row.id)
                          setDragging(row.id)
                        }}
                        onDragEnd={() => {
                          setDragging(null)
                          setTarget(null)
                        }}
                      >
                        <GripVertical size="var(--icon-md)" />
                      </span>
                      <button
                        className="icon-action ml-1 text-foreground!"
                        aria-label={(open ? '收起 ' : '展开 ') + row.name}
                        aria-expanded={open}
                        onClick={toggle}
                      >
                        <ChevronRight className={open ? 'rotate-90' : ''} size="var(--icon-md)" />
                      </button>
                    </div>
                  </td>
                  <td>
                    <button
                      className="flex max-w-full cursor-pointer items-center gap-2 rounded-sm text-left hover:underline"
                      onClick={toggle}
                      aria-expanded={open}
                    >
                      {row.icon === 'database' && <DatabaseIcon className="shrink-0" size={20} />}
                      <span className="truncate" title={row.name}>
                        {row.name}
                      </span>
                      {row.icon === 'bot' && (
                        <span className="rounded-full border px-1 py-0.5 text-muted-foreground">
                          <Bot size={12} />
                        </span>
                      )}
                    </button>
                  </td>
                  <td className="base-description truncate" title={row.description}>
                    {row.description || '-'}
                  </td>
                  <td className="base-date">{row.created}</td>
                  <td className="base-date">{row.edited}</td>
                  <td>
                    <div data-example="base/actions" className="flex justify-center">
                      <Menu
                        onAction={(value) => {
                          if (value === 'edit' || value === 'delete')
                            setAction({ type: value, row })
                          else move(index, index + (value === 'up' ? -1 : 1))
                        }}
                      >
                        <MenuTrigger data-variant="ghost" aria-label={row.name + ' 更多操作'}>
                          <Ellipsis />
                        </MenuTrigger>
                        <MenuContent>
                          <MenuItem value="edit">
                            <Pencil />
                            编辑
                          </MenuItem>
                          <MenuItem value="up" disabled={index === 0}>
                            <ArrowUp />
                            上移
                          </MenuItem>
                          <MenuItem value="down" disabled={index === visible.length - 1}>
                            <ArrowDown />
                            下移
                          </MenuItem>
                          <MenuSeparator />
                          <MenuItem value="delete" data-destructive="">
                            <Trash2 />
                            删除
                          </MenuItem>
                        </MenuContent>
                      </Menu>
                    </div>
                  </td>
                </tr>
                {open && (
                  <tr className="bg-muted/30">
                    <td colSpan={6} className="border-t-0!">
                      <DataTables database={row} />
                    </td>
                  </tr>
                )}
              </tbody>
            )
          })}
          {!visible.length && (
            <tbody>
              <tr>
                <td colSpan={6} className="text-center text-muted-foreground">
                  <p className="py-8" role="status">
                    {query ? '没有匹配的数据库' : '暂无数据库'}
                  </p>
                </td>
              </tr>
            </tbody>
          )}
        </table>
      </div>
      {action && (
        <DatabaseDialog
          action={action}
          rows={rows}
          onClose={() => setAction(null)}
          onChange={(next) => {
            setRows(next)
            if (action.type === 'delete') setExpanded(expanded.filter((id) => id !== action.row.id))
            else setSearch('')
            setAction(null)
          }}
        />
      )}
    </div>
  )
}
