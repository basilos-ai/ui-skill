export const platform = 'OA 审批平台'
export const templates = ['员工请假申请', '采购申请单']
export const user = 'Admin-900000000001'

export type Approval = {
  id: string
  title: string
  type: string
  status: '已通过' | '审批中'
  created: string
}

export const purchase: Approval = {
  id: 'c44238f2-6590-437d-a539-b52d5edc5c7c',
  title: '采购申请单',
  type: '采购申请单',
  status: '已通过',
  created: '2026-12-16 11:31:56',
}

export const messages = [
  {
    type: '结果',
    title: '审批已通过',
    text: `您的审批单 ${purchase.id} 已通过`,
    time: '2026/12/16 11:33:01',
  },
  {
    type: '待办',
    title: '您有新的待审批任务',
    text: `审批单 ${purchase.id} 等待您处理（环节：直属主管审批）`,
    time: '2026/12/16 11:31:56',
  },
]

export function localDate(date = new Date()) {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}
