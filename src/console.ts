import {Context} from "koishi";
import {} from "./structure"
import {v4 as uuidV4} from "uuid";

declare module '@koishijs/plugin-console' {
  interface Events {
    'create-blocklyx-block'(uuid?:string): Promise<number>
    'save-blocklyx-block'(id:number, data:{body?:object,code?:string,name?:string}): void
    'load-blocklyx-block'(id:number): Promise<object>
    'rename-blocklyx-block'(id:number, name:string): Promise<void>
    'delete-blocklyx-block'(id:number): Promise<void>
    'set-blocklyx-block-state'(id:number,enabled:boolean): Promise<void>
  }
}

export function initializeConsoleApiBacked(ctx:Context){
  ctx.console.addListener("load-blocklyx-block",async (id:number)=>{
    return JSON.parse((await ctx.database.get("blocklyx",id,['body']))[0].body)
  },{authority:5})

  ctx.console.addListener("save-blocklyx-block",async (id:number, data)=>{
    const save_object = {}
    if(data.body)save_object['body'] = JSON.stringify(data.body)
    if(data.code)save_object['code'] = data.code
    if(data.name)save_object['name'] = data.name
    save_object ['edited'] = !data.code
    await ctx.database.set("blocklyx",id,save_object)
    setTimeout(()=>ctx.blocklyx.reload(!!data.code),0)
    //console.info(save_object)
  },{authority:5})

  ctx.console.addListener("rename-blocklyx-block",async (id:number, name:string)=>{
    await ctx.database.set("blocklyx",id,{name})
    await ctx.blocklyx.reload()
  },{authority:5})

  ctx.console.addListener("rename-blocklyx-block",async (id:number, name:string)=>{
    await ctx.database.set("blocklyx",id,{name})
    await ctx.blocklyx.reload()
  },{authority:5})

  ctx.console.addListener("delete-blocklyx-block",async (id:number)=>{
    await ctx.database.remove("blocklyx",{id})
    await ctx.blocklyx.reload()
  },{authority:5})

  ctx.console.addListener("create-blocklyx-block",async (uuid)=>{

    if(uuid){
      const blocks = await ctx.database.get("blocklyx",{uuid},['id'])
      if(blocks.length>0)return blocks[0].id
    }

    const data = await ctx.database.create('blocklyx',{
      name:'未命名Koishi代码',
      code:'',
      body:'{}',
      enabled:false,
      edited:false,
      uuid:uuid??uuidV4()
    })

    await ctx.blocklyx.reload()
    return data.id
  },{authority:5})

  ctx.console.addListener("set-blocklyx-block-state",async (id, enabled)=>{
    await ctx.database.set("blocklyx",id,{enabled})
    await ctx.blocklyx.reload(true)
  },{authority:5})
}
