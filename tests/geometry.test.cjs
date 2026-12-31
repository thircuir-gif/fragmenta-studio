const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
function core(name){
  const i=html.indexOf('const '+name+' = (() =>');
  assert(i>=0);
  return Function(html.slice(i,html.indexOf('\n})();',i)+6)+'\nreturn '+name)();
}
const VC=core('VC');
const FR=core('FR');
const P={"name":"Yuhuchun","seed":5,"height":300,"width":180,"depthRatio":1,"profile":[0.6,0.82,0.97,1,0.94,0.8,0.62,0.45,0.34,0.3,0.31,0.37,0.5],"foot":0.04,"footClean":0.06,"rimClean":0.08,"lip":0,"lobes":0,"lobeDepth":0,"lobeSharp":1,"twist":0,"irregular":0,"detail":2,"bumps":0,"bumpSize":0.2,"bumpHeight":0.1,"strata":0,"strataDepth":0,"lean":0,"leanDir":0,"sides":0,"facet":0,"push":0,"pushDir":0,"pushHeight":0.5,"smoothness":0.6,"clay":"jade","finish":"glazed","shrink":18,"mouthMin":40,"wall":5,"spareHeight":40,"moldMode":"auto","moldParts":3,"moldMax":9,"seamMode":"curved","seamRotation":0,"draft":3,"plasterWall":30,"adapt":true,"face":0,"faceDir":0,"faceSoft":0.3,"faceB":"smooth","faceBAmt":1,"bandBase":"asis","bandMid":"asis","bandTop":"asis","bandLow":0.3,"bandHigh":0.7,"bandSoft":0.08,"asym":0,"asymSeed":1,"asymShape":false,"seamMarks":true,"sqMode":"none","sqAmount":0.5,"sqHeight":0.5,"sqSpan":0.25,"sqFolds":7,"sqSharp":0.5,"sqCompress":0.3,"sqRipples":6,"sqChaos":0.4,"sqSeed":1,"sqBag":1,"sqDents":0,"sqDentSize":0.12,"sqDentDepth":0.12,"pieces":24,"brSeed":1,"impact":true,"impactDir":30,"impactHeight":0.55,"focus":0.6,"wander":0.5,"jag":0.5,"relief":0.35,"minPiece":15,"explode":0.25,"brRes":"std","brColor":false,"preset":"Yuhuchun","exportRes":"std"};
const result=FR.shatter(VC,P,P,FR.spacing(P,'std'));
assert(result.pieces.length>1);
const H=P.height/(1-P.shrink/100);
for (const shard of result.pieces) {
  assert.equal(FR.checkClosed(shard),0);
  for(let i=2;i<shard.positions.length;i+=3) assert(shard.positions[i]<=H+.0001);
}
console.log('Checked all '+result.pieces.length+' closed shards and the rim height.');
