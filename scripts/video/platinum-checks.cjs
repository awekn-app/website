// Repaints the app's old green set-done checks as the app's platinum done (no green anywhere, house law): the satin
// fill #DCDCE1 and the dark check #0B0B0D (awekn constants/platinum.ts done/doneOn), per frame, with anti-aliased
// edges kept. A pipe filter on raw rgb24 frames:
//   ffmpeg -i in.mp4 -f rawvideo -pix_fmt rgb24 - | node scripts/video/platinum-checks.cjs W H \
//     | ffmpeg -f rawvideo -pix_fmt rgb24 -s WxH -r 30 -i - -c:v libx264 -crf 10 -pix_fmt yuv420p loop.mp4
// then encode.sh's steps 3 and 4 (CRF ladder, posters at 0.05 s) and manifest.mjs. Used 2026-12-08 on V01 V02 V03 V27.
const W=+process.argv[2],H=+process.argv[3],FS=W*H*3;
const G=[45,206,88],DONE=[0xDC,0xDC,0xE1],ON=[0x0B,0x0B,0x0D],WH=[255,255,255];
let buf=Buffer.alloc(0),frames=0,boxesTotal=0,left=0;
const mask=new Uint8Array(W*H),lab=new Int32Array(W*H);
function proc(d){
  // 1) green mask
  for(let i=0,p=0;p<W*H;p++,i+=3){mask[p]=(d[i+1]-Math.max(d[i],d[i+2])>35)?1:0;}
  // 2) connected components -> bounding boxes
  lab.fill(0);let L=0;const boxes=[];const st=[];
  for(let p=0;p<W*H;p++){if(!mask[p]||lab[p])continue;L++;let x0=1e9,y0=1e9,x1=-1,y1=-1,n=0;st.push(p);lab[p]=L;
    while(st.length){const q=st.pop();const x=q%W,y=(q/W)|0;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      for(const r of [q-1,q+1,q-W,q+W]){if(r<0||r>=W*H)continue;if(Math.abs((r%W)-x)>1)continue;if(mask[r]&&!lab[r]){lab[r]=L;st.push(r);}}}
    if(n>=12)boxes.push([x0,y0,x1,y1]);}
  // 3) repaint each box (pad 4 px), bg sampled just outside its left edge
  for(const [bx0,by0,bx1,by1] of boxes){boxesTotal++;
    const x0=Math.max(1,bx0-4),y0=Math.max(0,by0-4),x1=Math.min(W-1,bx1+4),y1=Math.min(H-1,by1+4);
    const sx=Math.max(0,x0-3),sy=(y0+y1)>>1,si=(sy*W+sx)*3;const B=[d[si],d[si+1],d[si+2]];
    const u=G.map((v,k)=>v-B[k]),v=WH.map((q,k)=>q-B[k]);const dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2];
    const uu=dot(u,u),vv=dot(v,v),uv=dot(u,v),det=uu*vv-uv*uv;
    for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const i=(y*W+x)*3;const p=[d[i]-B[0],d[i+1]-B[1],d[i+2]-B[2]];
      const pu=dot(p,u),pv=dot(p,v);let a=(pu*vv-pv*uv)/det,b=(pv*uu-pu*uv)/det;a=Math.max(0,Math.min(1,a));b=Math.max(0,Math.min(1,b));if(a+b>1){const s=a+b;a/=s;b/=s;}
      if(a<0.04&&b<0.04)continue;const c=1-a-b;for(let k=0;k<3;k++)d[i+k]=Math.round(a*DONE[k]+b*ON[k]+c*B[k]);}}
  for(let i=0;i<d.length;i+=3)if(d[i+1]-Math.max(d[i],d[i+2])>35)left++;
  frames++;
}
process.stdin.on('data',c=>{buf=Buffer.concat([buf,c]);while(buf.length>=FS){const f=Buffer.from(buf.subarray(0,FS));buf=buf.subarray(FS);proc(f);process.stdout.write(f);}});
process.stdin.on('end',()=>{process.stderr.write(`frames=${frames} boxes=${boxesTotal} green_left=${left}\n`);});
