import { useRef, useState } from 'react'
import { Button } from '@ui-sdk/react/button'
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@ui-sdk/react/menu'
import { Textarea } from '@ui-sdk/react/textarea'
import { Aperture, ArrowUp, Check, ChevronDown, Folder, Plus, X } from 'lucide-react'
import { models, suggestions, workspaces, type Message } from './data'

type ComposerProps = {
  initialModel?: string
  draft: string
  onDraft: (draft: string) => void
  workspace: string
  onWorkspace: (name: string) => void
  onSend: (message: Message) => void
}

export function Composer({
  initialModel,
  draft,
  onDraft,
  workspace,
  onWorkspace,
  onSend,
}: ComposerProps) {
  const [model, setModel] = useState(initialModel ?? models[0])
  const [files, setFiles] = useState<string[]>([])
  const fileInput = useRef<HTMLInputElement>(null)
  const text = draft.trim()
  const skills = text.startsWith('/')
    ? suggestions.filter((s) => s.title.includes(text.slice(1)))
    : []

  function send() {
    if (!text && !files.length) return
    const suggestion = suggestions.find(
      (item) => text.includes(item.title) || text.includes(item.prompt),
    )
    onSend({
      text,
      files,
      model,
      reply:
        suggestion?.reply ?? '这是一条本地演示回复。可以从新对话中选择示例任务，查看对应的处理思路',
    })
    setFiles([])
  }

  return (
    <div className="aos-footer">
      <form
        data-example="aos/composer"
        className="aos-composer"
        onSubmit={(event) => {
          event.preventDefault()
          send()
        }}
      >
        {skills.length > 0 && (
          <div className="aos-skills">
            {skills.map(({ title, Icon, prompt }) => (
              <Button
                key={title}
                type="button"
                data-variant="ghost"
                onClick={() => {
                  onDraft(prompt)
                  document.getElementById('aos-message')?.focus()
                }}
              >
                <Icon /> {title}
              </Button>
            ))}
          </div>
        )}
        {files.length > 0 && (
          <div className="flex gap-2 overflow-auto pb-2">
            {files.map((file) => (
              <Button
                key={file}
                type="button"
                data-variant="secondary"
                aria-label={'移除 ' + file}
                onClick={() => setFiles(files.filter((name) => name !== file))}
              >
                <span className="max-w-40 truncate">{file}</span>
                <X />
              </Button>
            ))}
          </div>
        )}
        <Textarea
          id="aos-message"
          aria-label="发送消息"
          placeholder="发送消息...  / 调用技能"
          rows={2}
          autoResize
          value={draft}
          onValueChange={onDraft}
          onKeyDown={(event) => {
            if (event.nativeEvent.isComposing) return
            if (event.key === 'Enter' && !event.shiftKey) {
              event.preventDefault()
              send()
            }
            if (event.key === 'Escape' && skills.length) onDraft('')
          }}
        />
        <div className="aos-tools">
          <input
            ref={fileInput}
            hidden
            type="file"
            multiple
            onChange={(event) => {
              const names = Array.from(event.target.files ?? [], (file) => file.name)
              setFiles([...new Set([...files, ...names])])
              event.target.value = ''
            }}
          />
          <Button
            type="button"
            data-variant="ghost"
            aria-label="添加附件"
            title="添加附件"
            onClick={() => fileInput.current?.click()}
          >
            <Plus className="size-5!" strokeWidth={1.25} />
          </Button>
          <Menu onAction={(value) => onWorkspace(value === 'none' ? '' : value)}>
            <MenuTrigger
              className="aos-workspace"
              data-variant="ghost"
              aria-label={workspace || '选择工作空间'}
            >
              <Folder />
              <span className="truncate">{workspace || '选择工作空间'}</span>
            </MenuTrigger>
            <MenuContent>
              <MenuItem value="none">不使用工作空间</MenuItem>
              {workspaces.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                  {name === workspace && <Check />}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
          <Menu onAction={setModel}>
            <MenuTrigger data-variant="ghost" className="ml-auto" aria-label={'选择模型 ' + model}>
              <Aperture className="text-violet-500 dark:text-chart-4" />
              <span className="truncate">{model}</span>
              <ChevronDown className="text-muted-foreground" />
            </MenuTrigger>
            <MenuContent>
              {models.map((name) => (
                <MenuItem key={name} value={name}>
                  {name}
                  {name === model && <Check />}
                </MenuItem>
              ))}
            </MenuContent>
          </Menu>
          <Button
            className="aos-send"
            type="submit"
            disabled={!text && !files.length}
            aria-label="发送"
          >
            <ArrowUp className="size-5!" />
          </Button>
        </div>
      </form>
      <p className="text-center text-xs text-muted-foreground">内容由 AI 生成，请核实重要信息</p>
    </div>
  )
}
