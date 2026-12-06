import {} from 'koishi-plugin-blocklyx'
import { Context, icons } from '@koishijs/client'
import Page from './index.vue'
import Activity from './icons/activity.vue'

icons.register('blocklyx', Activity)

import './index.scss'

export default (ctx: Context) => {
  ctx.page({
    name: 'Blockly 可视化编程',
    path: '/blocklyx',
    icon: 'blocklyx',
    authority: 5,
    component: Page,
    fields:['blocklyx']
  })
}
