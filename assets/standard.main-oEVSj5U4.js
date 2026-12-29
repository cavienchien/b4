import{$t as e,Ai as t,Bt as n,C as r,Cr as i,Dn as a,Dt as o,Ei as s,Er as c,Et as l,F as u,Gr as d,Hi as f,Hr as p,Ht as m,I as h,Ji as g,Kt as _,Li as v,Lr as y,Mt as b,Nn as x,Nt as S,O as C,Or as w,Pi as T,Pr as E,Q as D,R as O,Rr as k,Tn as A,U as j,Un as ee,Vt as te,Xi as M,Y as N,Yi as P,Yn as F,_n as I,_r as L,_t as R,a as z,aa as B,bi as ne,ca as re,cn as ie,d as V,dt as ae,f as oe,fa as se,gt as H,h as ce,ha as le,i as U,ii as ue,ir as de,jn as et,jt as tt,kr as nt,lt as rt,ma as it,mr as at,n as W,na as ot,p as st,pi as G,pn as ct,pt as K,qr as lt,si as ut,sn as dt,ta as en,ti as tn,tt as nn,ua as rn,v as q,va as J,w as an,wn as Y,wt as on,xa as sn,xn as cn,xr as ln,xt as un,y as dn,ya as er,yr as tr}from"./MapView-BhH95a7U.js";import{a as nr,b as rr,c as ir,m as ar,o as or,s as sr,t as cr,u as lr,y as ur}from"./hd_standard.model-C1kv0TiE.js";import{n as dr}from"./standard.shared-Cjm6tItr.js";import{n as ei,t as ti}from"./hd_standard.shared-ClZqpqu4.js";var ni=new Float32Array(un([])),ri=tn(),ii=(e,t)=>{let r=e.style.light.properties,i=r.get(`position`),a=[-i.x,-i.y,i.z];r.get(`anchor`)===`viewport`&&nn(a,a,n(ri,-e.transform.angle));let o=r.get(`color`).toNonPremultipliedRenderColor(null),s=t.paint.get(`model-color`).constantOr(b.white).toNonPremultipliedRenderColor(null).toArray01();return s[3]=t.paint.get(`model-color-mix-intensity`).constantOr(0),{lightPos:a,lightIntensity:r.get(`intensity`),lightColor:[o.r,o.g,o.b],colorMix:s,aoIntensity:t.paint.get(`model-ambient-occlusion-intensity`)}},ai=(e,t,n,r,i,a,o,s,c=[0,0,0],l,u,d,f=1)=>{let p=o.pbrMetallicRoughness,m=d||i.colorMix;if(u){let e=u.color;m=[e.r,e.g,e.b,u.colorMix],s=u.emissionStrength,a*=u.opacity}return{u_matrix:e,u_lighting_matrix:t,u_normal_matrix:n,u_node_matrix:r||ni,u_lightpos:i.lightPos,u_lightintensity:i.lightIntensity,u_lightcolor:i.lightColor,u_camera_pos:c,u_opacity:a,u_alphaMask:+(o.alphaMode===`MASK`),u_alphaCutoff:o.alphaCutoff,u_baseColorFactor:p.baseColorFactor.toNonPremultipliedRenderColor(null).toArray01(),u_emissiveFactor:o.emissiveFactor.toNonPremultipliedRenderColor(null).toArray01(),u_metallicFactor:p.metallicFactor,u_roughnessFactor:p.roughnessFactor,u_baseColorTexture:C.BaseColor,u_metallicRoughnessTexture:C.MetallicRoughness,u_normalTexture:C.Normal,u_occlusionTexture:C.Occlusion,u_emissionTexture:C.Emission,u_lutTexture:C.LUT,u_color_mix:m,u_aoIntensity:i.aoIntensity,u_emissive_strength:s,u_occlusionTextureTransform:l||[0,0,0,0],u_dithered_discard_threshold:f,u_model_mesh_params:[0,1,0,0]}},oi=(e,t=ni,n=ni)=>({u_matrix:e,u_instance:t,u_node_matrix:n});function si(e,t,n,r){let i=1<<e.z;t.lat=tt((r/m+e.y)/i),t.lng=D((n/m+e.x)/i)}var X=new Float64Array(16),Z=new Float64Array(16),ci=new Float64Array(16),li=new Float64Array(16),ui=new Float64Array(16),di=new Float64Array(16),ea=new Float64Array(16),Q=[0,0,0],ta=[0,0,0],na=new Float32Array(16),ra=[0,0,0],ia=new Float64Array(16),aa=new Float64Array(16),oa=new Float64Array(16),sa=[0,0,0],ca=[];function la(e){let t=e.cameraWorldSizeForFog/e.worldSize;return on(oa,e.worldToFogMatrix,[t,t,1])}function ua(e,t,n,r){return ee(e,t,n),R(r,cr)||on(e,e,r),e}function da(e,t,n,r){let i=n?t.lightsStyleAabb:e.aabb,a=i?i.min[2]:1/0,o=(i?i.max[2]:-1/0)-a;return[isFinite(a)?a:0,o>0&&isFinite(o)?o:1,+!!r,0]}function eo(e,t){return t.featureBuffer?e.partStyleUBO:null}function to(e,t,n,r,i,a=null){let o=n.material,s=r.context,{baseColorTexture:c,metallicRoughnessTexture:l}=o.pbrMetallicRoughness,{normalTexture:u,occlusionTexture:d,emissionTexture:p}=o;function m(t,n,r){if(t&&(e.push(n),s.activeTexture.set(s.gl.TEXTURE0+r),t.gfxTexture)){let{minFilter:e,magFilter:n,wrapS:r,wrapT:i}=t.sampler;t.gfxTexture.bindExtraParam(e,n,r,i)}}m(c,`HAS_TEXTURE_u_baseColorTexture`,C.BaseColor),m(l,`HAS_TEXTURE_u_metallicRoughnessTexture`,C.MetallicRoughness),m(u,`HAS_TEXTURE_u_normalTexture`,C.Normal),m(d,`HAS_TEXTURE_u_occlusionTexture`,C.Occlusion),m(p,`HAS_TEXTURE_u_emissionTexture`,C.Emission),i&&(i.texture||=new f(r.context,i.image,[i.image.height,i.image.height,i.image.height],s.gl.RGBA8),s.activeTexture.set(s.gl.TEXTURE0+C.LUT),i.texture&&i.texture.bind(s.gl.LINEAR,s.gl.CLAMP_TO_EDGE),e.push(`APPLY_LUT_ON_GPU`)),n.texcoordBuffer&&(e.push(`HAS_ATTRIBUTE_a_uv_2f`),t.push(n.texcoordBuffer)),n.colorBuffer&&(e.push(n.colorBuffer.itemSize===12?`HAS_ATTRIBUTE_a_color_3f`:`HAS_ATTRIBUTE_a_color_4f`),t.push(n.colorBuffer)),n.normalBuffer&&(e.push(`HAS_ATTRIBUTE_a_normal_4n`),t.push(n.normalBuffer)),a&&(e.push(`HAS_ATTRIBUTE_a_feature`),t.push(n.featureBuffer)),o.alphaMode!==`OPAQUE`&&o.alphaMode!==`MASK`||e.push(`UNPREMULT_TEXTURE_IN_SHADER`),o.defined||e.push(`DIFFUSE_SHADED`);let h=r.shadowRenderer;h&&h.enabled&&(e.push(`RENDER_SHADOWS`),h.useNormalOffset&&e.push(`NORMAL_OFFSET`))}function no(e,t,n,r,i,a,o){let s=e.modelOpacity,c=t.context,l=new q(c.gl.LEQUAL,e.isLightMesh?q.ReadOnly:q.ReadWrite,t.depthRangeFor3D),u=t.transform,d=e.mesh,f=d.material,p=t.style.fog;u.projection.zAxisUnit===`pixels`?X.set(e.nodeModelMatrix):T(X,i.zScaleMatrix,e.nodeModelMatrix),T(X,i.negCameraPosMatrix,X),x(Z,X),N(Z,Z);let m=n.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`,h=n.paint.get(`model-emissive-strength`).constantOr(0),g={defines:[]},_=[],v=t.shadowRenderer;v&&(v.useNormalOffset=!1),to(g.defines,_,d,t,m?null:n.lut);let y=null;if(p&&(y=T(ci,la(u),e.nodeModelMatrix),u.projection.name!==`globe`)){let e=d.aabb.min,t=d.aabb.max,[n,r]=p.getOpacityForBounds(y,e[0],e[1],t[0],t[1]);g.overrideFog=n>=.05||r>=.05}let b=dn(t,n.paint.get(`model-cutoff-fade-range`));b.shouldRenderCutoff&&g.defines.push(`RENDER_CUTOFF`);let S=t.getOrCreateProgram(`model`,g),C=ai(e.worldViewProjection,X,Z,null,r,s,f,h,void 0,void 0,e.materialOverride,e.modelColor);t.uploadCommonUniforms(c,S,null,y,b,e.lightOverrides),t.renderPass!==`shadow`&&v&&v.enabled&&v.setupShadowsFromMatrix(e.nodeModelMatrix,S),S.draw(t,c.gl.TRIANGLES,l,a,o,d.material.doubleSided?U.disabled:U.backCCW,C,n.id,d.vertexBuffer,d.indexBuffer,d.segments,n.paint,u.zoom,void 0,_)}function ro(e,t){return e.style._importedAsBasemap?`basemap`:t.scope}function io(e,t,n,r,i,a,o,s,c,l,u){let d=e.transform,f=!!t.isGeometryBloom&&t.isGeometryBloom;if(t.minZoom!==void 0&&e.transform.zoom<t.minZoom||t.maxZoom!==void 0&&e.transform.zoom>t.maxZoom||f&&e.renderPass===`shadow`)return;let p=d.projection.name===`globe`?sr(n,d):[...n];T(p,p,t.globalMatrix);let m=T([],r,p);if(t.meshes)for(let e of t.meshes){let r=s.get(e.material.name);if(r&&r.opacity<=0)continue;if(e.material.alphaMode!==`BLEND`){o.push({mesh:e,depth:0,modelIndex:i,worldViewProjection:m,nodeModelMatrix:p,isLightMesh:f,materialOverride:r,modelOpacity:c,modelColor:l,lightOverrides:u,node:t,modelMatrix:n});continue}let h=K([],e.centroid,m);!d.isOrthographic&&h[2]<=0||a.push({mesh:e,depth:h[2],modelIndex:i,worldViewProjection:m,nodeModelMatrix:p,isLightMesh:f,materialOverride:r,modelOpacity:c,modelColor:l,lightOverrides:u,node:t,modelMatrix:n})}if(t.children)for(let d of t.children)io(e,d,n,r,i,a,o,s,c,l,u)}function ao(e,t,n,r,i){let a=n.shadowRenderer;if(!a)return;let o=a.getShadowPassDepthMode(),s=oi(i||a.calculateShadowPassMatrixFromMatrix(t));n.getOrCreateProgram(`modelDepth`).draw(n,n.context.gl.TRIANGLES,o,V.disabled,W.disabled,U.disabled,s,r.id,e.vertexBuffer,e.indexBuffer,e.segments,r.paint,n.transform.zoom,void 0,void 0)}function oo(t,n,r,i){let a=function(t,n){if(n.footprintDebugMesh)return n.footprintDebugMesh;if(!n.footprint)return null;let r=t.context,i=n.footprint.vertices,a=n.footprint.indices,o=new le;o.reserve(i.length/2);for(let e=0;e<i.length;e+=2)o.emplaceBack(i[e],i[e+1]);let s=new e;s.reserve(a.length);for(let e=0;e<a.length;e+=3)s.emplaceBack(a[e],a[e+1],a[e+2]);let c=r.createVertexBuffer(o,L.members),l=r.createIndexBuffer(s),u=E.simpleSegment(0,0,i.length,a.length),d=n.id||n.name||`footprint`,f,p=parseInt(d,10);f=isNaN(p)?function(e){let t=0;for(let n=0;n<e.length;n++)t=(t<<5)-t+e.charCodeAt(n)|0;return t}(d):p;let m=ue(f),h=ue(f+1),g=ue(f+2);return n.footprintDebugMesh={vertexBuffer:c,indexBuffer:l,segments:u,color:new b(m,h,g,.5)},n.footprintDebugMesh}(t,r);if(!a)return;let o=t.context,s=o.gl,c=t.getOrCreateProgram(`debug`),l=a.color,u=q.disabled;o.activeTexture.set(s.TEXTURE0),t.emptyTexture.bind(s.LINEAR,s.CLAMP_TO_EDGE),c.draw(t,s.TRIANGLES,u,V.disabled,W.alphaBlended,U.disabled,h(i,l.toPremultipliedRenderColor(null)),`$debug`,a.vertexBuffer,a.indexBuffer,a.segments)}function so(e,t,n,r,i,a){for(let o of i){let i={...r};i.part=o;let s={type:`Unknown`,id:t,properties:i},c={orientation:e.paint.get(`model-rotation`).evaluate(s,n)};a.set(o,c)}}function co(e,t,n,r,i,a){for(let o of i){let i={...r};i.part=o;let s={type:`Unknown`,id:t,properties:i},c={color:e.paint.get(`model-color`).evaluate(s,n),colorMix:e.paint.get(`model-color-mix-intensity`).evaluate(s,n),opacity:e.paint.get(`model-opacity`).evaluate(s,n),emissionStrength:e.paint.get(`model-emissive-strength`).evaluate(s,n)};a.set(o,c)}}function lo(e,t,n,r,i){let a=!1,o=ii(e,t);for(let n of r)n.modelOpacity!==1&&(no(n,e,t,o,i[n.modelIndex],V.disabled,W.disabled),a=!0);for(let n of r){let r=n.modelOpacity===1?V.disabled:e.stencilModeFor3D();no(n,e,t,o,i[n.modelIndex],r,e.colorModeForRenderPass())}a&&e.resetStencilClippingMasks();let s=W.additive;for(let r of n)no(r,e,t,o,i[r.modelIndex],V.disabled,r.isLightMesh?s:e.colorModeForRenderPass());if(e.options.showModelBounds&&e.renderPass===`translucent`&&z.drawModelBounds){for(let t of r)z.drawModelBounds(e,t.mesh.aabb,t.worldViewProjection);for(let t of n)z.drawModelBounds(e,t.mesh.aabb,t.worldViewProjection)}}function uo(e,t,n){let r=t.updateZoomBasedPaintProperties(),i=function(e,t,n){let r=e.terrain,i=r?r.exaggeration():0,a=i>0?r.findDEMTileFor(n):null,o=a&&a.dem;if(o||(i=0),i===0&&(t.terrainElevationMin=0,t.terrainElevationMax=0),i===t.validForExaggeration&&(i===0||a.tileID===t.validForDEMTile.id&&o._timestamp===t.validForDEMTile.timestamp))return!1;let s=o?ut.create(r,n,a):null,c,l;for(let e in t.instancesPerModel){let n=t.instancesPerModel[e];for(let e=0;e<n.instancedDataArray.length;++e){let r=(s?i*s.getElevationAt(0|n.instancedDataArray.float32[16*e],0|n.instancedDataArray.float32[16*e+1],!0,!0):0)+n.instancesEvaluatedElevation[e];n.instancedDataArray.float32[16*e+6]=r,c=c?Math.min(t.terrainElevationMin,r):r,l=l?Math.max(t.terrainElevationMax,r):r}}return t.terrainElevationMin=c||0,t.terrainElevationMax=l||0,t.validForExaggeration=i,t.validForDEMTile=o?{id:a.tileID,timestamp:o._timestamp}:{id:void 0,timestamp:0},!0}(e,t,n);(r||i)&&(t.uploaded=!1,t.upload(e.context))}var $={shadowUniformsInitialized:!1,useSingleShadowCascade:!1,tileMatrix:new Float64Array(16),shadowTileMatrix:new Float32Array(16),aabb:new a([0,0,0],[m,m,0])};function es(e,t,n){let r=1<<e.canonical.z,i=t.elevation,a=e.canonical.x/r,o=(e.canonical.x+1)/r,s=e.canonical.y/r,c=(e.canonical.y+1)/r,l=t._centerAltitude;if(i){let t=i.getMinMaxForTile(e);t&&t.max>l&&(l=t.max)}let u=F(n.x,a,o)-n.x,d=F(n.y,s,c)-n.y,f=w(l,t.center.lat)-n.z;return t._zoomFromMercatorZ(Math.sqrt(u*u+d*d+f*f))}function ts(e,t,n,r,i,a,o,s){let c=e.context,l=e.renderPass===`shadow`,u=e.shadowRenderer,d=l&&u?u.getShadowPassDepthMode():new q(c.gl.LEQUAL,q.ReadWrite,e.depthRangeFor3D),f=e.isTileAffectedByFog(o),p=e.transform.projection.name===`globe`;if(r.meshes)for(let m of r.meshes){let h=p?[]:[`MODEL_POSITION_ON_GPU`],g=[],_,v,y,b=!p&&i.instancedDataArray.length>20;b&&h.push(`INSTANCED_ARRAYS`);let x=dn(e,t.paint.get(`model-cutoff-fade-range`));if(x.shouldRenderCutoff&&h.push(`RENDER_CUTOFF`),l&&u)_=e.getOrCreateProgram(`modelDepth`,{defines:h}),v=oi(s.shadowTileMatrix,s.shadowTileMatrix,r.globalMatrix),y=W.disabled;else{to(h,g,m,e,t.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`?null:t.lut),_=e.getOrCreateProgram(`model`,{defines:h,overrideFog:f});let i=m.material,l=t.paint.get(`model-opacity`).constantOr(1),d=t.paint.get(`model-emissive-strength`).constantOr(0);v=ai(o.expandedProjMatrix,r.globalMatrix,na,null,n,l,i,d,a),u&&u.enabled&&(s.shadowUniformsInitialized?_.setShadowUniformValues(c,u.getShadowUniformValues()):(u.setupShadows(o.toUnwrapped(),_,`model-tile`),s.shadowUniformsInitialized=!0)),y=x.shouldRenderCutoff||l<1||i.alphaMode!==`OPAQUE`?W.alphaBlended:W.unblended}e.uploadCommonUniforms(c,_,o.toUnwrapped(),null,x);let S=m.material.doubleSided?U.disabled:U.backCCW;if(b)g.push(i.instancedDataBuffer),_.draw(e,c.gl.TRIANGLES,d,V.disabled,y,S,v,t.id,m.vertexBuffer,m.indexBuffer,m.segments,t.paint,e.transform.zoom,void 0,g,i.instancedDataArray.length);else{let n=l?`u_instance`:`u_normal_matrix`;for(let r=0;r<i.instancedDataArray.length;++r)v[n]=new Float32Array(i.instancedDataArray.arrayBuffer,64*r,16),_.draw(e,c.gl.TRIANGLES,d,V.disabled,y,S,v,t.id,m.vertexBuffer,m.indexBuffer,m.segments,t.paint,e.transform.zoom,void 0,g)}}if(r.children)for(let c of r.children)ts(e,t,n,c,i,a,o,s)}function ns(e,t,n,r,i){let a=e.node;if(a.lodMeshes&&a.lodMeshes.length>0){if(e.targetLod<0)e.targetLod=+(t>r);else{let a=i>0?n/1e3/i:1;e.targetLod=F(t>r?e.targetLod+a:e.targetLod-a,0,1)}}else e.targetLod=0}function rs(e,t,n,r){if(!n.modelManager)return!0;let i=n.modelManager;if(!n.shadowRenderer)return!0;let a=n.shadowRenderer,o=t.aabb,s=!0,c=e.maxHeight;if(c===0){let t=0;for(let n in e.instancesPerModel){let e=i.getModel(n,r);e?t=Math.max(t,Math.max(Math.max(e.aabb.max[0],e.aabb.max[1]),e.aabb.max[2])):s=!1}c=e.maxScale*t*1.41+e.maxVerticalOffset,s&&(e.maxHeight=c)}o.max[2]=c,o.min[2]+=e.terrainElevationMin,o.max[2]+=e.terrainElevationMax,K(o.min,o.min,t.tileMatrix),K(o.max,o.max,t.tileMatrix);let l=o.intersects(a.getCurrentCascadeFrustum());return n.currentShadowCascade===0&&(e.isInsideFirstShadowMapFrustum=l===2),l===0}function is(e,t){let n=e.uniformValues.u_cutoff_params[0],r=e.uniformValues.u_cutoff_params[1],i=e.uniformValues.u_cutoff_params[2],a=e.uniformValues.u_cutoff_params[3];return r===n||a===i?1:F(((t-n)/(r-n)-i)/(a-i),0,1)}function as(e,t,n,r){if(t.pitch<20)return 1;let i=T(ia,t.getWorldToCameraMatrix(),e),a=n.min[2],o=1/0,s=0,c=-1/0,l=0;for(let e=0;e<4;e++){let t=e<2?n.min[0]:n.max[0],r=e===1||e===2?n.max[1]:n.min[1],u=i[1]*t+i[5]*r+i[9]*a+i[13],d=i[2]*t+i[6]*r+i[10]*a+i[14];u<o&&(o=u,s=d),u>c&&(c=u,l=d)}let u=F(r[0],0,1),d=100*t.pixelsPerMeter*F(r[1],0,1),f=F(r[2],0,1),p=re(o,c,u),m=-re(s,l,u)*Math.tan(.5*t.fovX);if(d===0)return p<-Math.abs(m)?f:1;let h=(-Math.abs(m)-p)/d,g=F(re(1,f,h),f,1);return re(1,g,F((t.pitch-20)/20,0,1))}var os={model:u(`#include "_prelude_fog.fragment.glsl"
#include "_prelude_shadow.fragment.glsl"
#include "_prelude_lighting.glsl"
#include "_prelude_indicator_cutout.fragment.glsl"
#include "_prelude_feature_cutout.fragment.glsl"
uniform float u_opacity;
#ifdef DITHERED_DISCARD
uniform float u_dithered_discard_threshold;
#endif
#ifndef LIGHTING_3D_MODE
uniform vec3 u_lightcolor;uniform vec3 u_lightpos;uniform float u_lightintensity;
#endif
uniform vec4 u_baseColorFactor;uniform vec4 u_emissiveFactor;uniform float u_metallicFactor;uniform float u_roughnessFactor;uniform float u_emissive_strength;in highp vec4 v_position_height;in lowp vec4 v_color_mix;
#ifdef RENDER_SHADOWS
in highp vec4 v_pos_light_view_0;in highp vec4 v_pos_light_view_1;in float v_depth_shadows;
#endif
#ifdef OCCLUSION_TEXTURE_TRANSFORM
uniform vec4 u_occlusionTextureTransform;
#endif
#pragma mapbox: define-attribute highp vec4 normal_4n
#pragma mapbox: define-attribute highp vec3 color_3f
#pragma mapbox: define-attribute highp vec4 color_4f
#pragma mapbox: define-attribute highp vec2 uv_2f
#pragma mapbox: initialize-attribute highp vec4 normal_4n
#pragma mapbox: initialize-attribute highp vec3 color_3f
#pragma mapbox: initialize-attribute highp vec4 color_4f
#pragma mapbox: initialize-attribute highp vec2 uv_2f
#ifdef HAS_ATTRIBUTE_a_feature
in lowp vec4 v_roughness_metallic_emissive_alpha;in mediump vec4 v_height_based_emission_params;
#endif
#ifdef HAS_TEXTURE_u_baseColorTexture
uniform sampler2D u_baseColorTexture;uniform bool u_baseTextureIsAlpha;uniform bool u_alphaMask;uniform float u_alphaCutoff;
#endif
#ifdef HAS_TEXTURE_u_metallicRoughnessTexture
uniform sampler2D u_metallicRoughnessTexture;
#endif
#ifdef HAS_TEXTURE_u_occlusionTexture
uniform sampler2D u_occlusionTexture;uniform float u_aoIntensity;
#endif
#ifdef HAS_TEXTURE_u_normalTexture
uniform sampler2D u_normalTexture;
#endif
#ifdef HAS_TEXTURE_u_emissionTexture
uniform sampler2D u_emissionTexture;
#endif
#ifdef APPLY_LUT_ON_GPU
uniform highp sampler3D u_lutTexture;
#endif
#define saturate(_x) clamp(_x,0.,1.)
vec3 linearTosRGB(vec3 color) {return pow(color,vec3(1./2.2));}vec3 sRGBToLinear(vec3 srgbIn) {return pow(srgbIn,vec3(2.2));}float calculate_NdotL(vec3 normal,vec3 lightDir) {const float ext=0.70710678118;return (clamp(dot(normal,lightDir),-ext,1.0)+ext)/(1.0+ext);}vec3 getDiffuseShadedColor(vec3 albedo,vec3 normal,vec3 lightDir,vec3 lightColor)
{
#ifdef LIGHTING_3D_MODE
vec3 transformed_normal=vec3(-normal.xy,normal.z);float lighting_factor;
#ifdef RENDER_SHADOWS
lighting_factor=shadowed_light_factor_normal(transformed_normal,v_pos_light_view_0,v_pos_light_view_1,v_depth_shadows);
#else
lighting_factor=saturate(dot(transformed_normal,u_lighting_directional_dir));
#endif
return apply_lighting(albedo,transformed_normal,lighting_factor);
#else
vec3 n=normal;float colorvalue=((albedo.x*0.2126)+(albedo.y*0.7152))+(albedo.z*0.0722);vec3 c=vec3(0.03,0.03,0.03);float directional=clamp(dot(n,vec3(lightDir)),0.0,1.0);directional=mix(1.0-u_lightintensity,max((1.0-colorvalue)+u_lightintensity,1.0),directional);vec3 c3=c+clamp((albedo*directional)*lightColor,mix(vec3(0.0),vec3(0.3),vec3(1.0)-lightColor),vec3(1.0));return c3;
#endif
}vec4 getBaseColor() {vec4 albedo=u_baseColorFactor;
#ifdef HAS_ATTRIBUTE_a_color_3f
albedo*=vec4(color_3f,1.0);
#endif
#ifdef HAS_ATTRIBUTE_a_feature
#else
#ifdef HAS_ATTRIBUTE_a_color_4f
albedo*=color_4f;
#endif
#endif
#if defined (HAS_TEXTURE_u_baseColorTexture) && defined (HAS_ATTRIBUTE_a_uv_2f)
vec4 texColor=texture(u_baseColorTexture,uv_2f);if(u_alphaMask) {if (texColor.w < u_alphaCutoff) {discard;}}
#ifdef UNPREMULT_TEXTURE_IN_SHADER
texColor=vec4(unpremultiplyColor(texColor),1.0);
#endif
if(u_baseTextureIsAlpha) {if (texColor.r < 0.5) {discard;}} else {texColor.rgb=sRGBToLinear(texColor.rgb);albedo*=texColor;}
#endif
vec4 color=vec4(mix(albedo.rgb,v_color_mix.rgb,v_color_mix.a),albedo.a);
#ifdef APPLY_LUT_ON_GPU
color=applyLUT(u_lutTexture,color);
#endif
return color;}highp mat3 cotangentFrame(highp vec3 N,highp vec3 p,highp vec2 uv ) {
#ifdef HAS_TEXTURE_u_normalTexture
highp vec3 dp1=vec3(dFdx(p.x),dFdx(p.y),dFdx(p.z));highp vec3 dp2=vec3(dFdy(p.x),dFdy(p.y),dFdy(p.z));highp vec2 duv1=vec2(dFdx(uv.x),dFdx(uv.y));highp vec2 duv2=vec2(dFdy(uv.x),dFdy(uv.y));highp vec3 dp2perp=cross( dp2,N );highp vec3 dp1perp=cross( N,dp1 );highp vec3 T=native_window_space_tangent(dp2perp*duv1.x+dp1perp*duv2.x);highp vec3 B=native_window_space_tangent(dp2perp*duv1.y+dp1perp*duv2.y);highp float lengthT=dot(T,T);highp float lengthB=dot(B,B);highp float maxLength=max(lengthT,lengthB);highp float invmax=inversesqrt( maxLength );highp mat3 res=mat3( T*invmax,B*invmax,N );return res;
#else
return mat3(1.0);
#endif
}highp vec3 getNormal(){highp vec3 n;
#ifdef HAS_ATTRIBUTE_a_normal_4n
n=normalize(normal_4n.xyz);
#else
highp vec3 fdx=vec3(dFdx(v_position_height.x),dFdx(v_position_height.y),dFdx(v_position_height.z));highp vec3 fdy=vec3(dFdy(v_position_height.x),dFdy(v_position_height.y),dFdy(v_position_height.z));n=native_window_space_normal(fdx,fdy);
#endif
#if defined(HAS_TEXTURE_u_normalTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
vec3 nMap=texture( u_normalTexture,uv_2f).xyz;nMap=normalize(2.0*nMap-vec3(1.0));highp vec3 v=native_tbn_view_dir(v_position_height.xyz);highp mat3 TBN=cotangentFrame(n,v,uv_2f);n=normalize(TBN*nMap);
#endif
return n;}struct Material {float perceptualRoughness;float alphaRoughness;float metallic;vec3 f90;vec4 baseColor;vec3 diffuseColor;vec3 specularColor;highp vec3 normal;};Material getPBRMaterial() {Material mat;mat.baseColor=getBaseColor();mat.perceptualRoughness=u_roughnessFactor;mat.metallic=u_metallicFactor;
#ifdef HAS_ATTRIBUTE_a_feature
mat.perceptualRoughness=v_roughness_metallic_emissive_alpha.x;mat.metallic=v_roughness_metallic_emissive_alpha.y;mat.baseColor.w*=v_roughness_metallic_emissive_alpha.w;
#endif
#if defined(HAS_TEXTURE_u_metallicRoughnessTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
vec4 mrSample=texture(u_metallicRoughnessTexture,uv_2f);mat.perceptualRoughness*=mrSample.g;mat.metallic*=mrSample.b;
#endif
const float c_minRoughness=0.04;mat.perceptualRoughness=clamp(mat.perceptualRoughness,c_minRoughness,1.0);mat.metallic=saturate(mat.metallic);mat.alphaRoughness=mat.perceptualRoughness*mat.perceptualRoughness;const vec3 f0=vec3(0.04);mat.diffuseColor=mat.baseColor.rgb*(vec3(1.0)-f0);mat.diffuseColor*=1.0-mat.metallic;mat.specularColor=mix(f0,mat.baseColor.rgb,mat.metallic);highp float reflectance=max(max(mat.specularColor.r,mat.specularColor.g),mat.specularColor.b);highp float reflectance90=saturate(reflectance*25.0);mat.f90=vec3(reflectance90);mat.normal=getNormal();return mat;}float V_GGX(float NdotL,float NdotV,float roughness)
{float a2=roughness*roughness;float GGXV=NdotL*sqrt(NdotV*NdotV*(1.0-a2)+a2);float GGXL=NdotV*sqrt(NdotL*NdotL*(1.0-a2)+a2);return 0.5/(GGXV+GGXL);}float V_GGXFast(float NdotL,float NdotV,float roughness) {float a=roughness;float GGXV=NdotL*(NdotV*(1.0-a)+a);float GGXL=NdotV*(NdotL*(1.0-a)+a);return 0.5/(GGXV+GGXL);}vec3 F_Schlick(vec3 specularColor,vec3 f90,float VdotH)
{return specularColor+(f90-specularColor)*pow(clamp(1.0-VdotH,0.0,1.0),5.0);}vec3 F_SchlickFast(vec3 specularColor,float VdotH)
{float x=1.0-VdotH;float x4=x*x*x*x;return specularColor+(1.0-specularColor)*x4*x;}float D_GGX(highp float NdotH,float alphaRoughness)
{highp float a4=alphaRoughness*alphaRoughness;highp float f=(NdotH*a4-NdotH)*NdotH+1.0;return a4/(PI*f*f);}vec3 diffuseBurley(Material mat,float LdotH,float NdotL,float NdotV)
{float f90=2.0*LdotH*LdotH*mat.alphaRoughness-0.5;return (mat.diffuseColor/PI)*(1.0+f90*pow((1.0-NdotL),5.0))*(1.0+f90*pow((1.0-NdotV),5.0));}vec3 diffuseLambertian(Material mat)
{
#ifdef LIGHTING_3D_MODE
return mat.diffuseColor;
#else
return mat.diffuseColor/PI;
#endif
}vec3 EnvBRDFApprox(vec3 specularColor,float roughness,highp float NdotV)
{vec4 c0=vec4(-1,-0.0275,-0.572,0.022);vec4 c1=vec4(1,0.0425,1.04,-0.04);highp vec4 r=roughness*c0+c1;highp float a004=min(r.x*r.x,exp2(-9.28*NdotV))*r.x+r.y;vec2 AB=vec2(-1.04,1.04)*a004+r.zw;return specularColor*AB.x+AB.y;}vec3 computeIndirectLightContribution(Material mat,float NdotV,vec3 normal)
{vec3 env_light=vec3(0.65,0.65,0.65);
#ifdef LIGHTING_3D_MODE
float ambient_factor=calculate_ambient_directional_factor(normal);env_light=u_lighting_ambient_color*ambient_factor;
#endif
vec3 envBRDF=EnvBRDFApprox(mat.specularColor,mat.perceptualRoughness,NdotV);vec3 indirectSpecular= envBRDF*env_light;vec3 indirectDiffuse=mat.diffuseColor*env_light;return indirectSpecular+indirectDiffuse;}vec3 computeLightContribution(Material mat,vec3 lightPosition,vec3 lightColor)
{highp vec3 n=mat.normal;highp vec3 v=normalize(-v_position_height.xyz);highp vec3 l=normalize(lightPosition);highp vec3 h=normalize(v+l);float NdotV=clamp(abs(dot(n,v)),0.001,1.0);float NdotL=saturate(dot(n,l));highp float NdotH=saturate(dot(n,h));float VdotH=saturate(dot(v,h));vec3 f=F_SchlickFast(mat.specularColor,VdotH);float g=V_GGXFast(NdotL,NdotV,mat.alphaRoughness);float d=D_GGX(NdotH,mat.alphaRoughness);vec3 diffuseTerm=(1.0-f)*diffuseLambertian(mat);vec3 specularTerm=f*g*d;vec3 transformed_normal=vec3(-n.xy,n.z);float lighting_factor;
#ifdef RENDER_SHADOWS
lighting_factor=shadowed_light_factor_normal(transformed_normal,v_pos_light_view_0,v_pos_light_view_1,v_depth_shadows);
#else
lighting_factor=NdotL;
#endif
vec3 directLightColor=(specularTerm+diffuseTerm)*lighting_factor*lightColor;vec3 indirectLightColor=computeIndirectLightContribution(mat,NdotV,transformed_normal);vec3 color=(saturate(directLightColor)+indirectLightColor);float intensityFactor=1.0;
#if !defined(LIGHTING_3D_MODE)
const vec3 luminosityFactor=vec3(0.2126,0.7152,0.0722);float luminance=dot(diffuseTerm,luminosityFactor);intensityFactor=mix((1.0-u_lightintensity),max((1.0-luminance+u_lightintensity),1.0),NdotL);
#endif
color*=intensityFactor;return color;}void main() {vec3 lightDir;vec3 lightColor;
#ifdef LIGHTING_3D_MODE
lightDir=u_lighting_directional_dir;lightDir.xy=-lightDir.xy;lightColor=u_lighting_directional_color;
#else
lightDir=u_lightpos;lightColor=u_lightcolor;
#endif
vec4 finalColor;
#ifdef DIFFUSE_SHADED
vec3 N=getNormal();vec3 baseColor=getBaseColor().rgb;vec3 diffuse=getDiffuseShadedColor(baseColor,N,lightDir,lightColor);
#ifdef HAS_TEXTURE_u_occlusionTexture
float ao=(texture(u_occlusionTexture,uv_2f).r-1.0)*u_aoIntensity+1.0;diffuse*=ao;
#endif
finalColor=vec4(mix(diffuse,baseColor,u_emissive_strength),1.0)*u_opacity;
#else
Material mat=getPBRMaterial();vec3 color=computeLightContribution(mat,lightDir,lightColor);float ao=1.0;
#if defined (HAS_TEXTURE_u_occlusionTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
#ifdef OCCLUSION_TEXTURE_TRANSFORM
vec2 uv=uv_2f.xy*u_occlusionTextureTransform.zw+u_occlusionTextureTransform.xy;
#else
vec2 uv=uv_2f;
#endif
ao=(texture(u_occlusionTexture,uv).x-1.0)*u_aoIntensity+1.0;color*=ao;
#endif
vec4 emissive=u_emissiveFactor;
#if defined(HAS_TEXTURE_u_emissionTexture) && defined(HAS_ATTRIBUTE_a_uv_2f)
emissive.rgb*=sRGBToLinear(texture(u_emissionTexture,uv_2f).rgb);
#endif
#ifdef APPLY_LUT_ON_GPU
float emissiveFactorLength=max(length(u_emissiveFactor.rgb),0.001);emissive.rgb=sRGBToLinear(applyLUT(u_lutTexture,linearTosRGB(emissive.rgb/emissiveFactorLength).rbg))*emissiveFactorLength;
#endif
color+=emissive.rgb;float opacity=mat.baseColor.w*u_opacity;
#ifdef HAS_ATTRIBUTE_a_feature
float resEmission=v_roughness_metallic_emissive_alpha.z;resEmission*=v_height_based_emission_params.z+v_height_based_emission_params.w*pow(clamp(v_height_based_emission_params.x,0.0,1.0),v_height_based_emission_params.y);vec3 color_mix=v_color_mix.rgb;
#ifdef APPLY_LUT_ON_GPU
color_mix=applyLUT(u_lutTexture,color_mix);
#endif
color=mix(color,color_mix,min(1.0,resEmission));
#ifdef HAS_ATTRIBUTE_a_color_4f
float distance=length(vec2(1.3*max(0.0,abs(color_4f.x)-color_4f.z),color_4f.y));distance+= mix(0.5,0.0,clamp(resEmission-1.0,0.0,1.0));opacity*=v_roughness_metallic_emissive_alpha.w*saturate(1.0-distance*distance);
#endif
#endif
vec3 unlitColor=mat.baseColor.rgb*ao+emissive.rgb;color=mix(color,unlitColor,u_emissive_strength);color=linearTosRGB(color);color*=opacity;finalColor=vec4(color,opacity);
#endif
#ifdef DITHERED_DISCARD
if (abs(u_dithered_discard_threshold) < 1.0) {float ditherValue=fract(52.9829189*fract(0.06711056*gl_FragCoord.x+0.00583715*gl_FragCoord.y));float compareValue=mix(1.0-ditherValue,ditherValue,step(0.0,u_dithered_discard_threshold));if (abs(u_dithered_discard_threshold) < compareValue) {discard;}}
#endif
#ifdef FOG
finalColor=fog_dither(fog_apply_premultiplied(finalColor,v_fog_pos,v_position_height.w));
#endif
#ifdef RENDER_CUTOFF
finalColor*=v_cutoff_opacity;
#endif
glFragColor=finalColor;
#ifdef OVERDRAW_INSPECTOR
glFragColor=vec4(1.0);
#endif
HANDLE_WIREFRAME_DEBUG;}`,`#include "_prelude_fog.vertex.glsl"
#include "_prelude_shadow.vertex.glsl"
#include "_prelude_feature_cutout.vertex.glsl"
in vec3 a_pos_3f;
#pragma mapbox: define-attribute highp vec4 normal_4n
#pragma mapbox: define-attribute highp vec2 uv_2f
#pragma mapbox: define-attribute highp vec3 color_3f
#pragma mapbox: define-attribute highp vec4 color_4f
#pragma mapbox: define-attribute-vertex-shader-only highp uvec2 feature
#define MODEL_PART_COUNT 7u
#define MODEL_PART_STYLE_SIZE_VEC4 28u
#ifdef HAS_ATTRIBUTE_a_feature
struct ModelPartStyle {vec4 color_mix;vec4 rmea;vec4 gradient;float gradient_power;};layout(std140) uniform ModelPartStyleUniform {vec4 part_style[MODEL_PART_STYLE_SIZE_VEC4];} u_model_part_style;uniform vec4 u_model_mesh_params;
#endif
uniform mat4 u_matrix;uniform mat4 u_node_matrix;uniform mat4 u_lighting_matrix;uniform vec3 u_camera_pos;uniform vec4 u_color_mix;
#ifdef INSTANCED_ARRAYS
in vec4 a_normal_matrix0;in vec4 a_normal_matrix1;in vec4 a_normal_matrix2;in vec4 a_normal_matrix3;
#else
uniform highp mat4 u_normal_matrix;
#endif
#ifdef RENDER_SHADOWS
uniform mat4 u_light_matrix_0;uniform mat4 u_light_matrix_1;out highp vec4 v_pos_light_view_0;out highp vec4 v_pos_light_view_1;out float v_depth_shadows;
#endif
out vec4 v_position_height;out lowp vec4 v_color_mix;
#ifdef HAS_ATTRIBUTE_a_feature
out lowp vec4 v_roughness_metallic_emissive_alpha;out mediump vec4 v_height_based_emission_params;
#endif
vec3 sRGBToLinear(vec3 srgbIn) {return pow(srgbIn,vec3(2.2));}
#ifdef HAS_ATTRIBUTE_a_feature
uint decodeModelPartId(uvec2 feature) {uint partId=feature.y & 0xFu;return partId < MODEL_PART_COUNT ? partId : 0u;}vec4 decodeModelVertexColor(uvec2 feature) {uvec4 nibbles=uvec4(feature.x >> 12u,feature.x >> 8u,feature.x >> 4u,feature.x) & 0xFu;return vec4(nibbles*17u)/255.0;}ModelPartStyle readModelPartStyle(uint partId) {uint base=partId*4u;ModelPartStyle style;style.color_mix=u_model_part_style.part_style[base];style.rmea=u_model_part_style.part_style[base+1u];style.gradient=u_model_part_style.part_style[base+2u];style.gradient_power=u_model_part_style.part_style[base+3u].x;return style;}vec3 modelAlbedo(ModelPartStyle style,vec4 vertexColor) {float ambientOcclusion=mix(1.0,vertexColor.a,u_model_mesh_params.z);return ambientOcclusion*mix(vertexColor.rgb,sRGBToLinear(style.color_mix.rgb),style.color_mix.a);}vec4 resolveModelEmissiveGradient(ModelPartStyle style,float height) {float begin=u_model_mesh_params.x+u_model_mesh_params.y*style.gradient.x;float span=u_model_mesh_params.y*(style.gradient.y-style.gradient.x);return vec4((height-begin)/span,style.gradient_power,style.gradient.z,style.gradient.w);}
#endif
void main() {
#pragma mapbox: initialize-attribute highp vec4 normal_4n
#pragma mapbox: initialize-attribute highp vec2 uv_2f
#pragma mapbox: initialize-attribute highp vec3 color_3f
#pragma mapbox: initialize-attribute highp vec4 color_4f
#pragma mapbox: initialize-attribute-custom highp uvec2 feature
highp mat4 normal_matrix;
#ifdef INSTANCED_ARRAYS
normal_matrix=mat4(a_normal_matrix0,a_normal_matrix1,a_normal_matrix2,a_normal_matrix3);
#else
normal_matrix=u_normal_matrix;
#endif
vec3 local_pos;mat3 rs;
#ifdef MODEL_POSITION_ON_GPU
vec3 pos_color=normal_matrix[0].xyz;vec4 translate=normal_matrix[1];vec3 pos_a=floor(pos_color);vec3 rgb=1.05*(pos_color-pos_a);float hidden=float(pos_a.x > EXTENT);float color_mix=pos_a.z/100.0;v_color_mix=vec4(sRGBToLinear(rgb),color_mix);float meter_to_tile=normal_matrix[0].w;vec4 pos=vec4(pos_a.xy,translate.z,1.0);rs[0].x=normal_matrix[1].w;rs[0].yz=normal_matrix[2].xy;rs[1].xy=normal_matrix[2].zw;rs[1].z=normal_matrix[3].x;rs[2].xyz=normal_matrix[3].yzw;vec4 pos_node=u_lighting_matrix*vec4(a_pos_3f,1.0);vec3 rotated_pos_node=rs*pos_node.xyz;vec3 pos_model_tile=(rotated_pos_node+vec3(translate.xy,0.0))*vec3(meter_to_tile,meter_to_tile,1.0);pos.xyz+=pos_model_tile;local_pos=pos.xyz;gl_Position=mix(u_matrix*pos,AWAY,hidden);pos.z*=meter_to_tile;v_position_height.xyz=pos.xyz-u_camera_pos;
#else
local_pos=a_pos_3f;gl_Position=u_matrix*vec4(a_pos_3f,1);v_position_height.xyz=vec3(u_lighting_matrix*vec4(a_pos_3f,1));v_color_mix=vec4(sRGBToLinear(u_color_mix.rgb),u_color_mix.a);
#endif
v_position_height.w=a_pos_3f.z;
#ifdef HAS_ATTRIBUTE_a_feature
ModelPartStyle part_style=readModelPartStyle(decodeModelPartId(feature));v_color_mix=vec4(modelAlbedo(part_style,decodeModelVertexColor(feature)),1.0);v_roughness_metallic_emissive_alpha=part_style.rmea;v_height_based_emission_params=resolveModelEmissiveGradient(part_style,a_pos_3f.z);
#endif
#ifdef FOG
v_fog_pos=fog_position(local_pos);
#endif
#ifdef RENDER_CUTOFF
v_cutoff_opacity=cutoff_opacity(u_cutoff_params,native_clip_z_to_cutoff_depth(gl_Position.z,gl_Position.w));
#endif
#ifdef HAS_ATTRIBUTE_a_normal_4n
#ifdef MODEL_POSITION_ON_GPU
float x_squared_scale=dot(rs[0],rs[0]);float y_squared_scale=dot(rs[1],rs[1]);float z_squared_scale=dot(rs[2],rs[2]);vec3 squared_scale=vec3(x_squared_scale,y_squared_scale,z_squared_scale);normal_4n=vec4(rs*((u_lighting_matrix*vec4(normal_4n.xyz,0.0)).xyz/squared_scale),0.0);normal_4n=normalize(normal_4n);
#else
normal_4n=vec4((normal_matrix*vec4(normal_4n.xyz,0)).xyz,0.0);
#endif
#endif
#ifdef HAS_ATTRIBUTE_a_feature
#ifdef HAS_ATTRIBUTE_a_color_4f
v_roughness_metallic_emissive_alpha.w=clamp(color_4f.a*v_roughness_metallic_emissive_alpha.w*(v_roughness_metallic_emissive_alpha.z-1.0),0.0,1.0);
#endif
#endif
#ifdef RENDER_SHADOWS
vec4 shadow_pos=u_node_matrix*vec4(local_pos,1.0);
#ifdef NORMAL_OFFSET
#ifdef HAS_ATTRIBUTE_a_normal_4n
#ifdef MODEL_POSITION_ON_GPU
vec3 offset=shadow_normal_offset(vec3(-normal_4n.xy,normal_4n.z));shadow_pos.xyz+=offset*shadow_normal_offset_multiplier0();
#else
vec3 offset=shadow_normal_offset_model(normal_4n.xyz);shadow_pos.xyz+=offset*shadow_normal_offset_multiplier0();
#endif
#endif
#endif
v_pos_light_view_0=u_light_matrix_0*shadow_pos;v_pos_light_view_1=u_light_matrix_1*shadow_pos;v_depth_shadows=gl_Position.w;
#endif
}`),modelDepth:u(`void main() {}`,`in vec3 a_pos_3f;uniform mat4 u_matrix;
#ifdef MODEL_POSITION_ON_GPU
#ifdef INSTANCED_ARRAYS
in vec4 a_normal_matrix0;in vec4 a_normal_matrix1;in vec4 a_normal_matrix2;in vec4 a_normal_matrix3;
#else
uniform highp mat4 u_instance;
#endif
uniform highp mat4 u_node_matrix;
#endif
void main() {
#ifdef MODEL_POSITION_ON_GPU
highp mat4 instance;
#ifdef INSTANCED_ARRAYS
instance=mat4(a_normal_matrix0,a_normal_matrix1,a_normal_matrix2,a_normal_matrix3);
#else
instance=u_instance;
#endif
vec3 pos_color=instance[0].xyz;vec4 translate=instance[1];vec3 pos_a=floor(pos_color);float hidden=float(pos_a.x > EXTENT);float meter_to_tile=instance[0].w;vec4 pos=vec4(pos_a.xy,translate.z,1.0);mat3 rs;rs[0].x=instance[1].w;rs[0].yz=instance[2].xy;rs[1].xy=instance[2].zw;rs[1].z=instance[3].x;rs[2].xyz=instance[3].yzw;vec4 pos_node=u_node_matrix*vec4(a_pos_3f,1.0);vec3 rotated_pos_node=rs*pos_node.xyz;vec3 pos_model_tile=(rotated_pos_node+vec3(translate.xy,0.0))*vec3(meter_to_tile,meter_to_tile,1.0);pos.xyz+=pos_model_tile;gl_Position=mix(u_matrix*pos,AWAY,hidden);
#else
gl_Position=u_matrix*vec4(a_pos_3f,1);
#endif
}`),fillExtrusionDepth:u(`void main() {}`,`#include "_prelude_terrain.vertex.glsl"
#include "_prelude_material_table.vertex.glsl"
uniform mat4 u_matrix;uniform float u_edge_radius;uniform float u_width_scale;uniform float u_vertical_scale;
#ifdef TERRAIN
uniform int u_height_type;uniform int u_base_type;
#endif
in ivec4 a_pos_normal_ed;
#if defined(HAS_CENTROID) || defined(TERRAIN)
in uvec2 a_centroid_pos;
#endif
#ifdef RENDER_WALL_MODE
in ivec4 a_join_normal_inside;
#endif
#pragma mapbox: define highp float base
#pragma mapbox: define highp float height
#pragma mapbox: define highp float line_width
#pragma mapbox: define highp vec4 color
void main() {DECLARE_MATERIAL_TABLE_INFO
#pragma mapbox: initialize highp float base
#pragma mapbox: initialize highp float height
#pragma mapbox: initialize highp float line_width
#pragma mapbox: initialize highp vec4 color
base*=u_vertical_scale;height*=u_vertical_scale;vec3 top_up_ny=vec3(a_pos_normal_ed.xyz & 1);vec3 pos_nx=vec3(a_pos_normal_ed.xyz >> 1);base=max(0.0,base);height=max(0.0,top_up_ny.y==0.0 && top_up_ny.x==1.0 ? height-u_edge_radius : height);float t=top_up_ny.x;vec2 centroid_pos=vec2(0.0);
#if defined(HAS_CENTROID) || defined(TERRAIN)
centroid_pos=vec2(a_centroid_pos);
#endif
vec3 pos;
#ifdef TERRAIN
bool is_flat_height=centroid_pos.x !=0.0 && u_height_type==1;bool is_flat_base=centroid_pos.x !=0.0 && u_base_type==1;float ele=elevation(pos_nx.xy);bool is_elevation_encoded=centroid_pos.y==0.0 || (centroid_pos.y > 0.0 && int(centroid_pos.y)-(int(centroid_pos.y)/8)*8==7);float c_ele=is_flat_height || is_flat_base ? (is_elevation_encoded ? elevationFromUint16(centroid_pos.x) : flatElevation(centroid_pos)) : ele;float h_height=is_flat_height ? max(c_ele+height,ele+base+2.0) : ele+height;float h_base=is_flat_base ? max(c_ele+base,ele+base) : ele+(base==0.0 ?-5.0 : base);float h=t > 0.0 ? max(h_base,h_height) : h_base;pos=vec3(pos_nx.xy,h);
#else
pos=vec3(pos_nx.xy,t > 0.0 ? height : base);
#endif
#ifdef RENDER_WALL_MODE
vec3 join_normal_inside=vec3(a_join_normal_inside);vec2 wall_offset=u_width_scale*line_width*(join_normal_inside.xy/EXTENT);pos.xy+=(1.0-join_normal_inside.z)*wall_offset*0.5;pos.xy-=join_normal_inside.z*wall_offset*0.5;
#endif
float hidden=float((centroid_pos.x==0.0 && centroid_pos.y==1.0) || (color.a==0.0));gl_Position=mix(u_matrix*vec4(pos,1),AWAY,hidden);}`),fillExtrusionGroundEffect:u(`uniform highp float u_ao_pass;uniform highp float u_opacity;uniform highp float u_flood_light_intensity;uniform highp vec3 u_flood_light_color;uniform highp float u_attenuation;uniform sampler2D u_fb;uniform float u_fb_size;
#ifdef SDF_SUBPASS
in highp vec2 v_pos;in highp vec4 v_line_segment;in highp float v_flood_light_radius_tile;in highp vec2 v_ao;float line_df(highp vec2 a,highp vec2 b,highp vec2 p) {highp vec2 ba=b-a;highp vec2 pa=p-a;highp float r=clamp(dot(pa,ba)/dot(ba,ba),0.0,1.0);return length(pa-r*ba);}
#ifdef FOG
in highp float v_fog;
#endif
#endif
void main() {
#ifdef CLEAR_SUBPASS
vec4 color=vec4(1.0);
#ifdef CLEAR_FROM_TEXTURE
color=texture(u_fb,gl_FragCoord.xy/vec2(u_fb_size));
#endif
glFragColor=color;
#else
#ifdef SDF_SUBPASS
highp float d=line_df(v_line_segment.xy,v_line_segment.zw,v_pos);highp float effect_radius=mix(v_flood_light_radius_tile,v_ao.y,u_ao_pass);d/=effect_radius;d=min(d,1.0);d=1.0-pow(1.0-d,u_attenuation);highp float effect_intensity=mix(u_flood_light_intensity,v_ao.x,u_ao_pass);highp float fog=1.0;
#ifdef FOG
fog=v_fog;
#endif
#ifdef RENDER_CUTOFF
fog*=v_cutoff_opacity;
#endif
glFragColor=vec4(vec3(0.0),mix(1.0,d,effect_intensity*u_opacity*fog));
#else
#ifdef USE_MRT1
glFragColor=vec4(0.0);out_Target1=vec4(1.0-texture(u_fb,gl_FragCoord.xy/vec2(u_fb_size)).a,0.0,0.0,0.0);
#else
vec4 color=mix(vec4(u_flood_light_color,1.0),vec4(vec3(0.0),1.0),u_ao_pass);
#ifdef OVERDRAW_INSPECTOR
color=vec4(1.0);
#endif
glFragColor=color;
#endif
#endif
HANDLE_WIREFRAME_DEBUG;
#endif
}`,`#include "_prelude_fog.vertex.glsl"
in highp ivec4 a_pos_end;in highp int a_angular_offset_factor;in highp uint a_hidden_by_landmark;
#ifdef SDF_SUBPASS
out highp vec2 v_pos;out highp vec4 v_line_segment;out highp float v_flood_light_radius_tile;out highp vec2 v_ao;
#ifdef FOG
out highp float v_fog;
#endif
#endif
uniform highp float u_flood_light_intensity;uniform highp mat4 u_matrix;uniform highp float u_ao_pass;uniform highp float u_meter_to_tile;uniform highp float u_edge_radius;uniform highp float u_dynamic_offset;uniform highp vec2 u_ao;
#pragma mapbox: define highp float flood_light_ground_radius
const float TANGENT_CUTOFF=4.0;const float NORM=32767.0;void main() {
#pragma mapbox: initialize highp float flood_light_ground_radius
vec4 pos_end=vec4(a_pos_end);vec2 p=pos_end.xy;vec2 q=floor(pos_end.zw*0.5);vec2 start_bottom=pos_end.zw-q*2.0;float fl_ground_radius=abs(flood_light_ground_radius);float direction=flood_light_ground_radius < 0.0 ?-1.0 : 1.0;float flood_radius_tile=fl_ground_radius*u_meter_to_tile;vec2 v=normalize(q-p);float ao_radius=u_ao.y/3.5;float effect_radius=mix(flood_radius_tile,ao_radius,u_ao_pass)+u_edge_radius;float angular_offset_factor=float(a_angular_offset_factor)/NORM*TANGENT_CUTOFF;float angular_offset=direction*angular_offset_factor*effect_radius;float top=1.0-start_bottom.y;float side=(0.5-start_bottom.x)*2.0;vec2 extrusion_parallel=v*side*mix(u_dynamic_offset,angular_offset,top);vec2 perp=vec2(v.y,-v.x);vec2 extrusion_perp=direction*perp*effect_radius*top;vec3 pos=vec3(mix(q,p,start_bottom.x),0.0);pos.xy+=extrusion_parallel+extrusion_perp;
#ifdef SDF_SUBPASS
v_pos=pos.xy;v_line_segment=vec4(p,q)+perp.xyxy*u_edge_radius;v_flood_light_radius_tile=flood_radius_tile;v_ao=vec2(u_ao.x,ao_radius);
#ifdef FOG
v_fog_pos=fog_position(pos);v_fog=1.0-fog(v_fog_pos);
#endif
#endif
float hidden_by_landmark=0.0;
#ifdef HAS_CENTROID
hidden_by_landmark=float(a_hidden_by_landmark);
#endif
float isFloodlit=float(fl_ground_radius > 0.0 && u_flood_light_intensity > 0.0);float hidden=mix(1.0-isFloodlit,isFloodlit,u_ao_pass);hidden+=hidden_by_landmark;gl_Position=mix(u_matrix*vec4(pos,1.0),AWAY,float(hidden > 0.0));
#if defined(SDF_SUBPASS) && defined(RENDER_CUTOFF)
v_cutoff_opacity=cutoff_opacity(u_cutoff_params,native_clip_z_to_cutoff_depth(gl_Position.z,gl_Position.w));
#endif
}`),groundShadow:u(`#include "_prelude_shadow.fragment.glsl"
#include "_prelude_indicator_cutout.fragment.glsl"
#include "_prelude_feature_cutout.fragment.glsl"
precision highp float;uniform vec3 u_ground_shadow_factor;in vec4 v_pos_light_view_0;in vec4 v_pos_light_view_1;
#ifdef FOG
in float v_fog_opacity;
#endif
void main() {float light=shadowed_light_factor_plane_bias(v_pos_light_view_0,v_pos_light_view_1,1.0/gl_FragCoord.w);vec3 shadow=mix(u_ground_shadow_factor,vec3(1.0),light);
#ifdef RENDER_CUTOFF
shadow=mix(vec3(1.0),shadow,cutoff_opacity(u_cutoff_params,1.0/gl_FragCoord.w));
#endif
#ifdef FOG
shadow=mix(shadow,vec3(1.0),v_fog_opacity);
#endif
glFragColor=vec4(shadow,1.0);}`,`#include "_prelude_fog.vertex.glsl"
uniform mat4 u_matrix;uniform mat4 u_light_matrix_0;uniform mat4 u_light_matrix_1;in ivec2 a_pos;out vec4 v_pos_light_view_0;out vec4 v_pos_light_view_1;
#ifdef FOG
out float v_fog_opacity;
#endif
void main() {gl_Position=u_matrix*vec4(a_pos,0.0,1.0);v_pos_light_view_0=u_light_matrix_0*vec4(a_pos,0.0,1.0);v_pos_light_view_1=u_light_matrix_1*vec4(a_pos,0.0,1.0);
#ifdef FOG
v_fog_pos=fog_position(vec2(a_pos));v_fog_opacity=fog(v_fog_pos);
#endif
}`)},ss=(e,t)=>({u_matrix:e,u_ground_shadow_factor:t}),cs={model:e=>({u_matrix:new H(e),u_lighting_matrix:new H(e),u_normal_matrix:new H(e),u_node_matrix:new H(e),u_lightpos:new ae(e),u_lightintensity:new Y(e),u_lightcolor:new ae(e),u_camera_pos:new ae(e),u_opacity:new Y(e),u_baseColorFactor:new I(e),u_emissiveFactor:new I(e),u_metallicFactor:new Y(e),u_roughnessFactor:new Y(e),u_alphaMask:new J(e),u_alphaCutoff:new Y(e),u_baseColorTexture:new J(e),u_metallicRoughnessTexture:new J(e),u_normalTexture:new J(e),u_occlusionTexture:new J(e),u_emissionTexture:new J(e),u_lutTexture:new J(e),u_color_mix:new I(e),u_aoIntensity:new Y(e),u_emissive_strength:new Y(e),u_occlusionTextureTransform:new I(e),u_dithered_discard_threshold:new Y(e),u_model_mesh_params:new I(e)}),modelDepth:e=>({u_matrix:new H(e),u_instance:new H(e),u_node_matrix:new H(e)}),groundShadow:e=>({u_matrix:new H(e),u_ground_shadow_factor:new ae(e)}),fillExtrusionDepth:r,fillExtrusionGroundEffect:ei},ls=[];function us(e){return ls[e]=ls[e]||new Float64Array(16)}var ds=[],ec=new Float32Array(16),tc=class{constructor(e,t){this.aabb=e,this.lastCascade=t}},nc=class{add(e,t){let n=this.receivers[e.key];n===void 0?this.receivers[e.key]=new tc(t,null):(n.aabb.min[0]=Math.min(n.aabb.min[0],t.min[0]),n.aabb.min[1]=Math.min(n.aabb.min[1],t.min[1]),n.aabb.min[2]=Math.min(n.aabb.min[2],t.min[2]),n.aabb.max[0]=Math.max(n.aabb.max[0],t.max[0]),n.aabb.max[1]=Math.max(n.aabb.max[1],t.max[1]),n.aabb.max[2]=Math.max(n.aabb.max[2],t.max[2]))}clear(){this.receivers={}}get(e){return this.receivers[e.key]}computeRequiredCascades(e,t,n){let r=a.fromPoints(e.points),i=0;for(let e in this.receivers){let a=this.receivers[e];if(!a||!r.intersectsAabb(a.aabb))continue;a.aabb.min=r.closestPoint(a.aabb.min),a.aabb.max=r.closestPoint(a.aabb.max);let o=a.aabb.getCorners();for(let e=0;e<n.length;e++){let r=!0;for(let i of o){let a=[i[0]*t,i[1]*t,i[2]];if(K(a,a,n[e].matrix),a[0]<-1||a[0]>1||a[1]<-1||a[1]>1){r=!1;break}}if(a.lastCascade=e,i=Math.max(i,e),r)break}}return i+1}};function rc(e,n,r){let i=rt([],r,n),a=rt([],e,n),o=A([],i,a),s=t(o);return s===0?[0,0,1,0]:(en(o,o,1/s),[o[0],o[1],o[2],-er(o,n)])}function ic(e,t,n,r,i,a){let o=e.zoom,s=e.scale,c=e.worldSize,l=1/c,u=e.aspect,d=Math.sqrt(1+u*u)*Math.tan(.5*e.fovX),f=d*d,p=r-n,m=r+n,h,g;f>p/m?(h=r,g=r*d):(h=.5*m*(1+f),g=.5*Math.sqrt(p*p+2*(r*r+n*n)*f+m*m*f*f));let _=e.projection.pixelsPerMeter(e.center.lat,c),v=e._camera.getCameraToWorldMercator(),y=[0,0,-h*l];K(y,y,v);let b=g*l,S=function(t){return t[0]/=s,t[1]/=s,t[2]=w(t[2],e._center.lat),t},C=e._edgeInsets;if(!(C.left===0&&C.top===0&&C.right===0&&C.bottom===0||C.left===C.right&&C.top===C.bottom)){let t=e._camera.getWorldToCamera(e.worldSize,e.projection.zAxisUnit===`meters`?_:1),i=e._camera.getCameraToClipPerspective(e._fov,e.width/e.height,n,r);i[8]=2*-e.centerOffset.x/e.width,i[9]=2*e.centerOffset.y/e.height;let a=new Float64Array(16);M(a,i,t);let s=new Float64Array(16);x(s,a);let l=sn.fromInvProjectionMatrix(s,c,o,!0);for(let e of l.points){let t=S(e);b=Math.max(b,te(it([],y,t)))}}b*=i/(i-1);let E=Math.acos(t[2]),D=Math.atan2(-t[0],-t[1]),O=new st;O.position=y,O.setPitchBearing(E,D);let k=O.getWorldToCamera(c,_),A=b*c,j=Math.min(e._mercatorZfromZoom(17)*c*-2,-2*A),N=O.getCameraToClipOrthographic(-A,A,-A,A,j,(A+a*_)/t[2]),P=new Float64Array(16);T(P,N,k);let F=tr(Math.floor(1e6*y[0])/1e6*c,Math.floor(1e6*y[1])/1e6*c,0),I=.5*i,L=[0,0,0];K(L,F,P),en(L,L,I);let R=[Math.floor(L[0]),Math.floor(L[1]),Math.floor(L[2])],z=[0,0,0];rt(z,L,R),en(z,z,-1/I);let B=new Float64Array(16);return un(B),ee(B,B,z),T(P,B,P),[P,A]}var ac={loaded:!0,drawModels:function(e,t,n,r){if(e.renderPass===`opaque`)return;let o=n.paint.get(`model-opacity`).constantOr(1),u=n.paint.get(`model-elevation-reference`),f=u===`ground`,h=u===`ground`;if(o===0)return;let g=n.paint.get(`model-cast-shadows`);if(e.renderPass===`shadow`&&(!g||e.terrain&&o<.65&&n.getPaintPropertyValue(`model-opacity`).expression instanceof s))return;let y=e.shadowRenderer,b=n.paint.get(`model-receive-shadows`);y&&(y.useNormalOffset=!0,b||(y.enabled=!1));let C=()=>{y&&(y.useNormalOffset=!0,b||(y.enabled=!0))},w=t.getSource();if(e.renderPass===`light-beam`&&w.type!==`batched-model`)return;if(w.type===`vector`||w.type===`geojson`)return function(e,t,n,r,i){let a=e.transform,o=a.projection.name===`globe`,s=a.getFreeCameraOptions().position;if(!e.modelManager)return;let c=e.modelManager;n.modelManager=c;let u=e.shadowRenderer,d=n.getLayoutPropertyValue(`model-id`);if(d.value===void 0)return;let f={...n.layout.get(`model-id`).parameters},h=e.style.order.indexOf(n.fqid),g=n.paint.get(`model-opacity`).constantOr(1),y=ii(e,n);for(let b of r){let r=t.getTile(b).getBucket(n);if(!r||r.projection.name!==a.projection.name)continue;let x=r.getModelUris();x&&!r.modelsRequested&&(c.addModelsFromBucket(x,i),r.modelsRequested=!0),f.zoom=o?b.overscaledZ:es(b,a,s);let C=d.possiblyEvaluate(f);if(uo(e,r,b),$.shadowUniformsInitialized=!1,$.useSingleShadowCascade=!!u&&u.getMaxCascadeForTile(b.toUnwrapped())===0,e.renderPass===`shadow`&&u){if(e.currentShadowCascade===1&&r.isInsideFirstShadowMapFrustum)continue;let t=a.calculatePosMatrix(b.toUnwrapped());if($.tileMatrix.set(t),$.shadowTileMatrix.set(u.calculateShadowPassMatrixFromMatrix(t)),$.aabb.min=[0,0,0],$.aabb.max[0]=$.aabb.max[1]=8192,$.aabb.max[2]=0,rs(r,$,e,n.scope))continue}let w=1<<b.canonical.z,T=[((s.x-b.wrap)*w-b.canonical.x)*m,(s.y*w-b.canonical.y)*m,s.z*w*m];e.conflationActive&&Object.keys(r.instancesPerModel).length>0&&e.style.isLayerClipped(n,t.getSource())&&r.updateReplacement(b,e.replacementSource,h,n.scope)&&(r.uploaded=!1,r.upload(e.context));let E=0,D=[],O=[],k=[];for(let t in r.instancesPerModel){let a=r.instancesPerModel[t];a.features.length>0&&!o&&(t=C.evaluate(a.features[0].feature,{}));let u=c.getModel(t,i);if(u||c.hasURLBeenRequested(t)||r.modelUris.includes(t)||(r.modelUris.push(t),r.modelsRequested=!1),u&&u.uploaded){if(o){let t=en([],[s.x,s.y,s.z],e.transform.worldSize);_(t,t);for(let n=0;n<a.instancedDataArray.length;++n){let i=[0,0,0],o=[1,1,1],s=v(),c=a.tileCoordinatesForInstance(n),d=a.transformForInstance(n);ne(o,d),lt(s,d),l(i,s);let f=a.translationForInstance(n),m=new p(0,0);si(r.canonical,m,c.x,c.y);let h=cn();ar(h,u,e.transform,m,i,o,f,!0,!1,!1);let _=a.colorForInstance(n),y=S([],t),b=rn(m.lat,e.transform.zoom),x=dt([],[1,1,1/b]);k.push({zScaleMatrix:x,negCameraPosMatrix:y});for(let t of u.nodes)io(e,t,h,e.transform.expandedFarZProjMatrix,E,D,O,u.materialOverrides,g,_);++E}}else{for(let t of u.nodes)ts(e,n,y,t,a,T,b,$);e.options.showModelBounds&&e.renderPass===`translucent`&&z.drawInstancedModelBounds&&z.drawInstancedModelBounds(e,u.aabb,a.instancedDataArray,b)}}}if(o){if(e.renderPass===`shadow`){for(let t of O)ao(t.mesh,t.nodeModelMatrix,e,n);for(let t of D)ao(t.mesh,t.nodeModelMatrix,e,n)}else lo(e,n,D,O,k)}}}(e,t,n,r,ro(e,n)),void C();if(!w.loaded())return;if(w.type===`batched-model`)return function(e,t,n,r){n.resetLayerRenderingStats(e);let o=e.context,s=e.transform,l=e.style.fog,u=e.shadowRenderer;if(s.projection.name!==`mercator`)return void d(`Drawing 3D landmark models for ${s.projection.name} projection is not yet implemented`);let f=e.transform.getFreeCameraOptions().position,p=en([],[f.x,f.y,f.z],e.transform.worldSize),m=_([],p),h=S(new Float64Array(16),m),g=rn(s.center.lat,s.zoom),v=1/g,y=dt(new Float64Array(16),[1,1,v]),b=T(new Float64Array(16),h,y),C=n.paint.get(`model-opacity`).constantOr(1),w=ii(e,n),E=e.renderPass===`shadow`,D=l&&!E?la(s):null,O=new q(o.gl.LEQUAL,q.ReadWrite,e.depthRangeFor3D),k=new q(o.gl.LEQUAL,q.ReadOnly,e.depthRangeFor3D),A=new a([1/0,1/0,1/0],[-1/0,-1/0,-1/0]),j=e.renderPass===`light-beam`,ee=n.paint.get(`model-color-use-theme`).constantOr(`default`)===`none`,te=E&&u?u.getCurrentCascadeFrustum():s.getFrustum(s.scaleZoom(s.worldSize)),M=n.paint.get(`model-front-cutoff`),P=M[2]<1,F=dn(e,n.paint.get(`model-cutoff-fade-range`)),I=n.getLayerRenderingStats();(function(e,t,n,r){let i=e.terrain?e.terrain.exaggeration():0,a=e.transform.zoom;for(let o of r){let r=t.getTile(o).getBucket(n);r&&(r.setFilter(n.filter),e.conflationActive&&r.updateReplacement(o,e.replacementSource),r.evaluateTransform(e,n),e.terrain&&i>0&&r.elevationUpdate(e.terrain,i,o,n.source),r.needsReEvaluation(e,a,n)&&r.evaluate(n))}})(e,t,n,r),function(){let a=new Map,d,f,m;P?(d=r.length-1,m=f=-1):(d=0,f=r.length,m=1);let h=at(),_=new i(0,0);for(let i=d;i!==f;i+=m){let d=r[i],f=t.getTile(d).getBucket(n);if(!f||!f.uploaded)continue;let m=!1;!E&&u&&u.enabled&&(m=u.getMaxCascadeForTile(d.toUnwrapped())===0);let v=s.calculatePosMatrix(d.toUnwrapped()),y=!!(f.modelTraits&nr.HasMapboxMeshFeatures);T(li,s.expandedFarZProjMatrix,v),T(ui,b,v),x(ui,ui),N(ui,ui);let S=!E&&u&&u.enabled?u.computeCascadeTileMatrices(v):null;!E&&P&&(x(Z,v),K(h,p,Z),_.x=h[0],_.y=h[1]);let L=1/ot(d.canonical),R=[];f.setFilter(n.filter);for(let t of f.getNodesInfo()){if(t.hiddenByReplacement||!t.node.meshes)continue;let n=t.node,r=0;e.terrain&&n.elevation&&(r=n.elevation*e.terrain.exaggeration());let i=t.aabb,a=A.min,o=A.max;a[0]=i.min[0],a[1]=i.min[1],a[2]=i.min[2]+r,o[0]=i.max[0],o[1]=i.max[1],o[2]=i.max[2]+r,K(a,a,v),K(o,o,v);let l=t.evaluatedScale;if(l[0]<=1&&l[1]<=1&&l[2]<=1&&A.intersects(te)===0)continue;if(!E){ra[0]=.5*(a[0]+o[0]),ra[1]=.5*(a[1]+o[1]),ra[2]=.5*(a[2]+o[2]);let n=B(p,ra)*g,r=e._debugParams.lodSwitchDistance,i=r>=0;if(i&&r>=9999)t.targetLod=0;else{let s;if(i)s=r;else{let e=(o[2]-a[2])*g*l[2],t=Math.max(o[0]-a[0],o[1]-a[1])*g*Math.max(l[0],l[1]),n;n=e>=30?1:t>=80?.5:Math.max(e,t)>=20?.25:0,s=2e3+3e3*n}ns(t,n,Math.min(e.frameTimeDelta,1e3/30),s,e._debugParams.lodSwitchFadeDuration)}}if(!E&&P){let e=1/6;t.cameraCollisionOpacity=p[0]>a[0]&&p[0]<o[0]&&p[1]>a[1]&&p[1]<o[1]&&p[2]*g<o[2]&&n.footprint&&se(_,n.footprint)?Math.max(t.cameraCollisionOpacity-e,0):Math.min(1,t.cameraCollisionOpacity+e)}let u=n.anchor?n.anchor[0]:0,d=n.anchor?n.anchor[1]:0,f=[u*(l[0]-1)+t.evaluatedTranslation[0]*L,d*(l[1]-1)+t.evaluatedTranslation[1]*L,r+t.evaluatedTranslation[2]],m=ua(aa,v,f,l);K(Q,c(Q,u,d,r),n.globalMatrix),K(Q,Q,m);let h=s.expandedFarZProjMatrix,y=h[2]*Q[0]+h[6]*Q[1]+h[10]*Q[2]+h[14];n.hidden=!1;let b=C;E||(P&&(b*=t.cameraCollisionOpacity,b*=as(m,s,t.aabb,M)),b*=is(F,y)),b===0?n.hidden=!0:R.push({nodeInfo:t,depth:y,opacity:b,tileTranslation:f})}E||R.sort((e,t)=>!P||e.opacity===1&&t.opacity===1?e.depth<t.depth?-1:1:e.opacity===1?-1:t.opacity===1?1:e.depth>t.depth?-1:1);for(let t of R){let{nodeInfo:r,tileTranslation:i,opacity:c}=t,{node:d,evaluatedScale:f}=r,p=null;if(e._debugParams.show3DModelFootprints&&d.footprint){let e=d.id||d.name||`footprint`;if(!a.has(e)){let t=ua(new Float64Array(16),li,i,f);a.set(e,{node:d,mvp:t})}}let h=y?0:r.emissiveStrength,g=r.targetLod,_=d.lodMeshes&&d.lodMeshes.length>0,x=_&&g>0&&g<1;if(E&&_&&Math.round(g)===1)continue;let C=ua(aa,v,i,f);T(C,C,d.globalMatrix);let A=D?T(ci,D,C):null,te=E&&u?u.calculateShadowPassMatrixFromMatrix(C):null;E||(T(ea,s.expandedFarZProjMatrix,C),T(X,b,C),ta[0]=1/f[0],ta[1]=-1/f[1],ta[2]=1/f[2],on(Z,ui,ta));let M=x?2:1,N=_&&Math.round(g)===1;for(let t=0;t<M;++t){let a=x?t===1:N,_=a?d.lodMeshes:d.meshes,v=x?a?-g:1-g:1;for(let t=0;t<_.length;++t){let g=_[t],b=!a&&t===d.lightMeshIndex,T=ea;if(b){if(!j&&!e.terrain&&e.shadowRenderer){e.currentLayer<e.firstLightBeamLayer&&(e.firstLightBeamLayer=e.currentLayer);continue}T=ua(di,li,i,f)}else if(j)continue;if(E){I&&(I.numRenderedVerticesInShadowPass+=g.vertexArray.length),ao(g,C,e,n,te);continue}I&&(I.numRenderedVerticesInTransparentPass+=g.vertexArray.length);let D={defines:[]},M=[],N=!!g.normalBuffer;u&&(u.useNormalOffset=N);let P=eo(r,g);if(to(D.defines,M,g,e,ee?null:n.lut,P),y||D.defines.push(`DIFFUSE_SHADED`),m&&D.defines.push(`SHADOWS_SINGLE_CASCADE`),l&&s.projection.name!==`globe`){let e=g.aabb.min,t=g.aabb.max,[n,r]=l.getOpacityForBounds(A,e[0],e[1],t[0],t[1]);D.overrideFog=n>=.05||r>=.05}let F=g.material,L;F.occlusionTexture&&F.occlusionTexture.offsetScale&&(L=F.occlusionTexture.offsetScale,D.defines.push(`OCCLUSION_TEXTURE_TRANSFORM`)),x&&D.defines.push(`DITHERED_DISCARD`);let R=e.getOrCreateProgram(`model`,D);if(u&&u.enabled){if(p!==N){for(let e=0;e<S.length;e++)ua(ca[e]=ca[e]||new Float64Array(16),S[e],i,f);u.setupShadowsFromCascadeMatrices(ca,R,N),p=N}else R.setShadowUniformValues(o,u.getShadowUniformValues())}e.uploadCommonUniforms(o,R,null,A);let z=F.pbrMetallicRoughness;z.metallicFactor=.9,z.roughnessFactor=.5;let B=ai(T,X,Z,d.globalMatrix,w,c,F,h,sa,L,void 0,void 0,v);B.u_model_mesh_params=da(g,d,b,a),P&&P.bind(o,R.program),!b&&(r.hasTranslucentParts||c<1)&&R.draw(e,o.gl.TRIANGLES,O,V.disabled,W.disabled,U.backCCW,B,n.id,g.vertexBuffer,g.indexBuffer,g.segments,n.paint,e.transform.zoom,void 0,M),R.draw(e,o.gl.TRIANGLES,b?k:O,V.disabled,b||c<1||r.hasTranslucentParts?W.alphaBlended:W.unblended,U.backCCW,B,n.id,g.vertexBuffer,g.indexBuffer,g.segments,n.paint,e.transform.zoom,void 0,M)}}if(e.options.showModelBounds&&!E&&!j&&z.drawModelBounds)for(let t=0;t<d.meshes.length;++t)t!==d.lightMeshIndex&&z.drawModelBounds(e,d.meshes[t].aabb,ea)}}if(e._debugParams.show3DModelFootprints&&a.size>0){let t=Array.from(a.keys()).sort();for(let n of t){let{node:t,mvp:r}=a.get(n);oo(e,0,t,r)}}}()}(e,t,n,r),void C();if(w.type!==`model`)return;let E=w.getModels(),D=[],O=e.transform.getFreeCameraOptions().position,k=en([],[O.x,O.y,O.z],e.transform.worldSize);_(k,k);let A=[],j=[],ee=0;for(let r of E){let i=t.getFeatureState(``,r.id),a={type:`Unknown`,id:r.id,properties:r.featureProperties},o=n.paint.get(`model-rotation`).evaluate(a,i),s=n.paint.get(`model-scale`).evaluate(a,i),c=n.paint.get(`model-translation`).evaluate(a,i),l=n.paint.get(`model-opacity`).evaluate(a,i);so(n,r.id,i,r.featureProperties,r.nodeOverrideNames,r.nodeOverrides),co(n,r.id,i,r.featureProperties,r.materialOverrideNames,r.materialOverrides),r.nodeOverrides.size>0&&r.computeBoundsAndApplyParent(),r.computeModelMatrix(e,o,s,c,h,f,!1);let u=S([],k),d=rn(r.position.lat,e.transform.zoom),p=dt([],[1,1,1/d]);D.push({zScaleMatrix:p,negCameraPosMatrix:u});for(let t of r.nodes)io(e,t,r.matrix,e.transform.expandedFarZProjMatrix,ee,A,j,r.materialOverrides,l,void 0,r.lightOverrides);ee++}if(A.sort((e,t)=>t.depth-e.depth),e.renderPass!==`shadow`){if(e._debugParams.show3DModelFootprints){let t=e.transform.projMatrix,n=new Map,r=(e,r)=>{if(e.footprint){let i=e.id||e.name||`footprint`;if(!n.has(i)){let a=T([],t,r);n.set(i,{node:e,mvp:a})}}};for(let e of j)r(e.node,e.modelMatrix);for(let e of A)r(e.node,e.modelMatrix);let i=Array.from(n.keys()).sort();for(let t of i){let{node:r,mvp:i}=n.get(t);oo(e,0,r,i)}}lo(e,n,A,j,D),C()}else{for(let t of j)ao(t.mesh,t.nodeModelMatrix,e,n);for(let t of A)ao(t.mesh,t.nodeModelMatrix,e,n);C()}},prepare:function(e,t,n){let r=t.getSource();if(!r.loaded())return;if(r.type===`vector`||r.type===`geojson`)return void(n.modelManager&&n.modelManager.upload(n,ro(n,e)));if(r.type===`batched-model`||r.type!==`model`)return;let i=r.getModels();for(let e of i)e.upload(n.context)},shaders:os,programUniforms:cs,ShadowRenderer:class{constructor(e){this.painter=e,this._enabled=!1,this._drawShadowAfterLayer=-1,this._numCascadesToRender=0,this._cascades=[],this._groundShadowTiles=[],this._receivers=new nc,this._depthMode=new q(e.context.gl.LEQUAL,q.ReadWrite,[0,1]),this._uniformValues=ce(),this._forceDisable=!1,this._devtoolsFolder=null,this.useNormalOffset=!1,this._shadowParameters={cascadeCount:2,normalOffset:3,shadowMapResolution:2048}}destroy(){for(let e of this._cascades)e.texture.destroy(),e.framebuffer.destroy();this._cascades=[]}_hasCasterGeometry(e,t){let n=this.painter.style.getLayerSourceCache(e);if(!n)return!1;let r=n.getSource();if(r.type===`model`)return r.getModels().length>0;let i=t[n.id];if(!i)return!1;for(let t of i){let r=n.getTile(t);if(r&&r.getBucket(e))return!0}return!1}updateShadowParameters(e,t,n){let r=this.painter;if(this._enabled=!1,this._drawShadowAfterLayer=-1,this._receivers.clear(),!t||!t.properties)return;let i=t.properties.get(`shadow-intensity`),a=t.properties.get(`shadow-draw-before-layer`);if(!t.shadowsEnabled()||i<=0)return;let o=-1,s=0;for(let t of r.style.order){let i=r.style._mergedLayers[t];i.hasShadowPass()&&!i.isHidden(e.zoom)&&this._hasCasterGeometry(i,n)&&(o=s),!a||a!==t&&a!==i.slot||(this._drawShadowAfterLayer=s>0?s-1:0),s+=1}if(this._enabled=o>=0,!this.enabled)return;this._drawShadowAfterLayer<0&&(this._drawShadowAfterLayer=o);let c=r.context,l=this._shadowParameters.shadowMapResolution,u=this._shadowParameters.shadowMapResolution;if(this._cascades.length===0||this._shadowParameters.shadowMapResolution!==this._cascades[0].texture.size[0]){this._cascades=[];for(let e=0;e<this._shadowParameters.cascadeCount;++e){let e=c.gl,t=c.createFramebuffer(l,u,0,`texture`),n=new g(c,{width:l,height:u,data:null},e.DEPTH_COMPONENT16);t.depthAttachment.set(n.texture),this._cascades.push({framebuffer:t,texture:n,matrix:[],far:0,boundingSphereRadius:0,frustum:new sn,scale:0})}}this.shadowDirection=O(t);let d=0;if(e.elevation){let t=e.elevation,n=[1e4,-1e4];t.visibleDemTiles.filter(e=>e.dem).forEach(e=>{let t=e.dem.tree;n[0]=Math.min(n[0],t.minimums[0]),n[1]=Math.max(n[1],t.maximums[0])}),n[0]!==1e4&&(d=(n[1]-n[0])*t.exaggeration())}let f=1.5*e.cameraToCenterDistance,p=3*f,m=new Float64Array(16);for(let t=0;t<this._cascades.length;++t){let n=this._cascades[t],r=e.height/50,i=1;this._shadowParameters.cascadeCount===1?i=p:t===0?i=f:(r=f,i=p);let[a,o]=ic(e,this.shadowDirection,r,i,this._shadowParameters.shadowMapResolution,d);n.scale=e.scale,n.matrix=a,n.boundingSphereRadius=o,x(m,n.matrix),n.frustum=sn.fromInvProjectionMatrix(m,1,0,!0),n.far=i}let h=this._cascades.length-1;this._uniformValues.u_fade_range=[.75*this._cascades[h].far,this._cascades[h].far],this._uniformValues.u_shadow_intensity=i,this._uniformValues.u_shadow_direction=[this.shadowDirection[0],this.shadowDirection[1],this.shadowDirection[2]],this._uniformValues.u_shadow_texel_size=1/this._shadowParameters.shadowMapResolution,this._uniformValues.u_shadow_map_resolution=this._shadowParameters.shadowMapResolution,this._uniformValues.u_shadowmap_0=C.ShadowMap0,this._uniformValues.u_shadowmap_1=C.ShadowMap0+1,this._groundShadowTiles=r.transform.coveringTiles({tileSize:512,renderWorldCopies:!0});let _=r.transform.elevation;for(let e of this._groundShadowTiles){let t={min:0,max:0};if(_){let n=_.getMinMaxForTile(e);n&&(t=n)}this.addShadowReceiver(e.toUnwrapped(),t.min,t.max)}}get enabled(){return this._enabled&&!this._forceDisable}set enabled(e){this._enabled=e}drawShadowPass(e,t){if(!this.enabled)return;let n=this.painter,r=n.context;this._numCascadesToRender=this._receivers.computeRequiredCascades(n.transform.getFrustum(0),n.transform.worldSize,this._cascades),r.viewport.set([0,0,this._shadowParameters.shadowMapResolution,this._shadowParameters.shadowMapResolution]);for(let i=0;i<this._numCascadesToRender;++i){n.currentShadowCascade=i,r.bindFramebuffer.set(this._cascades[i].framebuffer.framebuffer),r.clear({color:b.white,depth:1});for(let r of e.order){let i=e._mergedLayers[r];if(!i.hasShadowPass()||i.isHidden(n.transform.zoom))continue;let a=e.getLayerSourceCache(i),o=a?t[a.id]:void 0;(i.type===`model`||o&&o.length)&&n.renderLayer(n,a,i,o)}}n.currentShadowCascade=0}drawGroundShadows(){if(!this.enabled)return;let e=this.painter,t=e.style,n=e.context,r=n.gl,i=t.directionalLight,a=t.ambientLight;if(!i||!a)return;let o=[],s=dn(e,e.longestCutoffRange);s.shouldRenderCutoff&&o.push(`RENDER_CUTOFF`),o.push(`RENDER_SHADOWS`),this.useNormalOffset&&o.push(`NORMAL_OFFSET`);let c=an(t,i,a),l=new q(r.LEQUAL,q.ReadOnly,e.depthRangeFor3D),u=new V({func:r.EQUAL,mask:255},0,255,r.KEEP,r.KEEP,r.KEEP);for(let t of this._groundShadowTiles){let i=t.toUnwrapped(),a=e.isTileAffectedByFog(t),d=e.getOrCreateProgram(`groundShadow`,{defines:o,overrideFog:a});this.setupShadows(i,d),e.uploadCommonUniforms(n,d,i,null,s);let f=ss(e.transform.calculateProjMatrix(i),c);d.draw(e,r.TRIANGLES,l,u,W.multiply,U.disabled,f,`ground_shadow`,e.tileExtentBuffer,e.quadTriangleIndexBuffer,e.tileExtentSegments,null,e.transform.zoom,null,null)}}getShadowPassDepthMode(){return this._depthMode}getGroundShadowLayerIndex(){return this._drawShadowAfterLayer}calculateShadowPassMatrixFromTile(e){let t=this.painter.transform,n=this._cascades[this.painter.currentShadowCascade].matrix;return T(new Float32Array(16),n,t.calculatePosMatrix(e))}calculateShadowPassMatrixFromMatrix(e){return T(ec,this._cascades[this.painter.currentShadowCascade].matrix,e)}setupShadows(e,t,n){if(!this.enabled)return;let r=this.painter.transform,i=this.painter.context,a=i.gl,o=this._uniformValues,s=r.calculatePosMatrix(e);for(let e=0;e<this._cascades.length;e++){let t=us(e);T(t,this._cascades[e].matrix,s),o[e===0?`u_light_matrix_0`:`u_light_matrix_1`]=t,i.activeTexture.set(a.TEXTURE0+C.ShadowMap0+e),this._cascades[e].texture.bindExtraParam(a.LINEAR,a.LINEAR,a.CLAMP_TO_EDGE,a.CLAMP_TO_EDGE,a.GREATER)}if(this.useNormalOffset=!!n,this.useNormalOffset){let t=ot(e.canonical),i=2/r.tileSize*m/this._shadowParameters.shadowMapResolution,a=i*this._cascades[0].boundingSphereRadius,s=i*this._cascades.at(-1).boundingSphereRadius,c=(n===`vector-tile`?1:3)*function(e){let t=F((e-22)/-22,0,1);return .125*(1-t)+4*t}(r.zoom);o.u_shadow_normal_offset=[t,a*c,s*c],o.u_shadow_bias=[1e-4,.0012,.012]}else o.u_shadow_bias=[36e-5,.0012,.012];t.setShadowUniformValues(i,o)}computeCascadeTileMatrices(e){let t=this._shadowParameters.cascadeCount;for(let n=0;n<t;n++){let t=ds[n]=ds[n]||new Float64Array(16);T(t,this._cascades[n].matrix,e)}return ds.length=t,ds}setupShadowsFromMatrix(e,t,n=!1){if(!this.enabled)return;let r=this._shadowParameters.cascadeCount;for(let t=0;t<r;t++)T(us(t),this._cascades[t].matrix,e);ls.length=r,this.setupShadowsFromCascadeMatrices(ls,t,n)}setupShadowsFromCascadeMatrices(e,t,n=!1){if(!this.enabled)return;let r=this.painter.context,i=r.gl,a=this._uniformValues;for(let t=0;t<this._shadowParameters.cascadeCount;t++)a[t===0?`u_light_matrix_0`:`u_light_matrix_1`]=e[t],r.activeTexture.set(i.TEXTURE0+C.ShadowMap0+t),this._cascades[t].texture.bindExtraParam(i.LINEAR,i.LINEAR,i.CLAMP_TO_EDGE,i.CLAMP_TO_EDGE,i.GREATER);if(this.useNormalOffset=n,n){let e=this._shadowParameters.normalOffset;a.u_shadow_normal_offset=[1,e,e],a.u_shadow_bias=[6e-5,.0012,.012]}else a.u_shadow_bias=[36e-5,.0012,.012];t.setShadowUniformValues(r,a)}getShadowUniformValues(){return this._uniformValues}getCurrentCascadeFrustum(){return this._cascades[this.painter.currentShadowCascade].frustum}computeSimplifiedTileShadowVolume(e,t,n,r){if(r[2]>=0)return{};let i=function(e,t,n){let r=n/(1<<e.canonical.z);return new a([e.canonical.x*r+e.wrap*n,e.canonical.y*r+e.wrap*n,0],[(e.canonical.x+1)*r+e.wrap*n,(e.canonical.y+1)*r+e.wrap*n,t])}(e,t,n).getCorners(),o=t/-r[2];r[0]<0?(G(i[0],i[0],[r[0]*o,0,0]),G(i[3],i[3],[r[0]*o,0,0])):r[0]>0&&(G(i[1],i[1],[r[0]*o,0,0]),G(i[2],i[2],[r[0]*o,0,0])),r[1]<0?(G(i[0],i[0],[0,r[1]*o,0]),G(i[1],i[1],[0,r[1]*o,0])):r[1]>0&&(G(i[2],i[2],[0,r[1]*o,0]),G(i[3],i[3],[0,r[1]*o,0]));let s={};return s.vertices=i,s.planes=[rc(i[1],i[0],i[4]),rc(i[2],i[1],i[5]),rc(i[3],i[2],i[6]),rc(i[0],i[3],i[7])],s}addShadowReceiver(e,t,n){this._receivers.add(e,a.fromTileIdAndHeight(e,t,n))}getMaxCascadeForTile(e){let t=this._receivers.get(e);return t&&t.lastCascade?t.lastCascade:0}},drawGroundEffect:ti,queryModelLayerRendered:function(e,t,n,r){let i=n.getSource();if(!i||i.type!==`model`)return{};let a=i,o={};o[e.id]=[];let s=o[e.id],c=0;for(let i of a.models){let a=n.getFeatureState(e.sourceLayer,i.id),o={type:`Unknown`,id:i.id,properties:i.featureProperties},l=e.paint.get(`model-rotation`).evaluate(o,a),u=e.paint.get(`model-scale`).evaluate(o,a),d=e.paint.get(`model-translation`).evaluate(o,a),f=e.paint.get(`model-elevation-reference`),p=[];ar(p,i,r,i.position,l,u,d,f===`ground`,f===`ground`,!1),r.projection.name===`globe`&&(p=sr(p,r));let m=T([],r.projMatrix,p),h=t.isPointQuery()?t.screenBounds:t.screenGeometry,g=ur(h,r,m,i.aabb);if(g!=null){let t=new de(void 0,0,0,0,i.id);t.layer=e.layer,t.properties=structuredClone(i.featureProperties),t.properties.layer=e.id,t.properties.uri=i.uri,t.properties.orientation=i.orientation,t.sourceLayer=e.sourceLayer,t.geometry={type:`Point`,coordinates:[i.position.lng,i.position.lat]},t.state=a,t.source=e.source,s.push({featureIndex:c,feature:t,intersectionZ:g})}++c}return o},queryModelLayerIntersectsFeature:function(e,t,n,r,i,a){if(!e.modelManager)return!1;let o=e.modelManager,s=t.tile.getBucket(e);if(!(s&&s instanceof dr))return!1;for(let r in s.instancesPerModel){let c=s.instancesPerModel[r],l=n.id===void 0?n.properties&&Object.hasOwn(n.properties,`id`)?n.properties.id:void 0:n.id;if(Object.hasOwn(c.idToFeaturesIndex,l)){let n=c.features[c.idToFeaturesIndex[l]],u=o.getModel(r,a||e.scope);if(!u)return!1;let d=[],f=new p(0,0),m=s.canonical,h=Number.MAX_VALUE;for(let e=0;e<n.instancedDataCount;++e){let r=16*(n.instancedDataOffset+e),a=c.instancedDataArray.float32,o=[a[r+4],a[r+5],a[r+6]];si(m,f,Math.floor(a[r]),Math.floor(a[r+1])),ar(d,u,i,f,n.rotation,n.scale,o,!1,!1,!1),i.projection.name===`globe`&&(d=sr(d,i));let s=T([],i.projMatrix,d),l=t.queryGeometry,p=l.isPointQuery()?l.screenBounds:l.screenGeometry,g=ur(p,i,s,u.aabb);g!=null&&(h=Math.min(g,h))}return h!==Number.MAX_VALUE&&h}}return!1},loadMatchingModelFeature:function(e,t,n,r){let i=e.getNodesInfo()[t];if(!i||i.hiddenByReplacement||!i.node.meshes)return;let a=Number.MAX_VALUE,o=i.node,s=n.tile,c=r.calculatePosMatrix(s.tileID.toUnwrapped()),l=i.evaluatedScale,u=0;r.elevation&&o.elevation&&(u=o.elevation*r.elevation.exaggeration());let d=o.anchor?o.anchor[0]:0,f=o.anchor?o.anchor[1]:0,m=ee(new Float64Array(16),c,[d*(l[0]-1),f*(l[1]-1),u]);on(m,m,l);let h=n.queryGeometry,g=h.isPointQuery()?h.screenBounds:h.screenGeometry,_=function(e){let t=T([],m,e.globalMatrix);T(t,r.expandedFarZProjMatrix,t);for(let n=0;n<e.meshes.length;++n){let i=e.meshes[n];if(n===e.lightMeshIndex)continue;let o=ur(g,r,t,i.aabb);o!=null&&(a=Math.min(o,a))}if(e.children)for(let t of e.children)_(t)};if(_(o),a===Number.MAX_VALUE)return;let v=new p(0,0);return si(s.tileID.canonical,v,i.node.anchor[0],i.node.anchor[1]),{intersectionZ:a,position:v,feature:i.feature}},ModelSource:class e extends y{constructor(e,t,n,r){super(),this.id=e,this.type=`model`,this.models=[],this._options=t,this._modelsInfo=new Map,this._abortController=null}cancelModelRequests(){this._abortController&&=(this._abortController.abort(),null)}async loadGLTFFromURI(e,t){return or(e,e=>this.map._requestManager.transformRequest(e,o.Model,t),t)}async loadModel(t,n,r){try{let i=await this.loadGLTFFromURI(n.uri,r);if(r.aborted)return;let a=this._modelsInfo.get(t);if(!a)return;let o=ir(i),s=a.modelSpec,c=new rr(t,s.uri,s.position,s.orientation,o);e.applyModelSpecification(c,s),c.computeBoundsAndApplyParent(),this.models.push(c),a.model=c}catch(e){if(r.aborted)return;this.fire(new nt(Error(`Could not load model ${t} from ${n.uri}`,{cause:e})))}}async load(){this._abortController||=new AbortController;let t=this._abortController.signal,n=[];for(let r in this._options.models){let i=this._options.models[r],a=this._modelsInfo.get(r);if(a&&a.model){a.modelSpec=i;let t=a.model;t.position=i.position==null?new p(0,0):new p(i.position[0],i.position[1]),t.orientation=i.orientation??[0,0,0],e.applyModelSpecification(t,i),t.computeBoundsAndApplyParent(),this.models.push(t)}else a?a.modelSpec=i:(this._modelsInfo.set(r,{modelSpec:i,model:null}),n.push(this.loadModel(r,i,t)))}n.length===0?this.loaded()&&this.fire(new ln(`data`,{dataType:`source`,sourceDataType:`metadata`})):(await Promise.allSettled(n),t.aborted||this.fire(new ln(`data`,{dataType:`source`,sourceDataType:`metadata`})))}static arrayFromColorSpecification(e){let t=e;if(t===void 0)return;if(Array.isArray(t))return[t[0],t[1],t[2]];let n=b.parse(t);return n?[n.r,n.g,n.b]:void 0}static applyModelSpecification(t,n){if(n.nodeOverrides&&e.convertNodeOverrides(t,n.nodeOverrides),n.materialOverrides&&e.convertMaterialOverrides(t,n.materialOverrides),n.nodeOverrideNames&&(t.nodeOverrideNames=[...n.nodeOverrideNames]),n.materialOverrideNames&&(t.materialOverrideNames=[...n.materialOverrideNames]),n.featureProperties&&(t.featureProperties=n.featureProperties),n.lightOverrides){let r=n.lightOverrides,i=e.arrayFromColorSpecification(r[`light-ambient-color`]),a=e.arrayFromColorSpecification(r[`light-directional-color`]);t.lightOverrides={ambientIntensity:r[`light-ambient-intensity`],ambientColor:i,directionalIntensity:r[`light-directional-intensity`],directionalColor:a}}else t.lightOverrides=void 0}static convertNodeOverrides(e,t){if(Array.isArray(t)&&t.every(e=>typeof e==`string`)){e.nodeOverrideNames=[];for(let n of t)e.nodeOverrideNames.push(n)}else Object.entries(t).forEach(([t,n])=>{let r={orientation:[0,0,0],minZoom:void 0,maxZoom:void 0};if(Object.hasOwn(n,`orientation`)){let e=n.orientation;e&&(r.orientation=e)}Object.hasOwn(n,`minzoom`)&&(r.minZoom=n.minzoom),Object.hasOwn(n,`maxzoom`)&&(r.maxZoom=n.maxzoom),e.nodeOverrides.set(t,r)})}static convertMaterialOverrides(t,n){if(Array.isArray(n)&&n.every(e=>typeof e==`string`)){t.materialOverrideNames=[];for(let e of n)t.materialOverrideNames.push(e)}else Object.entries(n).forEach(([n,r])=>{let i=e.arrayFromColorSpecification(r[`model-color`]),a={color:i===void 0?new b(1,1,1):new b(i[0],i[1],i[2]),colorMix:0,emissionStrength:0,opacity:1},o=r[`model-color-mix-intensity`];o!==void 0&&(a.colorMix=o);let s=r[`model-emissive-strength`];s!==void 0&&(a.emissionStrength=s);let c=r[`model-opacity`];c!==void 0&&(a.opacity=c),t.materialOverrides.set(n,a)})}onAdd(e){this.map=e,this.load()}hasTransition(){return!1}loaded(){if(this._modelsInfo.size===0)return!0;for(let e of this._modelsInfo.values())if(e.model==null)return!1;return!0}getModels(){return this.models}loadTile(e,t){}serialize(){return this._options}setProperty(e,t){return!1}reload(){this.cancelModelRequests();let e=ct(this.id,this.scope);this.map.style.clearSource(e),this.models=[],this._modelsInfo.clear(),this.load()}onRemove(e){this.cancelModelRequests()}setModels(e){this.models=[];let t=new Map;for(let n in e){let r=e[n],i=this._modelsInfo.get(n);i&&i.modelSpec.uri===r.uri&&t.set(n,i)}if(this._modelsInfo.size!==t.size){this.cancelModelRequests();for(let[e,n]of t)n.model||t.delete(e)}this._modelsInfo=t,this._options.models=e,this.load()}},Tiled3dModelSource:class extends y{constructor(e,t,n,r){super(),this.type=`batched-model`,this.id=e,this.tileSize=512,this._options=t,this.tiles=this._options.tiles,this.maxzoom=t.maxzoom||19,this.minzoom=t.minzoom||0,this.roundZoom=!0,this.usedInConflation=!0,this.dispatcher=n,this.reparseOverscaled=!1,this.scheme=`xyz`,this._loaded=!1,this.setEventedParent(r)}onAdd(e){this.map=e,this.load()}reload(){this.cancelTileJSONRequest();let e=ct(this.id,this.scope);this.load(()=>this.map.style.clearSource(e))}cancelTileJSONRequest(){this._tileJSONRequest&&=(this._tileJSONRequest.cancel(),null)}load(e){this._loaded=!1,this.fire(new ln(`dataloading`,{dataType:`source`}));let t=Array.isArray(this.map._language)?this.map._language.join():this.map._language,n=this.map.getWorldview();this._tileJSONRequest=ie(this._options,this.map._requestManager,t,n,(r,i)=>{this._tileJSONRequest=null,this._loaded=!0,r?(t&&console.warn(`Ensure that your requested language string is a valid BCP-47 code or list of codes. Found: ${t}`),n&&n.length!==2&&console.warn(`Requested worldview strings must be a valid ISO alpha-2 code. Found: ${n}`),this.fire(new nt(r))):i&&(Object.assign(this,i),this.tileBounds=new oe(i),j(i.tiles,this.map._requestManager._customAccessToken),this.fire(new ln(`data`,{dataType:`source`,sourceDataType:`metadata`})),this.fire(new ln(`data`,{dataType:`source`,sourceDataType:`content`}))),e&&e(r)})}hasTransition(){return!1}hasTile(e){return!this.tileBounds||this.tileBounds.contains(e.canonical)}loaded(){return this._loaded}async loadTile(e,t){let n=this.map._requestManager.normalizeTileURL(e.tileID.canonical.url(this.tiles,this.scheme)),r=!e.actor||e.state===`expired`;if(r)e.actor=this.dispatcher.getActor();else{if(e.state===`loading`)return void(e.reloadCallback=t);if(e.buckets){let t=Object.values(e.buckets);for(let e of t)e.dirty=!0;e.state=`loaded`;return}}let i=r?`loadTile`:`reloadTile`,a=new AbortController;e.request=a;let s=(n,r)=>(delete e.request,e.aborted?t(null):n&&!et(n)?t(n):(this.map._refreshExpiredTiles&&r&&e.setExpiryData(k(r.headers)),e.loadModelData(r,this.map.painter),e.state=`loaded`,t(null),void(e.reloadCallback&&=(this.loadTile(e,e.reloadCallback),null))));try{let r=await this.map._requestManager.transformRequest(n,o.Tile,a.signal);if(a.signal.aborted)return t(null);let c={request:r,data:void 0,uid:e.uid,tileID:e.tileID,tileZoom:e.tileZoom,zoom:e.tileID.overscaledZ,tileSize:this.tileSize*e.tileID.overscaleFactor(),type:this.type,source:this.id,scope:this.scope,showCollisionBoxes:this.map.showCollisionBoxes,renderSourceType:e.renderSourceType,brightness:this.map.style&&this.map.style.getBrightness()||0,pixelRatio:P.devicePixelRatio,promoteId:this.promoteId};e.request=e.actor.sendCancelable(i,c,{},s)}catch(e){if(a.signal.aborted)return t(null);t(e)}}abortTile(e){e.request&&(e.request.abort(),delete e.request),e.actor&&e.actor.notify(`abortTile`,{uid:e.uid,type:this.type,source:this.id,scope:this.scope})}serialize(){return{...this._options}}},loadModel:lr};export{ac as Standard};