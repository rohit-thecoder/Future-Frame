import {z} from 'zod'
const s=z.string().max(2500),date=z.iso.date(),num=z.number().min(0).max(10000)
export const task=z.object({name:s.min(1),h:num.positive(),done:z.boolean().optional(),note:s.optional(),date:date.optional()})
export const schema=z.object({name:s,mode:s,gs:z.array(z.object({title:s.min(1),why:s,cat:s,scene:s,motive:s,start:s.optional(),skill:s,backup:s,img:z.string().regex(/^(\/[0-5]\.webp|data:image\/(jpeg|webp|png);base64,[A-Za-z0-9+/=]+)$/),crop:num.optional(),pause:z.boolean().optional(),tasks:z.array(task).min(1).max(100)})).min(1).max(6),p:z.object({hours:num,busy:num,rest:num.int(),n:num.int().positive(),end:date,days:z.array(z.number().int().min(0).max(6)).min(1),budget:num}),letter:s.optional(),reflection:s.optional()})
