(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.KeyLab=factory();}(typeof self!=='undefined'?self:this,function(){
'use strict';
function num(raw,label){const s=String(raw).trim().replace(/[\u0660-\u0669]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[\u06f0-\u06f9]/g,c=>String(c.charCodeAt(0)-1776)).replace(/[\u066b\u060c]/g,'.').replace(/[\u2212\u2013]/g,'-');if(!/^[+-]?\d+(\.\d+)?$/.test(s))throw Error('اكتب '+label+' رقمًا.');return +s;}
function fmt(x){if(x===0)return '0';const a=Math.abs(x);if(a>=1e7||a<1e-4)return x.toExponential(4).replace(/^-/,'−');let s=x.toPrecision(6);if(s.indexOf('e')>=0)s=x.toFixed(10);s=s.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'');return s.replace(/^-/,'−');}
function positive(raw,label){const v=num(raw,label);if(v<=0)throw Error(label+' يجب أن يكون أكبر من صفر.');return v;}
function checkWidth(dRaw,bRaw){
  const d=positive(dRaw,'قطر العمود (mm)'),b=positive(bRaw,'عرض المفتاح (mm)');
  if(b>=d)throw Error('عرض المفتاح يجب أن يكون أصغر من قطر العمود.');
  return {d:d/1000,b:b/1000};
}
function shear(torqueRaw,dRaw,bRaw,lengthRaw){
  const G=checkWidth(dRaw,bRaw);
  const T=positive(torqueRaw,'عزم العمود (N·m)'),l=positive(lengthRaw,'طول المفتاح (mm)');
  const tau=2*T/(G.d*G.b*(l/1000));
  return {tau,tauMPa:tau/1e6,area:G.b*(l/1000),force:T/(G.d/2)};
}
function crushing(torqueRaw,dRaw,lengthRaw,heightRaw){
  const d=positive(dRaw,'قطر العمود (mm)'),l=positive(lengthRaw,'طول المفتاح (mm)'),h=positive(heightRaw,'ارتفاع المفتاح (mm)');
  const T=positive(torqueRaw,'عزم العمود (N·m)');
  const sigma=4*T/((d/1000)*(l/1000)*(h/1000));
  return {sigma,sigmaMPa:sigma/1e6,area:(l/1000)*(h/1000)/2,force:T/(d/2000)};
}
function lengthFor(torqueRaw,dRaw,bRaw,allowRaw){
  const G=checkWidth(dRaw,bRaw);
  const T=positive(torqueRaw,'عزم العمود (N·m)'),tau=positive(allowRaw,'إجهاد القص المسموح (MPa)');
  const l=2*T/(G.d*G.b*tau*1e6);
  return {length:l,millimetres:l*1000,force:T/(G.d/2)};
}
return {shear,crushing,lengthFor,fmt};
}));