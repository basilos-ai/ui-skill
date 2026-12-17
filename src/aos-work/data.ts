import { ChartColumn, Database, FileText, Globe, Presentation, Puzzle } from 'lucide-react'

export const suggestions = [
  {
    Icon: Puzzle,
    title: '安装推荐技能',
    prompt: '配置必备技能，让您的 Agent 做好工作准备',
    reply: '建议先启用文档解析、表格处理和网页检索，再根据任务选择翻译或演示文稿生成',
  },
  {
    Icon: FileText,
    title: '供应商文档摘要与翻译',
    prompt:
      '供应商提供了一份篇幅较长的英文技术文档，其中包含面料规格、认证标准、测试要求和交付条款。请提取关键内容并翻译成中文',
    reply: '可以按面料规格、认证标准、测试要求和交付条款整理中英对照表，单独标出交付日期和验收条件',
  },
  {
    Icon: Database,
    title: '多源数据清洗与合并',
    prompt:
      'SAP 门店销售、Magento 在线订单和意大利语供应商成本数据使用不同的字段名称、日期格式和数据规范，请清洗并合并这些数据',
    reply:
      '建议先统一字段名、日期和币种，以 SKU 和订单编号关联记录，再核对合并前后的订单量和总金额',
  },
  {
    Icon: ChartColumn,
    title: '售罄率分析',
    prompt:
      '销售数据和库存数据分别保存在不同附件中，业务人员很难直接判断各个 SKU 的实际销售效率。请计算各 SKU 的售罄率并找出滞销商品',
    reply:
      '以 SKU 为单位，用期间净销量除以期初可售库存与期间入库量之和，按售罄率从低到高检查库存积压',
  },
  {
    Icon: Presentation,
    title: '销售数据转演示文稿',
    prompt:
      '业务团队需要根据季度销售数据向部门负责人进行内部汇报，同时保证演示文稿符合既定品牌规范。请生成季度销售汇报大纲',
    reply: '汇报大纲可分为季度目标达成情况、渠道增长、重点品类表现、库存风险和下一季度行动计划',
  },
  {
    Icon: Globe,
    title: '可持续面料行业资讯研究',
    prompt:
      '通用搜索容易混入来源不明、重复或时效性不足的行业信息，难以直接用于业务判断。请筛选近期可持续面料行业资讯并标注来源',
    reply:
      '建议优先核对行业协会报告、认证机构公告和供应商披露，并按发布日期、材料类型和认证标准整理',
  },
]

export const workspaces = [
  '文件类型测试',
  'text agent',
  'BGPT',
  'QA 1178 · Sandbox',
  '供应链管理',
  '销售分析',
]
export const models = ['deepseek-v4-flash', 'deepseek-v4-pro', 'deepseek-v3.2']

export type Message = {
  text: string
  files: string[]
  model: string
  reply: string
}

export type Chat = {
  id: number
  title: string
  workspace: string
  messages: Message[]
}

export const sampleChats: Chat[] = suggestions.map(({ title, prompt, reply }, index) => ({
  id: index,
  title,
  workspace: '',
  messages: [{ text: prompt, files: [], model: models[0], reply }],
}))
