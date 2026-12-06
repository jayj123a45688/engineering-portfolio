import{F as e,P as t,W as n,X as r}from"./index-CE2X-Fx-.js";import{$t as i,F as a,Jt as o,K as s,Q as c,U as l,Wt as u,b as d,bn as f,cr as p,d as m,i as h,jn as g,k as _}from"./installCanvasRenderer-CGJcU49U.js";import{n as v,t as y}from"./install-h6wk68xF.js";import{a as ee,i as te,n as ne,r as re,t as b}from"./charts-l5l22ok8.js";import{C as ie,E as ae,S as oe,T as x,_ as se,a as ce,b as le,c as ue,d as de,f as fe,g as pe,h as S,l as me,m as C,n as w,o as he,p as ge,r as _e,s as ve,t as ye,u as be,v as xe,w as T,x as Se,y as Ce}from"./OrbitControls-Dn3uPs-4.js";var we=function(e){p(t,e);function t(){var n=e!==null&&e.apply(this,arguments)||this;return n.type=t.type,n.hasSymbolVisual=!0,n}return t.prototype.getInitialData=function(e,t){return _(null,this,{useEncodeDefaulter:!0})},t.prototype.getProgressive=function(){return this.option.progressive??(this.option.large?5e3:this.get(`progressive`))},t.prototype.getProgressiveThreshold=function(){return this.option.progressiveThreshold??(this.option.large?1e4:this.get(`progressiveThreshold`))},t.prototype.brushSelector=function(e,t,n){return n.point(t.getItemLayout(e))},t.prototype.getZLevelKey=function(){return this.getData().count()>this.getProgressiveThreshold()?this.id:``},t.type=`series.scatter`,t.dependencies=[`grid`,`polar`,`geo`,`singleAxis`,`calendar`,`matrix`],t.defaultOption={coordinateSystem:`cartesian2d`,z:2,legendHoverLink:!0,symbolSize:10,large:!1,largeThreshold:2e3,itemStyle:{opacity:.8},emphasis:{scale:!0},clip:!0,select:{itemStyle:{borderColor:c.color.primary}},universalTransition:{divideShape:`clone`}},t}(s),Te=4,Ee=function(){function e(){}return e}(),De=function(e){p(t,e);function t(t){var n=e.call(this,t)||this;return n._off=0,n.hoverDataIdx=-1,n}return t.prototype.getDefaultShape=function(){return new Ee},t.prototype.reset=function(){this.notClear=!1,this._off=0},t.prototype.beforeBrush=function(e){e&&!e.contentRetained&&this.reset()},t.prototype.buildPath=function(e,t){var n=t.points,r=t.size,i=this.symbolProxy,a=i.shape,o=e.getContext?e.getContext():e,s=o&&r[0]<Te,c=this.softClipShape,l;if(s)this._ctx=o;else{for(this._ctx=null,l=this._off;l<n.length;){var u=n[l++],d=n[l++];isNaN(u)||isNaN(d)||(!c||c.contain(u,d))&&(a.x=u-r[0]/2,a.y=d-r[1]/2,a.width=r[0],a.height=r[1],i.buildPath(e,a,!0))}this.incremental&&(this._off=l,this.notClear=!0)}},t.prototype.afterBrush=function(){var e=this.shape,t=e.points,n=e.size,r=this._ctx,i=this.softClipShape,a;if(r){for(a=this._off;a<t.length;){var o=t[a++],s=t[a++];isNaN(o)||isNaN(s)||(!i||i.contain(o,s))&&r.fillRect(o-n[0]/2,s-n[1]/2,n[0],n[1])}this.incremental&&(this._off=a,this.notClear=!0)}},t.prototype.findDataIndex=function(e,t){for(var n=this.shape,r=n.points,i=n.size,a=Math.max(i[0],4),o=Math.max(i[1],4),s=r.length/2-1;s>=0;s--){var c=s*2,l=r[c]-a/2,u=r[c+1]-o/2;if(e>=l&&t>=u&&e<=l+a&&t<=u+o)return s}return-1},t.prototype.contain=function(e,t){var n=this.transformCoordToLocal(e,t),r=this.getBoundingRect();return e=n[0],t=n[1],r.contain(e,t)?(this.hoverDataIdx=this.findDataIndex(e,t))>=0:(this.hoverDataIdx=-1,!1)},t.prototype.getBoundingRect=function(){var e=this._rect;if(!e){for(var t=this.shape,n=t.points,r=t.size,i=r[0],a=r[1],o=1/0,s=1/0,c=-1/0,l=-1/0,u=0;u<n.length;){var d=n[u++],f=n[u++];o=Math.min(d,o),c=Math.max(d,c),s=Math.min(f,s),l=Math.max(f,l)}e=this._rect=new g(o-i/2,s-a/2,c-o+i,l-s+a)}return e},t}(o),Oe=function(){function e(){this.group=new f}return e.prototype.updateData=function(e,t){this._clear(),this._data=e;var n=this._create();n.setShape({points:e.getLayout(`points`)}),this._setCommon(n,e,t)},e.prototype.updateLayout=function(e){var t=this._data;if(t){var n=t.getLayout(`points`);this.group.eachChild(function(e){if(e.startIndex!=null){var t=(e.endIndex-e.startIndex)*2,r=e.startIndex*4*2;n=new Float32Array(n.buffer,r,t)}e.setShape(`points`,n),e.reset(),e.stopAnimation()})}},e.prototype.incrementalPrepareUpdate=function(e){this._clear()},e.prototype.incrementalUpdate=function(e,t,n,r){var i=this._newAdded[0],a=t.getLayout(`points`),o=i&&i.shape.points;if(o&&o.length<2e4){var s=o.length,c=new Float32Array(s+a.length);c.set(o),c.set(a,s),i.endIndex=e.end,i.setShape({points:c})}else{this._newAdded=[];var l=this._create();l.startIndex=e.start,l.endIndex=e.end,l.incremental=n,l.setShape({points:a}),this._setCommon(l,t,r)}},e.prototype.eachRendered=function(e){this._newAdded[0]&&e(this._newAdded[0])},e.prototype._create=function(){var e=new De({cursor:`default`});return e.ignoreCoarsePointer=!0,this.group.add(e),this._newAdded.push(e),e},e.prototype._setCommon=function(e,t,n){var r=t.hostModel;n||={};var i=t.getVisual(`symbolSize`);e.setShape(`size`,i instanceof Array?i:[i,i]),e.softClipShape=n.clipShape||null,e.symbolProxy=a(t.getVisual(`symbol`),0,0,0,0),e.setColor=e.symbolProxy.setColor;var o=e.shape.size[0]<Te;e.useStyle(r.getModel(`itemStyle`).getItemStyle(o?[`color`,`shadowBlur`,`shadowColor`]:[`color`]));var s=t.getVisual(`style`),c=s&&s.fill;c&&e.setColor(c);var l=u(e);l.seriesIndex=r.seriesIndex,e.on(`mousemove`,function(t){l.dataIndex=null;var n=e.hoverDataIdx;n>=0&&(l.dataIndex=n+(e.startIndex||0))})},e.prototype.remove=function(){this._clear()},e.prototype._clear=function(){this._newAdded=[],this.group.removeAll()},e}(),ke=function(e){p(t,e);function t(){var n=e!==null&&e.apply(this,arguments)||this;return n.type=t.type,n}return t.prototype.render=function(e,t,n){var r=e.getData();this._updateSymbolDraw(r,e).updateData(r,Ae(e)),this._finished=!0},t.prototype.incrementalPrepareRender=function(e,t,n){var r=e.getData();this._updateSymbolDraw(r,e).incrementalPrepareUpdate(r),this._finished=!1},t.prototype.incrementalRender=function(e,t,n){this._symbolDraw.incrementalUpdate(e,t.getData(),i(t),Ae(t)),this._finished=e.end===t.getData().count()},t.prototype.updateTransform=function(e,t,n){var r=e.getData();if(this.group.dirty(),this._finished){var i=te(``).reset(e,t,n);i.progress&&i.progress({start:0,end:r.count(),count:r.count()},r),this._symbolDraw.updateLayout(Ae(e))}else return{update:!0}},t.prototype.eachRendered=function(e){this._symbolDraw&&this._symbolDraw.eachRendered(e)},t.prototype._updateSymbolDraw=function(e,t){var n=this._symbolDraw,r=t.pipelineContext.large;return n&&r===this._isLargeDraw||(n&&n.remove(),n=this._symbolDraw=r?new Oe:new ee,this._isLargeDraw=r,this.group.removeAll()),this.group.add(n.group),n},t.prototype.remove=function(e,t){this._symbolDraw&&this._symbolDraw.remove(!0),this._symbolDraw=null},t.prototype.dispose=function(){},t.type=`scatter`,t}(l);function Ae(e){return{clipShape:m(e)}}function je(e){d(h),e.registerSeriesModel(we),e.registerChartView(ke),e.registerLayout(te(`scatter`))}var E=r(n(),1);d([v,je,y]);function D(e){return e>=2?`#9be38d`:e>=1?`#f5c26d`:`#ff8a7a`}function Me(e){return e>=2?`ok`:e>=1?`tight`:`over`}var Ne={electron:{kind:`parametric`,electronSurface:400,electronLength:.9,protonSurface:3,protonScale:2,protonExponent:1.2},proton:{kind:`parametric`,electronSurface:40,electronLength:.6,protonSurface:8,protonScale:3,protonExponent:.9}};function O(e,t){let n=Math.max(0,t);if(e.kind===`parametric`)return e.electronSurface*Math.exp(-n/e.electronLength)+e.protonSurface*(1+n/e.protonScale)**+-e.protonExponent;let r=e.points,i=e=>{let t=r[e],i=r[e+1],a=Math.log(i.dose/t.dose)/(i.thicknessMm-t.thicknessMm);return Math.exp(Math.log(t.dose)+a*(n-t.thicknessMm))};if(r.length===1)return r[0].dose;if(n<=r[0].thicknessMm)return i(0);for(let e=0;e<r.length-1;e++){let t=r[e],a=r[e+1];if(n<=a.thicknessMm){if(t.thicknessMm<=0)return i(e);let r=Math.log(n/t.thicknessMm)/Math.log(a.thicknessMm/t.thicknessMm);return Math.exp(Math.log(t.dose)+r*Math.log(a.dose/t.dose))}}return i(r.length-2)}function Pe(e,t,n=100){let r=0,i=n;if(t>=O(e,0))return 0;if(t<=O(e,n))return n;for(let n=0;n<60;n++){let n=(r+i)/2;O(e,n)>t?r=n:i=n}return(r+i)/2}function Fe(e){let t=[];for(let n of e.split(/\r?\n/)){let e=n.replace(/#.*/,``).trim();if(!e)continue;let r=e.split(/[\s,;\t]+/).filter(Boolean);if(r.length<2)return{error:`format`};let i=Number(r[0]),a=Number(r[1]);if(!Number.isFinite(i)||!Number.isFinite(a)||i<0||a<=0)return{error:`format`};t.push({thicknessMm:i,dose:a})}if(t.length<2)return{error:`tooShort`};for(let e=1;e<t.length;e++)if(t[e].thicknessMm<=t[e-1].thicknessMm)return{error:`order`};return{kind:`table`,points:t}}function Ie(e,t,n){let r=0,i=1/0;for(let a=0;a<3;a++){let o=e[a],s=t[a],c=n.min[a],l=n.max[a];if(Math.abs(s)<1e-15){if(o<c||o>l)return 0;continue}let u=(c-o)/s,d=(l-o)/s;if(u>d&&([u,d]=[d,u]),u>r&&(r=u),d<i&&(i=d),r>=i)return 0}return i-r}function Le(e,t,n){let r=0,i=1/0;for(let a=0;a<3;a++){let o=t[a];if(Math.abs(o)<1e-15){if(e[a]<n.min[a]||e[a]>n.max[a])return 0;continue}let s=(n.min[a]-e[a])/o,c=(n.max[a]-e[a])/o;if(s>c&&([s,c]=[c,s]),r=Math.max(r,s),i=Math.min(i,c),r>=i)return 0}return i}function k(e){return[0,1,2].map(t=>(e.min[t]+e.max[t])/2)}function Re(e){return[0,1,2].map(t=>e.max[t]-e.min[t])}function ze(e,t){let n=[];for(let r=0;r<t;r++){let i=-1+(r+.5)*2/t,a=Math.sqrt(1-i*i);for(let t=0;t<e;t++){let r=(t+.5)*2*Math.PI/e;n.push([a*Math.cos(r),a*Math.sin(r),i])}}return n}var A={aluminium:{density:2.7,color:`#8fa3b1`},fr4:{density:1.85,color:`#2f6b4f`},moldCompound:{density:1.9,color:`#20262b`},copper:{density:8.96,color:`#c27c4e`},tantalum:{density:16.65,color:`#7b8fc7`},liIonCell:{density:2.5,color:`#5d5a7a`}},Be=A.aluminium.density;function Ve(e,t){return e*A[t].density/Be}var He={wallMm:3,spotShieldMm:0},Ue={x:100,y:70,z:50},We=[{id:`processor`,ratingKrad:30},{id:`memory`,ratingKrad:20},{id:`converter`,ratingKrad:50},{id:`adc`,ratingKrad:15},{id:`oscillator`,ratingKrad:100},{id:`optocoupler`,ratingKrad:10}],Ge=-28.4,Ke=16.6;function j(e,t,n,r,i){return{id:e,role:t,material:n,min:r,max:i}}function qe(e){let{x:t,y:n,z:r}=Ue,i=e;return[j(`wall-bottom`,`wall`,`aluminium`,[-t-i,-n-i,-r-i],[t+i,n+i,-r]),j(`wall-top`,`wall`,`aluminium`,[-t-i,-n-i,r],[t+i,n+i,r+i]),j(`wall-front`,`wall`,`aluminium`,[-t-i,-n-i,-r],[t+i,-n,r]),j(`wall-back`,`wall`,`aluminium`,[-t-i,n,-r],[t+i,n+i,r]),j(`wall-left`,`wall`,`aluminium`,[-t-i,-n,-r],[-t,n,r]),j(`wall-right`,`wall`,`aluminium`,[t,-n,-r],[t+i,n,r])]}function Je(e){let t=Ge,n=Ke,r=[...qe(e.wallMm),j(`board-lower`,`board`,`fr4`,[-95,-65,-30],[95,65,t]),j(`board-upper`,`board`,`fr4`,[-95,-65,15.000000000000002],[95,65,n]),j(`battery`,`battery`,`liIonCell`,[40,-60,t],[95,0,8]),j(`processor`,`component`,`moldCompound`,[-20,-10,t],[0,10,-26.4]),j(`memory`,`component`,`moldCompound`,[-80,45,t],[-66,59,-27]),j(`converter`,`component`,`moldCompound`,[10,20,t],[30,35,-23.4]),j(`adc`,`component`,`moldCompound`,[-90,-60,n],[-78,-48,18]),j(`oscillator`,`component`,`moldCompound`,[50,30,n],[58,38,18.6]),j(`optocoupler`,`component`,`moldCompound`,[60,-40,n],[70,-32,19.6])];return e.spotShieldMm>0&&r.push(j(`spot-shield`,`shield`,`tantalum`,[-21,-11,-26.4],[1,11,-26.4+e.spotShieldMm])),r}var M={azimuthBins:144,zBins:72};function Ye(e,t,n,r){let i=e.filter(e=>e.id!==r),a=new Float64Array(n.length);return n.forEach((e,n)=>{let r=0;for(let n of i){let i=Ie(t,e,n);i>0&&(r+=Ve(i,n.material))}a[n]=r}),a}function Xe(e,t,n){let r=0;for(let n=0;n<e.length;n++)r+=O(t,e[n]);return r/e.length*n}function Ze(e){let t=Float64Array.from(e).sort();return t[Math.floor(t.length/2)]}function Qe(e,t,n,r,i=M){let a=e.find(e=>e.id===t),o=We.find(e=>e.id===t);if(!a||!o)throw Error(`unknown component `+t);let s=Ye(e,k(a),ze(i.azimuthBins,i.zBins),t),c=Xe(s,n,r);return{id:t,ratingKrad:o.ratingKrad,doseKrad:c,margin:o.ratingKrad/c,equivalentSphereMm:Pe(n,c/r),minThicknessMm:Math.min(...s),medianThicknessMm:Ze(s),thicknesses:s}}function $e(e,t,n,r=M){return We.map(i=>Qe(e,i.id,t,n,r))}var N=e(),{azimuthBins:P,zBins:F}=M;function et({thicknesses:e}){let{t:n}=t(),r=(0,E.useMemo)(()=>{let t=Array.from({length:P},(e,t)=>Math.round((t+.5)*360/P)),r=Array.from({length:F},(e,t)=>Math.round(Math.asin(-1+(t+.5)*2/F)*180/Math.PI)),i=[];for(let t=0;t<F;t++)for(let n=0;n<P;n++)i.push([n,t,Number(e[t*P+n].toFixed(2))]);return{animation:!1,tooltip:{formatter:e=>`${n(`radiation.map.azimuth`)} ${t[e.value[0]]}°, ${n(`radiation.map.elevation`)} ${r[e.value[1]]}°: ${e.value[2]} mm Al`},grid:{left:56,right:16,top:12,bottom:96},xAxis:{type:`category`,data:t,name:n(`radiation.map.azimuth`)+` (°)`,nameLocation:`middle`,nameGap:28,axisLabel:{...b.axisLabel,interval:P/8-1},axisLine:b.axisLine,nameTextStyle:b.nameTextStyle},yAxis:{type:`category`,data:r,name:n(`radiation.map.elevation`)+` (°)`,nameLocation:`middle`,nameGap:36,axisLabel:{...b.axisLabel,interval:F/6-1},axisLine:b.axisLine,nameTextStyle:b.nameTextStyle},visualMap:{min:0,max:8,calculable:!0,orient:`horizontal`,left:`center`,bottom:0,text:[`≥ 8 mm Al`,`0`],textStyle:{color:`#9fb4c3`},inRange:{color:[`#ff5b4f`,`#f5c26d`,`#2a7f8f`,`#173b63`,`#0d1a2e`]}},series:[{type:`heatmap`,data:i,progressive:0}]}},[e,n]),i=re(r);return(0,N.jsx)(`div`,{ref:i,className:`radiation-chart radiation-map`,role:`img`,"aria-label":n(`radiation.map.label`)})}function tt({curve:e,results:n,years:r}){let{t:i}=t(),a=(0,E.useMemo)(()=>{let t=Array.from({length:121},(t,n)=>{let i=n*.1;return[i,O(e,i)*r]});return{animation:!1,grid:{left:64,right:16,top:16,bottom:48},tooltip:{trigger:`item`},xAxis:{type:`value`,name:i(`radiation.budget.thicknessAxis`),nameLocation:`middle`,nameGap:28,min:0,max:12,...b},yAxis:{type:`log`,name:i(`radiation.budget.doseAxis`),nameLocation:`middle`,nameGap:46,...b},series:[{type:`line`,showSymbol:!1,color:ne[0],data:t,tooltip:{show:!1}},{type:`scatter`,symbolSize:11,data:n.map(e=>({value:[e.equivalentSphereMm,e.doseKrad],name:i(`radiation.part.`+e.id),itemStyle:{color:D(e.margin)}})),tooltip:{formatter:e=>`${e.name}: ${e.value[1].toFixed(1)} krad · ${e.value[0].toFixed(2)} mm Al`}}]}},[e,n,r,i]),o=re(a);return(0,N.jsx)(`div`,{ref:o,className:`radiation-chart`,role:`img`,"aria-label":i(`radiation.budget.curveLabel`)})}function nt({curve:e,results:n,years:r,selected:i,onSelect:a}){let{t:o}=t();return(0,N.jsxs)(`div`,{className:`radiation-columns`,children:[(0,N.jsxs)(`div`,{className:`radiation-table-wrap`,children:[(0,N.jsxs)(`table`,{className:`radiation-table`,children:[(0,N.jsx)(`thead`,{children:(0,N.jsxs)(`tr`,{children:[(0,N.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.part`)}),(0,N.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.dose`)}),(0,N.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.rating`)}),(0,N.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.margin`)})]})}),(0,N.jsx)(`tbody`,{children:n.map(e=>(0,N.jsxs)(`tr`,{className:e.id===i?`selected`:void 0,children:[(0,N.jsx)(`th`,{scope:`row`,children:(0,N.jsx)(`button`,{className:`link-button`,onClick:()=>a(e.id),children:o(`radiation.part.`+e.id)})}),(0,N.jsx)(`td`,{"data-testid":`dose-`+e.id,children:e.doseKrad.toFixed(1)}),(0,N.jsx)(`td`,{children:e.ratingKrad}),(0,N.jsx)(`td`,{children:(0,N.jsxs)(`span`,{className:`margin margin-`+Me(e.margin),children:[e.margin.toFixed(2),` ·`,` `,o(`radiation.margin.`+Me(e.margin))]})})]},e.id))})]}),(0,N.jsx)(`p`,{className:`muted`,children:o(`radiation.budget.note`)})]}),(0,N.jsx)(tt,{curve:e,results:n,years:r})]})}var I=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function rt(e,t,n){let r=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement(`a`);i.href=r,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function it({results:e,curve:n,years:r,settings:i}){let{t:a,language:o}=t(),s=(0,E.useMemo)(()=>$e(Je({...i,spotShieldMm:0}),n,r),[i,n,r]),c=O(n,0)*r,l=[a(`radiation.budget.part`),a(`radiation.report.sector`),a(`radiation.report.unshielded`),a(`radiation.report.effect`),a(`radiation.report.noSpot`),a(`radiation.report.spotEffect`)],u=e.map(e=>{let t=s.find(t=>t.id===e.id).doseKrad;return[a(`radiation.part.`+e.id),e.doseKrad,c,100*(1-e.doseKrad/c),t,100*(1-e.doseKrad/t)]}),d=JSON.stringify({...i,years:r,curve:n,resolution:M}),f=()=>{let e=u.map(e=>`<tr>${e.map(e=>`<td>${I(String(e))}</td>`).join(``)}</tr>`).join(``);return`<!doctype html><html lang="${o}"><meta charset="utf-8"><title>${I(a(`radiation.report.title`))}</title><style>body{font:14px system-ui;margin:2rem}table{border-collapse:collapse;width:100%}th,td{padding:.5rem;border:1px solid #aaa;text-align:left}pre{white-space:pre-wrap;overflow-wrap:anywhere}@media print{button{display:none}}</style><h1>${I(a(`radiation.report.title`))}</h1><p>${I(a(`radiation.basis`))}</p><p>${I(a(`radiation.report.note`))}</p><h2>${I(a(`radiation.report.configuration`))}</h2><pre>${I(d)}</pre><table><thead><tr>${l.map(e=>`<th>${I(e)}</th>`).join(``)}</tr></thead><tbody>${e}</tbody></table></html>`},p=()=>[[a(`radiation.basis`)],[a(`radiation.report.note`)],[a(`radiation.report.configuration`),d],l,...u].map(e=>e.map(e=>`"${String(e).replace(/"/g,`""`)}"`).join(`,`)).join(`\r
`);return(0,N.jsxs)(`section`,{className:`radiation-section radiation-report`,"aria-labelledby":`radiation-report-title`,children:[(0,N.jsx)(`h3`,{id:`radiation-report-title`,children:a(`radiation.report.title`)}),(0,N.jsx)(`p`,{className:`badge tone-simulated`,children:a(`radiation.basis`)}),(0,N.jsx)(`p`,{className:`muted`,children:a(`radiation.report.note`)}),(0,N.jsxs)(`div`,{className:`actions`,children:[(0,N.jsx)(`button`,{className:`secondary`,onClick:()=>rt(p(),`illustrative-dose-report.csv`,`text/csv;charset=utf-8`),children:a(`radiation.report.csv`)}),(0,N.jsx)(`button`,{className:`secondary`,onClick:()=>rt(f(),`illustrative-dose-report.html`,`text/html;charset=utf-8`),children:a(`radiation.report.html`)})]}),(0,N.jsx)(`div`,{className:`radiation-table-wrap`,children:(0,N.jsxs)(`table`,{className:`radiation-table`,"data-testid":`dose-report`,children:[(0,N.jsx)(`thead`,{children:(0,N.jsx)(`tr`,{children:l.map(e=>(0,N.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,N.jsx)(`tbody`,{children:u.map((t,n)=>(0,N.jsx)(`tr`,{children:t.map((t,r)=>r===0?(0,N.jsx)(`th`,{scope:`row`,children:t},r):(0,N.jsx)(`td`,{"data-testid":`report-${e[n].id}-${r}`,children:Number(t).toFixed(3)},r))},e[n].id))})]})})]})}var at=parseInt(`187`.replace(/\D+/g,``)),ot=at>=125?`uv1`:`uv2`,st=new ve,L=new T,R=class extends ge{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new fe([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new fe([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new C(t,6,1);return this.setAttribute(`instanceStart`,new S(n,3,0)),this.setAttribute(`instanceEnd`,new S(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new C(n,t*2,1);return this.setAttribute(`instanceColorStart`,new S(r,t,0)),this.setAttribute(`instanceColorEnd`,new S(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new ae(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ve);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),st.setFromBufferAttribute(t),this.boundingBox.union(st))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Se),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)L.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(L)),L.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(L));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},ct=class extends R{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},z=class extends le{constructor(e){super({type:`LineMaterial`,uniforms:oe.clone(oe.merge([he.common,he.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new ie(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${at>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},B=new x,lt=new T,ut=new T,V=new x,H=new x,U=new x,W=new T,G=new xe,K=new pe,dt=new T,q=new ve,J=new Se,Y=new x,X,Z;function ft(e,t,n){return Y.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Y.multiplyScalar(1/Y.w),Y.x=Z/n.width,Y.y=Z/n.height,Y.applyMatrix4(e.projectionMatrixInverse),Y.multiplyScalar(1/Y.w),Math.abs(Math.max(Y.x,Y.y))}function pt(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){K.start.fromBufferAttribute(i,r),K.end.fromBufferAttribute(a,r),K.applyMatrix4(n);let o=new T,s=new T;X.distanceSqToSegment(K.start,K.end,s,o),s.distanceTo(o)<Z*.5&&t.push({point:s,pointOnLine:o,distance:X.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[ot]:null})}}function mt(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;X.at(1,U),U.w=1,U.applyMatrix4(t.matrixWorldInverse),U.applyMatrix4(r),U.multiplyScalar(1/U.w),U.x*=i.x/2,U.y*=i.y/2,U.z=0,W.copy(U),G.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(V.fromBufferAttribute(s,t),H.fromBufferAttribute(c,t),V.w=1,H.w=1,V.applyMatrix4(G),H.applyMatrix4(G),V.z>u&&H.z>u)continue;if(V.z>u){let e=V.z-H.z,t=(V.z-u)/e;V.lerp(H,t)}else if(H.z>u){let e=H.z-V.z,t=(H.z-u)/e;H.lerp(V,t)}V.applyMatrix4(r),H.applyMatrix4(r),V.multiplyScalar(1/V.w),H.multiplyScalar(1/H.w),V.x*=i.x/2,V.y*=i.y/2,H.x*=i.x/2,H.y*=i.y/2,K.start.copy(V),K.start.z=0,K.end.copy(H),K.end.z=0;let o=K.closestPointToPointParameter(W,!0);K.at(o,dt);let l=se.lerp(V.z,H.z,o),d=l>=-1&&l<=1,f=W.distanceTo(dt)<Z*.5;if(d&&f){K.start.fromBufferAttribute(s,t),K.end.fromBufferAttribute(c,t),K.start.applyMatrix4(a),K.end.applyMatrix4(a);let r=new T,i=new T;X.distanceSqToSegment(K.start,K.end,i,r),n.push({point:i,pointOnLine:r,distance:X.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[ot]:null})}}}var ht=class extends Ce{constructor(e=new R,t=new z({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)lt.fromBufferAttribute(t,e),ut.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+lt.distanceTo(ut);let i=new C(r,2,1);return e.setAttribute(`instanceDistanceStart`,new S(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new S(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;X=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Z=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),J.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Z*.5:ft(r,Math.max(r.near,J.distanceToPoint(X.origin)),s.resolution),J.radius+=c,X.intersectsSphere(J)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),q.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Z*.5:ft(r,Math.max(r.near,q.distanceToPoint(X.origin)),s.resolution),q.expandByScalar(l),X.intersectsBox(q)!==!1&&(n?pt(this,t):mt(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(B),this.material.uniforms.resolution.value.set(B.z,B.w))}},gt=class extends ht{constructor(e=new ct,t=new z({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},_t=E.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=ce(e=>e.size),d=E.useMemo(()=>a?new ht:new gt,[a]),[f]=E.useState(()=>new z),p=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,m=E.useMemo(()=>{let r=a?new R:new ct,i=e.map(e=>{let t=Array.isArray(e);return e instanceof T||e instanceof x?[e.x,e.y,e.z]:e instanceof ie?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof be?e.toArray():e);r.setColors(e.flat(),p)}return r},[e,a,n,p]);return E.useLayoutEffect(()=>{d.computeLineDistances()},[e,d]),E.useLayoutEffect(()=>{o?f.defines.USE_DASH=``:delete f.defines.USE_DASH,f.needsUpdate=!0},[o,f]),E.useEffect(()=>()=>{m.dispose(),f.dispose()},[m]),E.createElement(`primitive`,w({object:d,ref:c},s),E.createElement(`primitive`,{object:m,attach:`geometry`}),E.createElement(`primitive`,w({object:f,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:p===4},s)))}),vt=E.forwardRef(({threshold:e=15,geometry:t,...n},r)=>{let i=E.useRef(null);E.useImperativeHandle(r,()=>i.current,[]);let a=E.useMemo(()=>[0,0,0,1,0,0],[]),o=E.useRef(null),s=E.useRef(null);return E.useLayoutEffect(()=>{let n=i.current.parent,r=t??n?.geometry;if(!r||o.current===r&&s.current===e)return;o.current=r,s.current=e;let a=new de(r,e).attributes.position.array;i.current.geometry.setPositions(a),i.current.geometry.attributes.instanceStart.needsUpdate=!0,i.current.geometry.attributes.instanceEnd.needsUpdate=!0,i.current.computeLineDistances()}),E.createElement(_t,w({segments:!0,points:a,ref:i,raycast:()=>null},n))}),Q=.01,yt=([e,t,n])=>[e*Q,n*Q,-t*Q],bt=([e,t,n])=>[e*Q,n*Q,t*Q];function xt(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r of e)for(let e=0;e<3;e++)t[e]=Math.min(t[e],r.min[e]),n[e]=Math.max(n[e],r.max[e]);return{min:t,max:n}}var $=[`#ff4b3e`,`#f5c26d`,`#4fd6e3`,`#3f6dff`].map(e=>new be(e));function St(e){let t=Math.min(1,Math.max(0,e/8))*($.length-1),n=Math.min($.length-2,Math.floor(t));return $[n].clone().lerp($[n+1],t-n)}function Ct({scene:e,origin:t,exclude:n}){let r=(0,E.useMemo)(()=>{let r=ze(24,12),i=Ye(e,t,r,n),a=xt(e),o=new Float32Array(r.length*6),s=new Float32Array(r.length*6);r.forEach((e,n)=>{let r=Le(t,e,a)+8,c=[0,1,2].map(n=>t[n]+e[n]*r);o.set([...yt(t),...yt(c)],n*6);let l=St(i[n]);s.set([l.r,l.g,l.b,l.r,l.g,l.b],n*6)});let c=new me;return c.setAttribute(`position`,new ue(o,3)),c.setAttribute(`color`,new ue(s,3)),c},[e,t,n]);return(0,N.jsx)(`lineSegments`,{geometry:r,children:(0,N.jsx)(`lineBasicMaterial`,{vertexColors:!0,transparent:!0,opacity:.75})})}function wt({scene:e,results:n,selected:r,showRays:i,onSelect:a}){let{t:o}=t(),s=new Map(n.map(e=>[e.id,e.margin])),c=e.find(e=>e.id===r);return(0,N.jsx)(`div`,{className:`radiation-scene`,role:`img`,"aria-label":o(`radiation.scene.label`),children:(0,N.jsxs)(_e,{camera:{position:[2.2,1.7,2.4],fov:38},dpr:[1,1.5],frameloop:`demand`,children:[(0,N.jsx)(`color`,{attach:`background`,args:[`#0b141b`]}),(0,N.jsx)(`ambientLight`,{intensity:.7}),(0,N.jsx)(`directionalLight`,{position:[3,5,2],intensity:1.3}),e.map(e=>{let t=e.role===`wall`,n=e.role===`component`,i=n?D(s.get(e.id)??0):A[e.material].color;return(0,N.jsxs)(`mesh`,{position:yt(k(e)),onClick:n?t=>{t.stopPropagation(),a(e.id)}:void 0,children:[(0,N.jsx)(`boxGeometry`,{args:bt(Re(e))}),(0,N.jsx)(`meshStandardMaterial`,{color:i,transparent:t,opacity:t?.07:1,depthWrite:!t,emissive:e.id===r?`#ffffff`:`#000000`,emissiveIntensity:e.id===r?.35:0}),(t||e.id===r)&&(0,N.jsx)(vt,{color:e.id===r?`#ffffff`:`#3d5a6c`,threshold:15})]},e.id)}),i&&c&&(0,N.jsx)(Ct,{scene:e,origin:k(c),exclude:c.id}),(0,N.jsx)(ye,{enablePan:!1,minDistance:1.6,maxDistance:6})]})})}var Tt=`# thickness (mm Al), dose (krad(Si) per year)
0.5, 250
1, 120
2, 30
3, 9
5, 2
8, 0.8
12, 0.4`;function Et({label:e,value:n,min:r,max:i,step:a,unit:o,digits:s=1,onChange:c}){let{t:l}=t();return(0,N.jsxs)(`label`,{children:[l(e),` `,(0,N.jsxs)(`output`,{children:[n.toFixed(s),` `,o]}),(0,N.jsx)(`input`,{type:`range`,"aria-label":l(e),min:r,max:i,step:a,value:n,onChange:e=>c(Number(e.target.value))})]})}function Dt(){let{t:e}=t(),[n,r]=(0,E.useState)(He),[i,a]=(0,E.useState)(5),[o,s]=(0,E.useState)(`electron`),[c,l]=(0,E.useState)(Tt),[u,d]=(0,E.useState)(`optocoupler`),[f,p]=(0,E.useState)(!0),m=(0,E.useMemo)(()=>Fe(c),[c]),h=o===`custom`?`error`in m?Ne.electron:m:Ne[o],g=(0,E.useMemo)(()=>Je(n),[n]),_=(0,E.useMemo)(()=>$e(g,h,i),[g,h,i]),v=_.find(e=>e.id===u)??_[0],y=e=>r({...n,...e});return(0,N.jsxs)(`div`,{className:`radiation-demo`,children:[(0,N.jsx)(`p`,{className:`badge tone-simulated`,children:e(`radiation.basis`)}),(0,N.jsx)(`p`,{className:`radiation-banner`,children:e(`radiation.banner`)}),(0,N.jsxs)(`section`,{className:`radiation-section`,children:[(0,N.jsx)(`h3`,{children:e(`radiation.geometry.title`)}),(0,N.jsxs)(`div`,{className:`radiation-controls`,children:[(0,N.jsx)(Et,{label:`radiation.wall`,value:n.wallMm,min:.5,max:6,step:.25,unit:`mm Al`,digits:2,onChange:e=>y({wallMm:e})}),(0,N.jsx)(Et,{label:`radiation.spot`,value:n.spotShieldMm,min:0,max:2,step:.25,unit:`mm Ta`,digits:2,onChange:e=>y({spotShieldMm:e})}),(0,N.jsx)(Et,{label:`radiation.years`,value:i,min:1,max:15,step:1,unit:``,digits:0,onChange:a}),(0,N.jsxs)(`label`,{children:[e(`radiation.curve`),(0,N.jsx)(`select`,{value:o,onChange:e=>s(e.target.value),children:[`electron`,`proton`,`custom`].map(t=>(0,N.jsx)(`option`,{value:t,children:e(`radiation.curve.`+t)},t))})]})]}),o===`custom`&&(0,N.jsxs)(`div`,{className:`radiation-custom`,children:[(0,N.jsxs)(`label`,{children:[e(`radiation.custom.label`),(0,N.jsx)(`textarea`,{rows:8,value:c,spellCheck:!1,onChange:e=>l(e.target.value)})]}),(0,N.jsx)(`p`,{className:`error`in m?`warning`:`muted`,role:`status`,children:`error`in m?e(`radiation.custom.error.`+m.error):e(`radiation.custom.help`)})]}),(0,N.jsxs)(`div`,{className:`radiation-columns`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(wt,{scene:g,results:_,selected:v.id,showRays:f,onSelect:d}),(0,N.jsxs)(`label`,{className:`radiation-check`,children:[(0,N.jsx)(`input`,{type:`checkbox`,checked:f,onChange:e=>p(e.target.checked)}),e(`radiation.scene.rays`)]}),(0,N.jsx)(`p`,{className:`muted`,children:e(`radiation.scene.hint`)})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`ul`,{className:`radiation-bars`,"aria-label":e(`radiation.budget.title`),children:_.map(t=>{let n=Math.max(..._.map(e=>e.doseKrad));return(0,N.jsx)(`li`,{children:(0,N.jsxs)(`button`,{className:t.id===v.id?`active`:void 0,"aria-pressed":t.id===v.id,onClick:()=>d(t.id),children:[(0,N.jsx)(`span`,{children:e(`radiation.part.`+t.id)}),(0,N.jsx)(`span`,{className:`radiation-bar`,children:(0,N.jsx)(`span`,{style:{width:`${100*t.doseKrad/n}%`,background:D(t.margin)}})}),(0,N.jsxs)(`span`,{className:`radiation-bar-value`,children:[t.doseKrad.toFixed(1),` krad`]})]})},t.id)})}),(0,N.jsxs)(`dl`,{className:`radiation-readout`,children:[(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`dt`,{children:e(`radiation.readout.dose`)}),(0,N.jsxs)(`dd`,{"data-testid":`selected-dose`,children:[v.doseKrad.toFixed(1),` krad(Si) · `,e(`radiation.budget.margin`),` `,v.margin.toFixed(2)]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`dt`,{children:e(`radiation.readout.sphere`)}),(0,N.jsxs)(`dd`,{children:[v.equivalentSphereMm.toFixed(2),` mm Al`]})]}),(0,N.jsxs)(`div`,{children:[(0,N.jsx)(`dt`,{children:e(`radiation.readout.thickness`)}),(0,N.jsxs)(`dd`,{children:[v.minThicknessMm.toFixed(2),` / `,v.medianThicknessMm.toFixed(2),` mm Al`]})]})]})]})]})]}),(0,N.jsxs)(`section`,{className:`radiation-section`,children:[(0,N.jsxs)(`h3`,{children:[e(`radiation.map.title`),` · `,e(`radiation.part.`+v.id)]}),(0,N.jsx)(`p`,{className:`muted`,children:e(`radiation.map.intro`)}),(0,N.jsx)(et,{thicknesses:v.thicknesses})]}),(0,N.jsxs)(`section`,{className:`radiation-section`,children:[(0,N.jsx)(`h3`,{children:e(`radiation.budget.title`)}),(0,N.jsx)(`p`,{className:`muted`,children:e(`radiation.budget.intro`)}),(0,N.jsx)(nt,{curve:h,results:_,years:i,selected:v.id,onSelect:d})]}),(0,N.jsx)(it,{results:_,curve:h,years:i,settings:n})]})}export{Dt as RadiationDemo};