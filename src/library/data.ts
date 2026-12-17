import {
  Film,
  Grid2X2,
  PanelsTopLeft,
  Rows3,
  Clock3,
  FileCode,
  FilePlay,
  FileSpreadsheet,
  FileText,
  Folder,
  LayoutGrid,
  Presentation,
  Settings2,
  Star,
  Users,
  Image,
  File,
  FolderOpen,
} from 'lucide-react'

export type Asset = {
  id: string
  parent: string
  name: string
  date: string
  folder?: boolean
  favorite?: boolean
  shared?: boolean
  size?: number
}

export const initialAssets: Asset[] = [
  {
    id: 'company',
    parent: 'team',
    name: '企业资源',
    folder: true,
    date: '2026-10-23 19:32:10',
    favorite: true,
  },
  { id: 'test', parent: 'team', name: 'Test', folder: true, date: '2026-10-26 18:13:00' },
  {
    id: 'tp',
    parent: 'team',
    name: 'TP Team',
    folder: true,
    date: '2026-12-07 16:06:00',
    shared: true,
  },
  { id: 'calendar', parent: 'team', name: '日历图片', folder: true, date: '2026-12-08 17:42:15' },
  { id: 'book', parent: 'team', name: '工作簿1.xlsx', date: '2026-10-15 18:58:31', shared: true },
  { id: 'fashion', parent: 'team', name: 'fashion-brief-data.xlsx', date: '2026-10-15 18:58:14' },
  { id: 'ppt', parent: 'team', name: '高效PPT制作指南.pdf', date: '2026-10-15 18:59:18' },
  { id: 'beach', parent: 'team', name: 'beach.mp4', date: '2026-10-15 18:57:22' },
  {
    id: 'replay',
    parent: 'team',
    name: 'Replay_Testimonial.docx',
    date: '2026-10-15 18:56:09',
    favorite: true,
  },
  { id: 'sol', parent: 'company', name: 'SOL001', folder: true, date: '2026-10-23 19:35:11' },
  { id: 'client', parent: 'sol', name: 'F005C_标准客户实绩.json', date: '2026-10-28 12:25:00' },
  { id: 'admin', parent: 'company', name: 'admin', folder: true, date: '2026-10-23 19:35:10' },
  { id: 'poster', parent: 'calendar', name: '十二月日历.png', date: '2026-12-08 17:45:32' },
  { id: 'manual', parent: 'test', name: '测试说明.pdf', date: '2026-10-26 18:15:11' },
  { id: 'plan', parent: 'tp', name: '项目进度.xlsx', date: '2026-12-07 16:10:00' },
  { id: 'personal', parent: 'mine', name: '我的文档', folder: true, date: '2026-12-10 10:20:00' },
  { id: 'board', parent: 'mine', name: '项目画板.canvas', date: '2026-12-11 14:36:00' },
  { id: 'notes', parent: 'personal', name: '会议记录.docx', date: '2026-12-11 14:45:00' },
]

export const sections = [
  { id: 'recent', name: '最近访问', Icon: Clock3 },
  { id: 'shared', name: '与我共享', Icon: Users },
  { id: 'favorites', name: '收藏夹', Icon: Star },
  { id: 'boards', name: '我的画板', Icon: Presentation },
  { id: 'folders', name: '全部文件夹', Icon: FolderOpen },
  { id: 'files', name: '全部文件', Icon: File },
  { id: 'projects', name: '项目', Icon: LayoutGrid },
]

export const extraTabs = [...sections, { id: 'rules', name: '规则', Icon: Settings2 }]
export const initialTabs = [
  'company',
  'team',
  'replay',
  'test',
  'sol',
  'client',
  'admin',
  'rules',
  'favorites',
  'projects',
]
export const columns = [
  '业务版本',
  'aaa',
  '业务线',
  '品类',
  '图片类型',
  '颜色',
  '品牌',
  '年份',
  '季节',
  '部门',
  '区域',
  '来源',
  '产品系列',
  '面料',
  '供应商',
  '负责人',
  '标签',
  '备注',
]
export const roots = ['team', 'mine']

export function iconFor(asset: Asset) {
  if (asset.folder) return Folder
  if (/\.(xlsx?|csv)$/i.test(asset.name)) return FileSpreadsheet
  if (/\.(mp4|mov)$/i.test(asset.name)) return FilePlay
  if (/\.(json|html)$/i.test(asset.name)) return FileCode
  if (/\.(png|jpe?g|webp)$/i.test(asset.name)) return Image
  return FileText
}

export function pathTo(id: string, assets: Asset[]): string[] {
  const item = assets.find((asset) => asset.id === id)
  return item ? [...pathTo(item.parent, assets), id] : [id]
}

export function timestamp() {
  return new Date().toLocaleString('sv-SE')
}

export const views = [
  { name: '列表', Icon: Rows3 },
  { name: '网格', Icon: Grid2X2 },
  { name: '卡片', Icon: PanelsTopLeft },
  { name: '胶片', Icon: Film },
]
