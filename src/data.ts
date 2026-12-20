import type { Slot, Template } from './types'
export const newId = () => crypto.randomUUID()
const slots = (values: Array<[number,number,number,number,Slot['shape']?]>): Slot[] => values.map(([x,y,w,h,shape]) => ({ x,y,w,h,shape:shape || 'rectangle',rotation:0,opacity:100,filter:'none',cropX:50,cropY:50,cropScale:100 }))
export const builtInTemplates: Template[] = [
 {id:'elegant-five',name:'Elegant Wedding',category:'Wedding',description:'A balanced, editorial five-photo spread.',photoSlotCount:5,background:'#fbfaf6',slots:slots([[3,7,38,86],[44,7,24,41],[71,7,26,41],[44,52,26,41],[72,52,25,41]]),createdAt:0,isBuiltIn:true},
 {id:'romantic-three',name:'Romantic Story',category:'Wedding',description:'Hero portrait and two supporting moments.',photoSlotCount:3,background:'#f5eee6',slots:slots([[4,9,55,82],[64,12,29,36,'rounded'],[64,53,29,36,'circle']]),createdAt:0,isBuiltIn:true},
 {id:'cinematic-two',name:'Cinematic Duo',category:'Cinematic',description:'Full-width moments with an intimate detail.',photoSlotCount:2,background:'#292724',slots:slots([[3,7,94,58],[27,69,46,22]]),createdAt:0,isBuiltIn:true},
 {id:'minimal-one',name:'Minimal Portrait',category:'Minimal',description:'One hero photograph with generous space.',photoSlotCount:1,background:'#fbfaf6',slots:slots([[16,8,68,82]]),createdAt:0,isBuiltIn:true},
 {id:'modern-four',name:'Modern Grid',category:'Modern',description:'Structured but warm four-photo composition.',photoSlotCount:4,background:'#eee6d7',slots:slots([[4,8,43,82],[51,8,21,39],[75,8,21,39],[51,51,45,39]]),createdAt:0,isBuiltIn:true}
]
