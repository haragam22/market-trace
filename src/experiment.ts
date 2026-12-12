export const concepts=[
 {copy:'Big play. Small price.',element:'A 25% badge sits beside the toy car.',opening:'Open on the car rolling into frame.'},
 {copy:'Build something wonderful.',element:'The green tower is shown with its roof lifted above the base.',opening:'Open on the roof snapping into place.'},
 {copy:'Unbox your next adventure.',element:'Two hands reach toward the open package.',opening:'Open with the assembled toy before revealing the package.'}
]
export type Experiment={ad:number,control:number,treatment:number,production:number,proposed:boolean}
export const draft:Experiment={ad:1,control:6500,treatment:6500,production:2000,proposed:false}
export function experimentCost(e:Experiment,reserve:number){const amounts=[e.control,e.treatment,e.production],total=amounts.reduce((a,b)=>a+b,0);return {total,fits:amounts.every(x=>Number.isSafeInteger(x)&&x>=0)&&e.control>0&&e.treatment>0&&total<=reserve}}

