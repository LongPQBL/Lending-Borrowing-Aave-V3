// Package only files referenced by the numbered review into the Pages artifact.
import {readFile,mkdir,copyFile} from 'node:fs/promises';import {resolve,dirname,relative,isAbsolute} from 'node:path';
const root=resolve('..'),dest=resolve('dist'),review=resolve(root,'design-v15-review');const manifest=JSON.parse(await readFile(resolve(review,'manifest.json'),'utf8'));if(manifest.total!==86||manifest.states.length!==86)throw Error('Expected 86 review states');
for(const path of ['design-v15-review/index.html','design-v15-review/manifest.json',...manifest.states.map(state=>state.image)]){const source=resolve(root,path),rel=relative(root,source);if(rel.startsWith('..')||isAbsolute(rel))throw Error('Invalid review image path');const target=resolve(dest,rel);await mkdir(dirname(target),{recursive:true});await copyFile(source,target)}
console.log('Packaged 86-state review for Pages');
