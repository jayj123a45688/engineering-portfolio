import{I as e,K as t,L as n,Q as r}from"./index-BnapkMre.js";import{n as i,r as a,t as o}from"./charts-BUn6Hkc9.js";import{_ as s,a as c,c as l,d as u,f as d,g as f,h as p,i as m,l as h,m as ee,n as te,o as ne,p as g,s as re,t as ie,u as _}from"./radiation-CZWEv4rU.js";import{C as v,E as y,S as b,T as x,_ as ae,a as oe,b as se,c as ce,d as le,f as ue,g as de,h as S,l as fe,m as C,n as w,o as pe,p as me,r as he,s as T,t as ge,u as _e,v as ve,w as E,x as D,y as ye}from"./OrbitControls-CnNYhSLi.js";var O=r(t(),1),k=n();function be({curve:t,results:n,years:r}){let{t:s}=e(),c=(0,O.useMemo)(()=>{let e=Array.from({length:121},(e,n)=>{let i=n*.1;return[i,g(t,i)*r]});return{animation:!1,grid:{left:64,right:16,top:16,bottom:48},tooltip:{trigger:`item`},xAxis:{type:`value`,name:s(`radiation.budget.thicknessAxis`),nameLocation:`middle`,nameGap:28,min:0,max:12,...o},yAxis:{type:`log`,name:s(`radiation.budget.doseAxis`),nameLocation:`middle`,nameGap:46,...o},series:[{type:`line`,showSymbol:!1,color:i[0],data:e,tooltip:{show:!1}},{type:`scatter`,symbolSize:11,data:n.map(e=>({value:[e.equivalentSphereMm,e.doseKrad],name:s(`radiation.part.`+e.id),itemStyle:{color:f(e.margin)}})),tooltip:{formatter:e=>`${e.name}: ${e.value[1].toFixed(1)} krad · ${e.value[0].toFixed(2)} mm Al`}}]}},[t,n,r,s]),l=a(c);return(0,k.jsx)(`div`,{ref:l,className:`radiation-chart`,role:`img`,"aria-label":s(`radiation.budget.curveLabel`)})}function xe({curve:t,results:n,years:r,selected:i,onSelect:a}){let{t:o}=e();return(0,k.jsxs)(`div`,{className:`radiation-columns`,children:[(0,k.jsxs)(`div`,{className:`radiation-table-wrap`,children:[(0,k.jsxs)(`table`,{className:`radiation-table`,children:[(0,k.jsx)(`thead`,{children:(0,k.jsxs)(`tr`,{children:[(0,k.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.part`)}),(0,k.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.dose`)}),(0,k.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.rating`)}),(0,k.jsx)(`th`,{scope:`col`,children:o(`radiation.budget.margin`)})]})}),(0,k.jsx)(`tbody`,{children:n.map(e=>(0,k.jsxs)(`tr`,{className:e.id===i?`selected`:void 0,children:[(0,k.jsx)(`th`,{scope:`row`,children:(0,k.jsx)(`button`,{className:`link-button`,onClick:()=>a(e.id),children:o(`radiation.part.`+e.id)})}),(0,k.jsx)(`td`,{"data-testid":`dose-`+e.id,children:e.doseKrad.toFixed(1)}),(0,k.jsx)(`td`,{children:e.ratingKrad}),(0,k.jsx)(`td`,{children:(0,k.jsxs)(`span`,{className:`margin margin-`+s(e.margin),children:[e.margin.toFixed(2),` ·`,` `,o(`radiation.margin.`+s(e.margin))]})})]},e.id))})]}),(0,k.jsx)(`p`,{className:`muted`,children:o(`radiation.budget.note`)})]}),(0,k.jsx)(be,{curve:t,results:n,years:r})]})}var A=e=>e.replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`);function j(e,t,n){let r=URL.createObjectURL(new Blob([e],{type:n})),i=document.createElement(`a`);i.href=r,i.download=t,i.click(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function Se({results:t,curve:n,years:r,settings:i}){let{t:a,language:o}=e(),s=(0,O.useMemo)(()=>te(ne({...i,spotShieldMm:0}),n,r),[i,n,r]),c=g(n,0)*r,l=[a(`radiation.budget.part`),a(`radiation.report.sector`),a(`radiation.report.unshielded`),a(`radiation.report.effect`),a(`radiation.report.noSpot`),a(`radiation.report.spotEffect`)],u=t.map(e=>{let t=s.find(t=>t.id===e.id).doseKrad;return[a(`radiation.part.`+e.id),e.doseKrad,c,100*(1-e.doseKrad/c),t,100*(1-e.doseKrad/t)]}),d=JSON.stringify({...i,years:r,curve:n,resolution:m}),f=()=>{let e=u.map(e=>`<tr>${e.map(e=>`<td>${A(String(e))}</td>`).join(``)}</tr>`).join(``);return`<!doctype html><html lang="${o}"><meta charset="utf-8"><title>${A(a(`radiation.report.title`))}</title><style>body{font:14px system-ui;margin:2rem}table{border-collapse:collapse;width:100%}th,td{padding:.5rem;border:1px solid #aaa;text-align:left}pre{white-space:pre-wrap;overflow-wrap:anywhere}@media print{button{display:none}}</style><h1>${A(a(`radiation.report.title`))}</h1><p>${A(a(`radiation.basis`))}</p><p>${A(a(`radiation.report.note`))}</p><h2>${A(a(`radiation.report.configuration`))}</h2><pre>${A(d)}</pre><table><thead><tr>${l.map(e=>`<th>${A(e)}</th>`).join(``)}</tr></thead><tbody>${e}</tbody></table></html>`},p=()=>[[a(`radiation.basis`)],[a(`radiation.report.note`)],[a(`radiation.report.configuration`),d],l,...u].map(e=>e.map(e=>`"${String(e).replace(/"/g,`""`)}"`).join(`,`)).join(`\r
`);return(0,k.jsxs)(`section`,{className:`radiation-section radiation-report`,"aria-labelledby":`radiation-report-title`,children:[(0,k.jsx)(`h3`,{id:`radiation-report-title`,children:a(`radiation.report.title`)}),(0,k.jsx)(`p`,{className:`badge tone-simulated`,children:a(`radiation.basis`)}),(0,k.jsx)(`p`,{className:`muted`,children:a(`radiation.report.note`)}),(0,k.jsxs)(`div`,{className:`actions`,children:[(0,k.jsx)(`button`,{className:`secondary`,onClick:()=>j(p(),`illustrative-dose-report.csv`,`text/csv;charset=utf-8`),children:a(`radiation.report.csv`)}),(0,k.jsx)(`button`,{className:`secondary`,onClick:()=>j(f(),`illustrative-dose-report.html`,`text/html;charset=utf-8`),children:a(`radiation.report.html`)})]}),(0,k.jsx)(`div`,{className:`radiation-table-wrap`,children:(0,k.jsxs)(`table`,{className:`radiation-table`,"data-testid":`dose-report`,children:[(0,k.jsx)(`thead`,{children:(0,k.jsx)(`tr`,{children:l.map(e=>(0,k.jsx)(`th`,{scope:`col`,children:e},e))})}),(0,k.jsx)(`tbody`,{children:u.map((e,n)=>(0,k.jsx)(`tr`,{children:e.map((e,r)=>r===0?(0,k.jsx)(`th`,{scope:`row`,children:e},r):(0,k.jsx)(`td`,{"data-testid":`report-${t[n].id}-${r}`,children:Number(e).toFixed(3)},r))},t[n].id))})]})})]})}var M=parseInt(`187`.replace(/\D+/g,``)),N=M>=125?`uv1`:`uv2`,Ce=new T,P=new E,F=class extends me{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new ue([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new ue([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new C(t,6,1);return this.setAttribute(`instanceStart`,new S(n,3,0)),this.setAttribute(`instanceEnd`,new S(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new C(n,t*2,1);return this.setAttribute(`instanceColorStart`,new S(r,t,0)),this.setAttribute(`instanceColorEnd`,new S(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new y(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new T);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),Ce.setFromBufferAttribute(t),this.boundingBox.union(Ce))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new D),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)P.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(P)),P.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(P));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},we=class extends F{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},I=class extends se{constructor(e){super({type:`LineMaterial`,uniforms:b.clone(b.merge([pe.common,pe.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new v(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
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
					#include <${M>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},L=new x,Te=new E,Ee=new E,R=new x,z=new x,B=new x,V=new E,H=new ve,U=new de,De=new E,W=new T,G=new D,K=new x,q,J;function Y(e,t,n){return K.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),K.multiplyScalar(1/K.w),K.x=J/n.width,K.y=J/n.height,K.applyMatrix4(e.projectionMatrixInverse),K.multiplyScalar(1/K.w),Math.abs(Math.max(K.x,K.y))}function Oe(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){U.start.fromBufferAttribute(i,r),U.end.fromBufferAttribute(a,r),U.applyMatrix4(n);let o=new E,s=new E;q.distanceSqToSegment(U.start,U.end,s,o),s.distanceTo(o)<J*.5&&t.push({point:s,pointOnLine:o,distance:q.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[N]:null})}}function ke(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;q.at(1,B),B.w=1,B.applyMatrix4(t.matrixWorldInverse),B.applyMatrix4(r),B.multiplyScalar(1/B.w),B.x*=i.x/2,B.y*=i.y/2,B.z=0,V.copy(B),H.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(R.fromBufferAttribute(s,t),z.fromBufferAttribute(c,t),R.w=1,z.w=1,R.applyMatrix4(H),z.applyMatrix4(H),R.z>u&&z.z>u)continue;if(R.z>u){let e=R.z-z.z,t=(R.z-u)/e;R.lerp(z,t)}else if(z.z>u){let e=z.z-R.z,t=(z.z-u)/e;z.lerp(R,t)}R.applyMatrix4(r),z.applyMatrix4(r),R.multiplyScalar(1/R.w),z.multiplyScalar(1/z.w),R.x*=i.x/2,R.y*=i.y/2,z.x*=i.x/2,z.y*=i.y/2,U.start.copy(R),U.start.z=0,U.end.copy(z),U.end.z=0;let o=U.closestPointToPointParameter(V,!0);U.at(o,De);let l=ae.lerp(R.z,z.z,o),d=l>=-1&&l<=1,f=V.distanceTo(De)<J*.5;if(d&&f){U.start.fromBufferAttribute(s,t),U.end.fromBufferAttribute(c,t),U.start.applyMatrix4(a),U.end.applyMatrix4(a);let r=new E,i=new E;q.distanceSqToSegment(U.start,U.end,i,r),n.push({point:i,pointOnLine:r,distance:q.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[N]:null})}}}var Ae=class extends ye{constructor(e=new F,t=new I({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)Te.fromBufferAttribute(t,e),Ee.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+Te.distanceTo(Ee);let i=new C(r,2,1);return e.setAttribute(`instanceDistanceStart`,new S(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new S(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;q=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;J=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),G.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?J*.5:Y(r,Math.max(r.near,G.distanceToPoint(q.origin)),s.resolution),G.radius+=c,q.intersectsSphere(G)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),W.copy(o.boundingBox).applyMatrix4(a);let l;l=n?J*.5:Y(r,Math.max(r.near,W.distanceToPoint(q.origin)),s.resolution),W.expandByScalar(l),q.intersectsBox(W)!==!1&&(n?Oe(this,t):ke(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(L),this.material.uniforms.resolution.value.set(L.z,L.w))}},je=class extends Ae{constructor(e=new we,t=new I({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Me=O.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var l;let u=oe(e=>e.size),d=O.useMemo(()=>a?new Ae:new je,[a]),[f]=O.useState(()=>new I),p=(n==null||(l=n[0])==null?void 0:l.length)===4?4:3,m=O.useMemo(()=>{let r=a?new F:new we,i=e.map(e=>{let t=Array.isArray(e);return e instanceof E||e instanceof x?[e.x,e.y,e.z]:e instanceof v?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof _e?e.toArray():e);r.setColors(e.flat(),p)}return r},[e,a,n,p]);return O.useLayoutEffect(()=>{d.computeLineDistances()},[e,d]),O.useLayoutEffect(()=>{o?f.defines.USE_DASH=``:delete f.defines.USE_DASH,f.needsUpdate=!0},[o,f]),O.useEffect(()=>()=>{m.dispose(),f.dispose()},[m]),O.createElement(`primitive`,w({object:d,ref:c},s),O.createElement(`primitive`,{object:m,attach:`geometry`}),O.createElement(`primitive`,w({object:f,attach:`material`,color:t,vertexColors:!!n,resolution:[u.width,u.height],linewidth:r??i??1,dashed:o,transparent:p===4},s)))}),Ne=O.forwardRef(({threshold:e=15,geometry:t,...n},r)=>{let i=O.useRef(null);O.useImperativeHandle(r,()=>i.current,[]);let a=O.useMemo(()=>[0,0,0,1,0,0],[]),o=O.useRef(null),s=O.useRef(null);return O.useLayoutEffect(()=>{let n=i.current.parent,r=t??n?.geometry;if(!r||o.current===r&&s.current===e)return;o.current=r,s.current=e;let a=new le(r,e).attributes.position.array;i.current.geometry.setPositions(a),i.current.geometry.attributes.instanceStart.needsUpdate=!0,i.current.geometry.attributes.instanceEnd.needsUpdate=!0,i.current.computeLineDistances()}),O.createElement(Me,w({segments:!0,points:a,ref:i,raycast:()=>null},n))}),X=.01,Z=([e,t,n])=>[e*X,n*X,-t*X],Pe=([e,t,n])=>[e*X,n*X,t*X];function Fe(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r of e)for(let e=0;e<3;e++)t[e]=Math.min(t[e],r.min[e]),n[e]=Math.max(n[e],r.max[e]);return{min:t,max:n}}var Q=[`#ff4b3e`,`#f5c26d`,`#4fd6e3`,`#3f6dff`].map(e=>new _e(e));function Ie(e){let t=Math.min(1,Math.max(0,e/8))*(Q.length-1),n=Math.min(Q.length-2,Math.floor(t));return Q[n].clone().lerp(Q[n+1],t-n)}function Le({scene:e,origin:t,exclude:n}){let r=(0,O.useMemo)(()=>{let r=_(24,12),i=c(e,t,r,n),a=Fe(e),o=new Float32Array(r.length*6),s=new Float32Array(r.length*6);r.forEach((e,n)=>{let r=u(t,e,a)+8,c=[0,1,2].map(n=>t[n]+e[n]*r);o.set([...Z(t),...Z(c)],n*6);let l=Ie(i[n]);s.set([l.r,l.g,l.b,l.r,l.g,l.b],n*6)});let l=new fe;return l.setAttribute(`position`,new ce(o,3)),l.setAttribute(`color`,new ce(s,3)),l},[e,t,n]);return(0,k.jsx)(`lineSegments`,{geometry:r,children:(0,k.jsx)(`lineBasicMaterial`,{vertexColors:!0,transparent:!0,opacity:.75})})}function Re({scene:t,results:n,selected:r,showRays:i,onSelect:a}){let{t:o}=e(),s=new Map(n.map(e=>[e.id,e.margin])),c=t.find(e=>e.id===r);return(0,k.jsx)(`div`,{className:`radiation-scene`,role:`img`,"aria-label":o(`radiation.scene.label`),children:(0,k.jsxs)(he,{camera:{position:[2.2,1.7,2.4],fov:38},dpr:[1,1.5],frameloop:`demand`,children:[(0,k.jsx)(`color`,{attach:`background`,args:[`#eef2f6`]}),(0,k.jsx)(`ambientLight`,{intensity:.7}),(0,k.jsx)(`directionalLight`,{position:[3,5,2],intensity:1.3}),t.map(e=>{let t=e.role===`wall`,n=e.role===`component`,i=n?f(s.get(e.id)??0):l[e.material].color;return(0,k.jsxs)(`mesh`,{position:Z(h(e)),onClick:n?t=>{t.stopPropagation(),a(e.id)}:void 0,children:[(0,k.jsx)(`boxGeometry`,{args:Pe(d(e))}),(0,k.jsx)(`meshStandardMaterial`,{color:i,transparent:t,opacity:t?.07:1,depthWrite:!t,emissive:e.id===r?`#ffffff`:`#000000`,emissiveIntensity:e.id===r?.35:0}),(t||e.id===r)&&(0,k.jsx)(Ne,{color:e.id===r?`#0e1621`:`#7a93a5`,threshold:15})]},e.id)}),i&&c&&(0,k.jsx)(Le,{scene:t,origin:h(c),exclude:c.id}),(0,k.jsx)(ge,{enablePan:!1,minDistance:1.6,maxDistance:6})]})})}var ze=`# thickness (mm Al), dose (krad(Si) per year)
0.5, 250
1, 120
2, 30
3, 9
5, 2
8, 0.8
12, 0.4`;function $({label:t,value:n,min:r,max:i,step:a,unit:o,digits:s=1,onChange:c}){let{t:l}=e();return(0,k.jsxs)(`label`,{children:[l(t),` `,(0,k.jsxs)(`output`,{children:[n.toFixed(s),` `,o]}),(0,k.jsx)(`input`,{type:`range`,"aria-label":l(t),min:r,max:i,step:a,value:n,onChange:e=>c(Number(e.target.value))})]})}function Be(){let{t}=e(),[n,r]=(0,O.useState)(re),[i,a]=(0,O.useState)(5),[o,s]=(0,O.useState)(`electron`),[c,l]=(0,O.useState)(ze),[u,d]=(0,O.useState)(`optocoupler`),[m,h]=(0,O.useState)(!0),g=(0,O.useMemo)(()=>p(c),[c]),_=o===`custom`?`error`in g?ee.electron:g:ee[o],v=(0,O.useMemo)(()=>ne(n),[n]),y=(0,O.useMemo)(()=>te(v,_,i),[v,_,i]),b=y.find(e=>e.id===u)??y[0],x=e=>r({...n,...e});return(0,k.jsxs)(`div`,{className:`radiation-demo`,children:[(0,k.jsx)(`p`,{className:`badge tone-simulated`,children:t(`radiation.basis`)}),(0,k.jsx)(`p`,{className:`radiation-banner`,children:t(`radiation.banner`)}),(0,k.jsxs)(`section`,{className:`radiation-section`,children:[(0,k.jsx)(`h3`,{children:t(`radiation.geometry.title`)}),(0,k.jsxs)(`div`,{className:`radiation-controls`,children:[(0,k.jsx)($,{label:`radiation.wall`,value:n.wallMm,min:.5,max:6,step:.25,unit:`mm Al`,digits:2,onChange:e=>x({wallMm:e})}),(0,k.jsx)($,{label:`radiation.spot`,value:n.spotShieldMm,min:0,max:2,step:.25,unit:`mm Ta`,digits:2,onChange:e=>x({spotShieldMm:e})}),(0,k.jsx)($,{label:`radiation.years`,value:i,min:1,max:15,step:1,unit:``,digits:0,onChange:a}),(0,k.jsxs)(`label`,{children:[t(`radiation.curve`),(0,k.jsx)(`select`,{value:o,onChange:e=>s(e.target.value),children:[`electron`,`proton`,`custom`].map(e=>(0,k.jsx)(`option`,{value:e,children:t(`radiation.curve.`+e)},e))})]})]}),o===`custom`&&(0,k.jsxs)(`div`,{className:`radiation-custom`,children:[(0,k.jsxs)(`label`,{children:[t(`radiation.custom.label`),(0,k.jsx)(`textarea`,{rows:8,value:c,spellCheck:!1,onChange:e=>l(e.target.value)})]}),(0,k.jsx)(`p`,{className:`error`in g?`warning`:`muted`,role:`status`,children:`error`in g?t(`radiation.custom.error.`+g.error):t(`radiation.custom.help`)})]}),(0,k.jsxs)(`div`,{className:`radiation-columns`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(Re,{scene:v,results:y,selected:b.id,showRays:m,onSelect:d}),(0,k.jsxs)(`label`,{className:`radiation-check`,children:[(0,k.jsx)(`input`,{type:`checkbox`,checked:m,onChange:e=>h(e.target.checked)}),t(`radiation.scene.rays`)]}),(0,k.jsx)(`p`,{className:`muted`,children:t(`radiation.scene.hint`)})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`ul`,{className:`radiation-bars`,"aria-label":t(`radiation.budget.title`),children:y.map(e=>{let n=Math.max(...y.map(e=>e.doseKrad));return(0,k.jsx)(`li`,{children:(0,k.jsxs)(`button`,{className:e.id===b.id?`active`:void 0,"aria-pressed":e.id===b.id,onClick:()=>d(e.id),children:[(0,k.jsx)(`span`,{children:t(`radiation.part.`+e.id)}),(0,k.jsx)(`span`,{className:`radiation-bar`,children:(0,k.jsx)(`span`,{style:{width:`${100*e.doseKrad/n}%`,background:f(e.margin)}})}),(0,k.jsxs)(`span`,{className:`radiation-bar-value`,children:[e.doseKrad.toFixed(1),` krad`]})]})},e.id)})}),(0,k.jsxs)(`dl`,{className:`radiation-readout`,children:[(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:t(`radiation.readout.dose`)}),(0,k.jsxs)(`dd`,{"data-testid":`selected-dose`,children:[b.doseKrad.toFixed(1),` krad(Si) · `,t(`radiation.budget.margin`),` `,b.margin.toFixed(2)]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:t(`radiation.readout.sphere`)}),(0,k.jsxs)(`dd`,{children:[b.equivalentSphereMm.toFixed(2),` mm Al`]})]}),(0,k.jsxs)(`div`,{children:[(0,k.jsx)(`dt`,{children:t(`radiation.readout.thickness`)}),(0,k.jsxs)(`dd`,{children:[b.minThicknessMm.toFixed(2),` / `,b.medianThicknessMm.toFixed(2),` mm Al`]})]})]})]})]})]}),(0,k.jsxs)(`section`,{className:`radiation-section`,children:[(0,k.jsxs)(`h3`,{children:[t(`radiation.map.title`),` · `,t(`radiation.part.`+b.id)]}),(0,k.jsx)(`p`,{className:`muted`,children:t(`radiation.map.intro`)}),(0,k.jsx)(ie,{thicknesses:b.thicknesses})]}),(0,k.jsxs)(`section`,{className:`radiation-section`,children:[(0,k.jsx)(`h3`,{children:t(`radiation.budget.title`)}),(0,k.jsx)(`p`,{className:`muted`,children:t(`radiation.budget.intro`)}),(0,k.jsx)(xe,{curve:_,results:y,years:i,selected:b.id,onSelect:d})]}),(0,k.jsx)(Se,{results:y,curve:_,years:i,settings:n})]})}export{Be as RadiationDemo};