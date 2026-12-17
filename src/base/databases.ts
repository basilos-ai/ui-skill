type DataTable = {
  name: string
  description: string
  created: string
  edited: string
}

export type Database = DataTable & {
  id: string
  tables: DataTable[]
  icon?: 'database' | 'bot'
}

export const initialDatabases: Database[] = [
  {
    id: 'admin',
    name: 'admin',
    description: '',
    created: '2026-10-01 16:55:48',
    edited: '2026-11-27 19:11:22',
    tables: [],
  },
  {
    id: 'base2',
    name: 'base2',
    icon: 'database',
    description: '',
    created: '2026-10-21 16:25:58',
    edited: '2026-10-21 17:11:43',
    tables: [
      {
        name: '数据表 1',
        description: '',
        created: '2026-10-21 16:25:58',
        edited: '2026-10-21 17:11:43',
      },
    ],
  },
  {
    id: 'ten',
    name: '10’s database',
    description: '',
    created: '2026-10-23 14:42:10',
    edited: '2026-10-23 14:42:10',
    tables: [
      {
        name: '数据表 1',
        description: '',
        created: '2026-10-23 14:42:10',
        edited: '2026-10-23 14:42:10',
      },
    ],
  },
  {
    id: 'test',
    name: 'test_demo',
    description: 'resolutions_test_ENV',
    created: '2026-10-28 15:17:56',
    edited: '2026-10-28 15:17:56',
    tables: [
      {
        name: 'resolutions',
        description: '测试环境',
        created: '2026-10-28 15:17:56',
        edited: '2026-10-28 15:17:56',
      },
    ],
  },
  {
    id: 'auth',
    name: 'Auth Center',
    icon: 'bot',
    description: '',
    created: '2026-12-04 21:16:13',
    edited: '2026-12-04 21:16:13',
    tables: [
      {
        name: '应用',
        description: '',
        created: '2026-12-04 21:16:13',
        edited: '2026-12-04 21:16:13',
      },
      {
        name: '授权记录',
        description: '',
        created: '2026-12-04 21:16:13',
        edited: '2026-12-04 21:16:13',
      },
    ],
  },
  {
    id: 'team',
    name: 'TP Team',
    description: '',
    created: '2026-12-07 16:00:39',
    edited: '2026-12-07 16:00:39',
    tables: [
      {
        name: '团队成员',
        description: '',
        created: '2026-12-07 16:00:39',
        edited: '2026-12-07 16:00:39',
      },
      {
        name: '任务',
        description: '',
        created: '2026-12-07 16:00:39',
        edited: '2026-12-07 16:00:39',
      },
    ],
  },
]

export function timestamp() {
  const now = new Date()
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000)
  return local.toISOString().slice(0, 19).replace('T', ' ')
}
