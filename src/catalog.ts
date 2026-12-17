import type { ComponentType } from 'react'
import { Bell, ListChecks, MessageSquare, SquareCheckBig, SquareLibrary, Table2, TvMinimal } from 'lucide-react'
import { OA } from './oa/OA'
import { Library } from './library/Library'
import { AosWork } from './aos-work/AosWork'
import { Base } from './base/Base'
import { Checklist, Feedback, Notifications } from './templates'

const modules = import.meta.glob<{ Example: ComponentType }>(
  './examples/components/*/react/*.tsx',
  { eager: true },
)

const demos = [
  ['button', 'Button', '按钮', 'button/basic'],
  ['switch', 'Switch', '开关', 'switch/basic'],
  ['rating', 'Rating', '评分', 'rating/basic'],
  ['avatar', 'Avatar', '头像', 'avatar/basic'],
  ['slider', 'Slider', '滑块', 'slider/basic'],
  ['segmented-control', 'Segmented Control', '分段控件', 'segmented-control/basic'],
  ['checkbox', 'Checkbox', '复选框', 'checkbox/basic'],
  ['radio', 'Radio', '单选框', 'radio/basic'],
  ['toggle', 'Toggle', '切换按钮', 'toggle/basic'],
  ['input', 'Input', '输入框', 'input/basic'],
  ['number-input', 'Number Input', '数字输入框', 'number-input/basic'],
  ['password-input', 'Password Input', '密码输入框', 'password-input/basic'],
  ['textarea', 'Textarea', '多行输入框', 'textarea/basic'],
  ['field', 'Field', '表单字段', 'field/input'],
  ['label', 'Label', '标签', 'label/basic'],
  ['otp-input', 'OTP Input', '验证码输入框', 'otp-input/basic'],
  ['token-input', 'Token Input', '令牌输入框', 'token-input/demo'],
  ['trigger-menu', 'Trigger Menu', '触发菜单', 'trigger-menu/demo'],
  ['file-input', 'File Input', '文件输入框', 'file-input/basic'],
  ['select', 'Select', '选择器', 'select/demo'],
  ['combobox', 'Combobox', '组合框', 'combobox/demo'],
  ['autocomplete', 'Autocomplete', '自动补全', 'autocomplete/demo'],
  ['date-input', 'Date Input', '日期输入框', 'date-input/basic'],
  ['time-input', 'Time Input', '时间输入框', 'date-input/time'],
  ['date-picker', 'Date Picker', '日期选择器', 'date-picker/basic'],
  ['calendar', 'Calendar', '日历', 'calendar/basic'],
  ['color-picker', 'Color Picker', '颜色选择器', 'color-picker/basic'],
  ['listbox', 'Listbox', '列表选择框', 'listbox/basic'],
  ['tabs', 'Tabs', '选项卡', 'tabs/basic'],
  ['pagination', 'Pagination', '分页', 'pagination/basic'],
  ['toolbar', 'Toolbar', '工具栏', 'toolbar/demo'],
  ['menu', 'Menu', '菜单', 'menu/basic'],
  ['menubar', 'Menubar', '菜单栏', 'menubar/demo'],
  ['navigation-menu', 'Navigation Menu', '导航菜单', 'navigation-menu/basic'],
  ['command', 'Command', '命令面板', 'command/demo'],
  ['tree', 'Tree', '树形控件', 'tree/demo'],
  ['accordion', 'Accordion', '手风琴', 'accordion/basic'],
  ['dialog', 'Dialog', '对话框', 'dialog/basic'],
  ['alert-dialog', 'Alert Dialog', '警告对话框', 'alert-dialog/basic'],
  ['drawer', 'Drawer', '抽屉', 'drawer/basic'],
  ['popover', 'Popover', '气泡弹窗', 'popover/basic'],
  ['hover-card', 'Hover Card', '悬停卡片', 'hover-card/basic'],
  ['tooltip', 'Tooltip', '文字提示', 'tooltip/basic'],
  ['toast', 'Toast', '消息通知', 'toast/demo'],
  ['progress', 'Progress', '进度条', 'progress/basic'],
  ['meter', 'Meter', '计量条', 'meter/basic'],
  ['separator', 'Separator', '分隔线', 'separator/basic'],
  ['carousel', 'Carousel', '轮播图', 'carousel/basic'],
  ['image-cropper', 'Image Cropper', '图片裁剪', 'image-cropper/basic'],
  ['resizable', 'Resizable', '可调整面板', 'resizable/basic'],
  ['collapsible', 'Collapsible', '折叠面板', 'collapsible/basic'],
  ['scroll-area', 'Scroll Area', '滚动区域', 'scroll-area/basic'],
  ['preferences', 'Preferences', '偏好设置', 'preferences/basic'],
  ['timeline', 'Timeline', '时间线', 'timeline/demo'],
  ['waterfall', 'Waterfall', '瀑布图', 'waterfall/network'],
] as const

export const examples = demos.map(([id, title, label, name]) => {
  const [component, file] = name.split('/')
  const { Example } = modules[`./examples/components/${component}/react/${file}.tsx`]
  return { id, title, label, name, Example }
})

export const templates = [
  { title: 'OA 审批平台', id: 'oa', Icon: SquareCheckBig, Page: OA },
  { title: 'Library', id: 'library', Icon: SquareLibrary, Page: Library },
  { title: '多维表格 - Base', id: 'base', Icon: Table2, Page: Base },
  { title: '新对话 - Aos Work', id: 'aos-work', Icon: TvMinimal, Page: AosWork },
  { title: '发布清单', id: 'checklist', Icon: ListChecks, Page: Checklist },
  { title: '通知偏好', id: 'notifications', Icon: Bell, Page: Notifications },
  { title: '体验反馈', id: 'feedback', Icon: MessageSquare, Page: Feedback },
]
