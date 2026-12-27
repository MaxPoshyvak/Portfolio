/* GLSL. Comments must stay at the end of a line. C: height of the canvas and how much of it is below the viewport. */
export const SCREEN_VS = `#version 300 es
in vec2 a;out vec2 v;void main(){v=a*.5+.5;gl_Position=vec4(a,0,1);}`;
export const RIPPLE_FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;uniform sampler2D s;uniform vec2 px;uniform vec4 d[8];uniform float asp;
void main(){vec4 c=texture(s,v);
float n=(texture(s,v+vec2(px.x,0)).r+texture(s,v-vec2(px.x,0)).r+texture(s,v+vec2(0,px.y)).r+texture(s,v-vec2(0,px.y)).r)*.25;
float vel=(c.g+(n-c.r)*1.7)*.986;float h=(c.r+vel)*.9985;
for(int i=0;i<8;i++){vec2 q=(v-d[i].xy)*vec2(1.,asp);h+=d[i].w*exp(-dot(q,q)/(d[i].z*d[i].z));}
o=vec4(clamp(h,-2.,2.),clamp(vel,-1.,1.),0,1);}`;
export const SCENE_FS = `#version 300 es
precision highp float;in vec2 v;out vec4 o;
#ifndef LITE
#define LITE 0
#endif
uniform vec2 R,C;uniform float w,t,tod,simOn,amb,tilt,simK,top2;uniform vec4 cam;uniform float foc;uniform vec2 M,sp;uniform sampler2D S,A,B,K;
uniform vec4 ra,rb;uniform vec2 lod;uniform vec3 ia,ib,ga,gb; // rect cx,w,h,drop ; info kind,on,rise
float hs(float n){return fract(sin(n*127.1)*43758.5453);}
float hs2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs2(i),hs2(i+vec2(1,0)),f.x),mix(hs2(i+vec2(0,1)),hs2(i+vec2(1,1)),f.x),f.y);}
vec3 key(vec3 a,vec3 b,vec3 c,vec3 d){return tod<.5?mix(a,b,tod/.5):tod<.8?mix(b,c,smoothstep(.5,.8,tod)):mix(c,d,(tod-.8)/.2);}
float simH(vec2 q){return simOn>.5?texture(S,q).r:0.;}
vec4 obj(vec2 p,sampler2D T,vec4 r,vec3 k,float L){
 if(k.y<.5)return vec4(0);
 float lift=simH(vec2(p.x/R.x,.03))*5.+sin(p.x*.006+t*.9)*2.2*amb;
 float base=w-r.w-(1.-k.z)*(r.z+40.);
 vec2 q=vec2(p.x-r.x,p.y-base-(k.x<.5?lift*1.5:lift*.35));
 float py=q.y/r.z;
 if(k.x>.5)q.x/=1.+M.x*.05*(q.x/r.y);
 vec2 u=vec2(q.x/r.y+.5,py+(k.x>.5?M.x*.03*(q.x/r.y):0.));
 if(u.x<0.||u.x>1.||u.y<0.||u.y>1.)return vec4(0);
 if(k.x<.5){float a=textureLod(T,vec2(u.x,1.-u.y),L).a;return vec4(mix(vec3(.80,.92,.93),vec3(1.),u.y)*a,a);}
 vec2 e=abs(vec2(q.x,(u.y-.5)*r.z))-vec2(r.y,r.z)*.5+12.;
 float a=1.-smoothstep(-.8,.8,length(max(e,0.))-12.);
 return vec4(textureLod(T,vec2(u.x,1.-u.y),L).rgb*a,a);}
vec3 scene(vec2 p,float st,float ref){
 float y=max(p.y-w,0.),h=clamp(y/max(R.y-w,R.y*.30),0.,1.);
 vec3 hor=key(vec3(.075,.205,.240),vec3(.13,.36,.42),vec3(.97,.70,.54),vec3(.93,.955,.93));
 vec3 top=key(vec3(.012,.040,.056),vec3(.020,.105,.150),vec3(.30,.53,.61),vec3(.52,.77,.86));
 vec3 c=mix(hor,top,pow(h,.62));
 float night=1.-smoothstep(.45,.75,tod),dawn=smoothstep(.55,.82,tod)*(1.-smoothstep(.88,1.,tod));
 vec2 sun=vec2(R.x*.70,w+(tod-.72)*R.y*.9);float sd=length((p-sun)/R.y);
 c+=dawn*(vec3(1.,.62,.34)*exp(-sd*5.)*.5+vec3(1.,.88,.7)*smoothstep(.052,.048,sd));
 vec2 g=(p-vec2(ra.x,w+ra.z*.35))/vec2(max(ra.y,1.),max(ra.z,1.));c+=ga*ia.z*exp(-dot(g,g)*1.5)*.62;
 g=(p-vec2(rb.x,w+rb.z*.35))/vec2(max(rb.y,1.),max(rb.z,1.));c+=gb*ib.z*exp(-dot(g,g)*1.5)*.62;
 vec2 sc=floor(p/38.);float sr=LITE==1&&(ref>.5||tod>=1.)?0.:hs2(sc);if(sr>.86){vec2 so=(vec2(hs2(sc+3.),hs2(sc+7.))*.8+.1)*38.;float sl=length(p-sc*38.-so);c+=night*(1.-tod)*smoothstep(1.3,.2,sl)*h*(.45+.4*sin(t*1.3*amb+sr*99.));}
 float bh=min(R.y*.40,R.x*.36),k=0.,lit=0.;if(y<bh){vec4 kt=textureLod(K,vec2(.2333-(p.x-R.x*mix(.78,.42,M.y)+M.x*9.)/(bh*6.667),1.-y/bh),0.);k=kt.a;lit=kt.r;}
 vec3 bank=mix(top*.45,hor*vec3(.70,.74,.79),smoothstep(.42,.8,tod));float dy=smoothstep(.42,.8,tod);bank=mix(bank,hor*1.02,dy*.72*pow(1.-clamp(y/bh,0.,1.),1.6));bank*=1.-lit*dy*.16;c=mix(c,bank,k)+lit*k*night*vec3(1.,.68,.34)*.75;
 float cell=74.,ci=floor(p.x/cell);
 if(LITE==0||(night>0.&&y*st<44.))for(float j=-1.;j<=1.;j++){float n=ci+j,q=hs(n*1.7);if(q<.3)continue;vec2 L=vec2((n+.2+.6*hs(n+4.))*cell,w+4.+13.*hs(n+9.));vec2 dl=p-L;dl.y*=st;float r=length(dl);
  vec3 lc=mix(vec3(1.,.66,.32),vec3(1.,.86,.66),hs(n+2.));c+=night*lc*(exp(-r*r*.28)*1.1+exp(-r*.17)*.26)*(.5+.6*q);}
 float fade=1.-ref*smoothstep(R.y*.13,R.y*.30,y);
 vec4 a=obj(p,A,ra,ia,lod.x+ref*.7);c=mix(c,a.rgb/max(a.a,.001),a.a*mix(1.,.62,ref)*fade);
 a=obj(p,B,rb,ib,lod.y+ref*.7);c=mix(c,a.rgb/max(a.a,.001),a.a*mix(1.,.62,ref)*fade);
 return c;}
// water straight below us: a few long, slow swells lit by the moon. wp is a point on the river, 1 unit = 1 px when looking down
vec3 below(vec2 wp,vec3 nd,vec2 rip){
 float T=t*amb;vec2 g=vec2(0);float hh=0.;vec2 wq=wp+vec2(ns(wp*.0031+T*.04),ns(wp*.0031+17.-T*.03))*150.;
 for(int i=0;i<(LITE==1?7:12);i++){float f=float(i)*(LITE==1?12./7.:1.),k=.0075*pow(1.36,f),a=1.25+sin(f*2.4)*.95;vec2 d=vec2(cos(a),sin(a));float ph=dot(d,wq)*k+T*(.34+f*.085)+f*1.9+sin(dot(wq,vec2(-d.y,d.x))*k*.45+f)*1.3;float am=(LITE==1?.039:.030)*pow(1.035,f);g+=d*cos(ph)*am;hh+=sin(ph)*pow(.62,f);}
 g+=rip;vec3 N=normalize(vec3(-g.x,1.,-g.y)),Rr=reflect(nd,N),L=normalize(vec3(.27,.93,.20));
 float fr=.13+.87*pow(1.-clamp(dot(-nd,N),0.,1.),5.);
 vec3 c=mix(vec3(.007,.046,.064),vec3(.016,.098,.124),smoothstep(-1.6,1.8,hh)*.75);
 c+=mix(vec3(.03,.10,.13),vec3(.30,.62,.70),smoothstep(-.35,.62,Rr.x*.75+Rr.z*.55))*fr;
 c+=vec3(.16,.42,.48)*dot(g,vec2(.45,.80))*.22;
 float m=max(dot(Rr,L),0.);c+=vec3(.70,.88,.95)*(smoothstep(.9958,.9996,m)*.40+pow(m,120.)*.13+pow(m,14.)*.045);
 return max(c,0.);}
void main(){
 vec2 p=vec2(v.x*R.x,v.y*C.x-C.y),s0=p/R;vec3 c;float bw=0.;vec2 wp=vec2(0);vec3 nd=vec3(0);
 if(tilt>.0005){ // pitch the camera: every pixel becomes a ray, the far bank and the river stay where they are
  vec2 q=(p-R*.5)/foc;vec3 dr=vec3(q.x,q.y*cam.y-cam.x,cam.y+q.y*cam.x);
  vec2 pb=R*.5+foc*vec2(dr.x,dr.y*cam.w+dr.z*cam.z)/max(dr.z*cam.w-dr.y*cam.z,.05);
  if(dr.y<0.){nd=normalize(dr);bw=smoothstep(.34,.64,-nd.y);wp=dr.xz*(foc/-dr.y);p=vec2(pb.x,min(pb.y,w-.01));}else p=vec2(pb.x,max(pb.y,w));}
 if(p.y>=w)c=scene(p,1.,0.);
 else if(bw>.999){vec2 su=vec2(s0.x,1.-s0.y);vec2 gr=vec2(simH(su+vec2(sp.x,0))-simH(su-vec2(sp.x,0)),simH(su-vec2(0,sp.y))-simH(su+vec2(0,sp.y)));c=below(wp,nd,gr*simK*1.1);}
 else{
  float d=w-p.y,D=w,z=d/D;
  float pz=230./(d+14.);vec2 q=vec2((p.x-R.x*.5)*pz*.02,pz*3.2);
  float T=t*amb;
  float n1=ns(q*vec2(1.6,2.6)+vec2(T*.22,T*.55)),n2=ns(q*vec2(3.7,6.)-vec2(T*.35,-T*.8)),n3=ns(vec2(p.x*.010,d*.045)+vec2(T*.12,-T*.35));
  vec2 wv=vec2(n1-.5+(n2-.5)*.6,n3-.5+(n2-.5)*.5);
  vec2 su=top2>.5?vec2(s0.x,1.-s0.y):vec2(p.x/R.x,z);
  vec2 gr=simOn>.5?vec2(simH(su+vec2(sp.x,0))-simH(su-vec2(sp.x,0)),simH(su+vec2(0,sp.y))-simH(su-vec2(0,sp.y)))*simK:vec2(0);
  vec2 of=wv*vec2(3.+d*.085,4.+d*.16)+gr*vec2(120.,150.)*(.25+z);
  vec2 m=vec2(p.x+of.x,w+max(d*.96+of.y,0.));
  vec3 rf=scene(m,.055,1.);
  vec3 deep=key(vec3(.008,.032,.042),vec3(.015,.105,.135),vec3(.17,.39,.46),vec3(.34,.62,.70));
  float F=mix(.94,.30,smoothstep(0.,.62,z));
  c=mix(deep,rf,F);
  vec3 lc=key(vec3(.50,.78,.80),vec3(.55,.86,.90),vec3(1.,.84,.70),vec3(1.));
  float s=clamp(gr.y*2.4+gr.x*1.1,-1.,1.);c+=lc*max(s,0.)*.55-c*max(-s,0.)*.5;
  c+=lc*smoothstep(.80,.97,n2*.6+n1*.4+gr.y*.4)*.10*(1.-z*.6);
  c+=lc*exp(-d*.55)*.16;
  if(bw>0.)c=mix(c,below(wp,nd,vec2(gr.x,-gr.y)*top2*1.1),bw);
 }
 c+=(hs2(p+fract(t))-.5)*.014;
 o=vec4(c,1);}`;
/** The same picture with less work per pixel: no stars in the reflection, lights only where they reach, fewer swells. */
export const liteShader = (source) => source.replace('#version 300 es\n', '#version 300 es\n#define LITE 1\n');
export const QUAD_VS = `#version 300 es
in vec2 a;out vec2 q0;uniform vec2 R,B,ext,C;void main(){int i=gl_VertexID;vec2 c=vec2(i==1||i==2||i==4?1.:-1.,i==2||i==4||i==5?1.:-1.);q0=c*ext+a*0.;gl_Position=vec4((B+q0+vec2(0,C.y))/vec2(R.x,C.x)*2.-1.,0,1);}`;
export const FLOAT_FS = `#version 300 es
precision highp float;in vec2 q0;out vec4 o;
uniform vec2 R,B,ext,sz,sp;uniform float D,t,alt,ang,glow,paper,fade,kind,seed,simOn,amb,night;uniform sampler2D S,L;uniform float hasL,lod,pk;
float hs2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs2(i),hs2(i+vec2(1,0)),f.x),mix(hs2(i+vec2(0,1)),hs2(i+vec2(1,1)),f.x),f.y);}
float H(vec2 q){return simOn>.5?texture(S,q).r:0.;}
void main(){
 vec2 q=q0;float refl=0.,d=0.,spark=1.;
 if(q.y<0.){refl=1.;d=-q.y;vec2 p=B+q0;float T=t*amb;
  vec2 su=vec2(p.x/R.x,clamp((D-p.y)/D,0.,1.));vec2 gr=vec2(H(su+vec2(sp.x,0))-H(su-vec2(sp.x,0)),H(su+vec2(0,sp.y))-H(su-vec2(0,sp.y)));
  float k=clamp(sz.y/220.,.12,1.2),n1=ns(vec2(p.x*.016/k,d*.085/k+T*.9)),n2=ns(vec2(p.x*.05/k,d*.2/k+T*1.7));
  float da=min(d,max(90.,sz.y*2.5));q.x+=((n1-.5)*(6.+da*.16)+(n2-.5)*(3.+da*.05))*min(1.,d/(10.*k))+gr.x*90.;d=max(d+((n1-.5)*12.+(n2-.5)*8.)*k*min(1.,d/(14.*k))+gr.y*70.,0.);spark=.55+.9*smoothstep(.35,.8,n2*.6+n1*.4);}
 float y=(refl>.5?d:q.y)-alt;vec2 l=vec2(q.x,y);
 float ca=cos(ang),sa=sin(ang);vec3 col=vec3(0);float A=0.;vec3 add=vec3(0);
 vec2 win=smoothstep(vec2(1.),vec2(.45),abs(q0/ext));float W=win.x*win.y;
 if(kind>.5){ // bottle
  vec2 c=vec2(l.x,y-sz.y*.16);if(refl<.5||true)c=vec2(c.x*ca+c.y*sa,-c.x*sa+c.y*ca);
  vec2 u=c/sz+.5;vec4 b=vec4(0);if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.)b=textureLod(L,vec2(u.x,1.-u.y),lod);
  if(refl>.5){vec2 c2=vec2(q0.x+sin(q0.y*.12+t*2.)*min(d*.05,3.),q0.y-alt-sz.y*.16);c2=vec2(c2.x*ca+c2.y*sa,-c2.x*sa+c2.y*ca);vec2 u2=c2/sz+.5;vec4 s=vec4(0);if(u2.x>0.&&u2.x<1.&&u2.y>0.&&u2.y<1.)s=textureLod(L,vec2(u2.x,1.-u2.y),lod);
   b=b*.42*smoothstep(sz.y*1.5,0.,d);s.rgb=mix(s.rgb,s.a*vec3(.20,.42,.48),.45);s*=.62*exp(-d/(sz.y*.95));b=s+b*(1.-s.a);}
  o=b*fade;return;}
 float w=sz.x,h=sz.y;if(alt>h*3.&&abs(abs(q0.y)-alt-h*.5)>h*2.6){o=vec4(0);return;} // high in the air: nothing between it and its reflection
 float sub=clamp(-alt/h,0.,1.6),dry=1.-min(sub,1.);l.y-=h*.1;l=vec2(l.x*ca+l.y*sa,-l.x*sa+l.y*ca);l.y+=h*.1;
 float aa=max(.7,w*.004),vv=l.y/h;
 float pf=fract(vv*17.),half_=w*.5*(.86+.14*sin(3.1416*clamp(vv,0.,1.)))*(1.-.009*cos(6.2832*pf));
 float u=l.x/half_,s=sqrt(max(0.,1.-u*u)),e=w*.055,yy=l.y-e*(1.-s);
 float fl=glow*(.94+.10*(ns(vec2(t*2.6,seed*9.))-.5)*amb*2.);
 if(abs(l.x)<w*.56+1.&&l.y>-h*.12-1.&&l.y<h*1.2+1.){ // outside this box there is only the glow
 // wooden float under the lantern
 float bw=w*.50;float bu=l.x/bw,bs=sqrt(max(0.,1.-bu*bu)),by=l.y-e*(1.-bs);float base=smoothstep(aa,-aa,abs(l.x)-bw)*smoothstep(-h*.05-aa,-h*.05+aa,by)*smoothstep(aa,-aa,by-h*.012);
 col=mix(vec3(.10,.055,.035),vec3(.62,.27,.10),fl*(.35+.65*bs)*smoothstep(-h*.06,h*.01,by));A=base;
 // inside, seen over the front rim
 float op=1.-smoothstep(1.-aa/e*.6,1.+aa/e*.6,length(vec2(u,(l.y-h-e)/e)));vec3 inn=mix(vec3(.10,.13,.15),vec3(1.,.63,.27),fl)*(.72+.28*clamp((l.y-h)/e*.5,0.,1.));
 col=mix(col,inn,op*paper);A=max(A,op*paper);
 // the candle: seen when the paper is raised or taken off
 float o1=max(1.-paper,step(.004,pk));vec2 cd=l;float wax=smoothstep(aa,-aa,abs(cd.x)-h*.035)*smoothstep(-aa,aa,cd.y)*smoothstep(aa,-aa,cd.y-h*.10);
 float fy=(cd.y-h*.115)/(h*.12),fx=(cd.x+sin(t*5.+seed)*h*.004*fy*amb)/(h*.032);float fm=(1.-smoothstep(.6,1.,length(vec2(fx/(max(.05,1.1-fy)),fy*2.-.8))))*step(0.,fy);
 float back=step(.004,pk)*paper*smoothstep(aa,-aa,abs(l.x)-half_*.97)*smoothstep(-aa,aa,l.y)*smoothstep(aa,-aa,l.y-h*(pk+.05));vec3 bc=vec3(.50,.20,.07)*(.5+.7*exp(-dot(cd,cd)/(h*h*.03)))*fl;col=mix(col,bc,back);A=max(A,back);
 col=mix(col,vec3(.98,.80,.55),wax*o1);A=max(A,wax*o1);col=mix(col,vec3(1.,.90,.62),fm*o1);A=max(A,fm*o1);
 // pleated paper, squeezed upwards like an accordion while it is raised
 yy=(yy-h*pk)/(1.-pk);
 float body=smoothstep(aa,-aa,abs(l.x)-half_)*smoothstep(-aa,aa,yy)*smoothstep(aa,-aa,yy-h);
 vec2 fd=vec2(u*.55,(yy/h-.24)*1.25);float f1=exp(-dot(fd,fd)*2.6),f2=exp(-dot(fd,fd)*11.);
 vec3 lit=mix(vec3(.66,.17,.045),vec3(1.,.60,.22),f1)+vec3(.35,.34,.30)*f2;
 lit*=mix(.52,1.,pow(s,.7))*(.90+.13*sin(6.2832*(yy/h*17.)))*(.95+.10*ns(l*vec2(.10,.35)*220./max(h,60.)+seed*31.));
 vec3 off=vec3(.15,.20,.225)*(.55+.45*s)*(.88+.16*sin(6.2832*(yy/h*17.)));
 vec3 pc=mix(off,lit,fl);
 if(hasL>.5){vec2 tu=vec2(asin(clamp(u,-1.,1.))/1.5708*.80+.5,(yy/h-.45)/.275);if(tu.y>0.&&tu.y<1.){float ta=textureLod(L,vec2(tu.x,1.-tu.y),lod).a;pc=mix(pc,mix(vec3(.62,.70,.72),vec3(.20,.045,.01),smoothstep(.0,.35,fl)),ta*.94);}}
 col=mix(col,pc,body*paper);A=max(A,body*paper);}
 vec2 g=vec2(q.x/(w*1.25),(y-h*.34)/(h*.95));add+=vec3(1.,.42,.12)*exp(-dot(g,g)*1.5)*.34*fl*mix(.45,1.,paper)*(.2+.8*dry);
 float K=1.;
 if(refl>.5){K=.66*(1.-smoothstep(h*.5,h*1.75,d-alt));col*=mix(.75,1.05,spark);
  float in_=smoothstep(0.,h*.10,d);float st=in_*exp(-pow(q.x/(w*.42),2.))*exp(-d/(h*1.25+alt*.5));add+=vec3(1.,.55,.20)*st*spark*.30*fl*dry*(1.-smoothstep(h*2.,h*3.,alt));
  vec2 ug=vec2(q.x/(w*(.30+.34*sub)),(q0.y+h*(.10+.20*sub))/(h*(.07+.08*sub)));add+=vec3(1.,.50,.17)*exp(-dot(ug,ug))*smoothstep(0.,.3,sub)*(.45+.6*spark)*fl*2.3/(1.+sub*sub); // the light still under water
 }
 vec2 pl=vec2(q0.x/(w*1.35),q0.y/(h*.36));add+=vec3(1.,.50,.18)*exp(-dot(pl,pl)*1.6)*.20*fl*exp(-max(alt,0.)/h)*(.4+.6*dry);
 add*=W*mix(.25,1.,night);
 o=vec4(col*A*K+add*(1.-A*K*.7),A*K)*fade;}`;
/** Sparks and drops of water: one point each, a short stroke with round ends inside it. */
export const SPRAY_VS = `#version 300 es
in vec2 a,s;in vec4 c;in float r;out vec4 k;out vec2 e;out vec2 z;uniform vec2 R,C;uniform float D;
void main(){k=c;e=s;z=vec2(r,length(s)+r*2.+2.);gl_PointSize=z.y*D;vec2 m=a+s*.5;gl_Position=vec4(vec2(m.x,R.y-m.y+C.y)/vec2(R.x,C.x)*2.-1.,0,1);}`;
export const SPRAY_FS = `#version 300 es
precision highp float;in vec4 k;in vec2 e;in vec2 z;out vec4 o;
void main(){vec2 p=(gl_PointCoord-.5)*z.y+e*.5;float n=dot(e,e);p-=e*(n>0.?clamp(dot(p,e)/n,0.,1.):0.);
o=vec4(k.rgb,1)*k.a*smoothstep(z.x+.5,z.x-.5,length(p));}`;
