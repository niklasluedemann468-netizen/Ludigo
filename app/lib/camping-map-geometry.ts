export type GeoPoint={latitude:number;longitude:number};
export function validCoordinate(value:unknown,min:number,max:number):number|null{
 if((typeof value!=='number'&&typeof value!=='string')||String(value).trim()==='')return null;
 const n=Number(value);return Number.isFinite(n)&&n>=min&&n<=max?n:null;
}
export function readPoint(item:{latitude?:unknown;longitude?:unknown}):GeoPoint|null{
 const latitude=validCoordinate(item.latitude,-85,85),longitude=validCoordinate(item.longitude,-180,180);
 return latitude!==null&&longitude!==null&&(latitude!==0||longitude!==0)?{latitude,longitude}:null;
}
export type Pixel={x:number;y:number};
export type View={center:GeoPoint;zoom:number};
export function project(p:GeoPoint,zoom:number):Pixel{const size=256*2**zoom,lat=Math.max(-85,Math.min(85,p.latitude))*Math.PI/180;return{x:(p.longitude+180)/360*size,y:(1-Math.log(Math.tan(lat)+1/Math.cos(lat))/Math.PI)/2*size};}
export function unproject(p:Pixel,zoom:number):GeoPoint{const size=256*2**zoom,longitude=((p.x/size*360)%360+360)%360-180,latitude=Math.atan(Math.sinh(Math.PI*(1-2*p.y/size)))*180/Math.PI;return{longitude,latitude:Math.max(-85,Math.min(85,latitude))};}
export function fitView(points:GeoPoint[],width:number,height:number):View{
 if(!points.length)return{center:{latitude:49,longitude:10},zoom:4};
 if(points.length===1)return{center:points[0],zoom:12};
 const pixels=points.map(p=>project(p,0)),xs=pixels.map(p=>p.x),ys=pixels.map(p=>p.y);
 const minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const zoom=Math.max(2,Math.min(12,Math.floor(Math.log2(Math.min(Math.max(100,width-110)/Math.max(0.1,maxX-minX),Math.max(100,height-110)/Math.max(0.1,maxY-minY))))));
 return{center:unproject({x:(minX+maxX)/2,y:(minY+maxY)/2},0),zoom};
}
export function panView(view:View,dx:number,dy:number):View{const p=project(view.center,view.zoom);return{...view,center:unproject({x:p.x+dx,y:p.y+dy},view.zoom)};}
export function tilesFor(view:View,width:number,height:number){
 const center=project(view.center,view.zoom),left=center.x-width/2,top=center.y-height/2,range=2**view.zoom;
 const result:{x:number;y:number;left:number;top:number;key:string}[]=[];
 for(let iy=Math.max(0,Math.floor(top/256));iy<=Math.min(range-1,Math.floor((top+height-1)/256));iy++)for(let ix=Math.floor(left/256);ix<=Math.floor((left+width-1)/256);ix++){
 result.push({x:((ix%range)+range)%range,y:iy,left:ix*256-left,top:iy*256-top,key:view.zoom+':'+ix+':'+iy});
 }
 return {tiles:result,left,top,center};
}
