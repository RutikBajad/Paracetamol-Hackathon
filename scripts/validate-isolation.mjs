import assert from 'node:assert/strict';
import {getVisibleParts} from '../src/features/human-atlas/isolation-geometry.ts';

const parts=[
  {id:'femur',name:'Femur',conceptId:'femur',system:'skeletal',chunk:0,positions:0,normals:0,indices:0,vertexCount:3,indexCount:3,bounds:[[0,0,0],[1,1,1]]},
  {id:'heart-left',name:'Left heart',conceptId:'heart',system:'cardiac',chunk:0,positions:0,normals:0,indices:0,vertexCount:3,indexCount:3,bounds:[[0,0,0],[1,1,1]]},
  {id:'heart-right',name:'Right heart',conceptId:'heart',system:'cardiac',chunk:0,positions:0,normals:0,indices:0,vertexCount:3,indexCount:3,bounds:[[0,0,0],[1,1,1]]},
  {id:'brain',name:'Brain',conceptId:'brain',system:'nervous',chunk:0,positions:0,normals:0,indices:0,vertexCount:3,indexCount:3,bounds:[[0,0,0],[1,1,1]]},
];
const ids=(visible,selected,isolate)=>getVisibleParts(parts,visible,selected,isolate).map(part=>part.id);

assert.deepEqual(ids(['skeletal'],[],false),['femur'],'The visible system should render before selection.');
assert.deepEqual(ids(['skeletal'],['heart-left','heart-right'],false),['femur','heart-left','heart-right'],'Selecting a structure should retain it while surrounding visible anatomy remains.');
assert.deepEqual(ids(['skeletal'],['heart-left','heart-right'],true),['heart-left','heart-right'],'Isolation should keep all selected structure pieces and hide surrounding anatomy.');
assert.deepEqual(ids(['skeletal'],[],true),[],'An empty isolation selection should render no anatomy.');
assert.deepEqual(ids(['skeletal'],['missing'],true),[],'Invalid isolated structure IDs should be ignored.');
assert.deepEqual(ids(['skeletal'],['missing'],false),['femur'],'Invalid selection IDs should not hide visible anatomy.');
assert.deepEqual(ids(['skeletal'],['brain'],true),['brain'],'Switching isolated structures should replace the previous isolated result.');
assert.deepEqual(ids(['skeletal'],[],false),['femur'],'Resetting isolation should restore the visible systems.');

const selected=['heart-left','heart-right','missing'];
const initial=JSON.stringify({parts,selected});
for(let repeat=0;repeat<10;repeat++){
  assert.deepEqual(ids(['skeletal'],selected,true),['heart-left','heart-right']);
  assert.deepEqual(ids(['skeletal'],selected,false),['femur','heart-left','heart-right']);
}
assert.equal(JSON.stringify({parts,selected}),initial,'Repeated isolation/restoration must not mutate source data or selections.');
assert.deepEqual(getVisibleParts([],['skeletal'],[],true),[],'Empty atlas data should remain safe.');

console.log('Structure selection, isolation, restoration, switching, reset, invalid IDs, repeated operations, and empty atlas checks passed.');
