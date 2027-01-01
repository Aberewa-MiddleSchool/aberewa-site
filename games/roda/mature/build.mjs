import {build} from 'esbuild';
import {copyFileSync,writeFileSync,readdirSync,statSync,mkdirSync} from 'node:fs';
import {fileURLToPath} from 'node:url';
process.chdir(fileURLToPath(new URL('.',import.meta.url)));
mkdirSync('vendor',{recursive:true});
copyFileSync('node_modules/phaser/dist/phaser.min.js','vendor/phaser-4.2.1.min.js');
copyFileSync('node_modules/fflate/umd/index.js','vendor/fflate.js');
copyFileSync('node_modules/fflate/LICENSE','vendor/fflate-LICENSE.txt');
await build({
  absWorkingDir:process.cwd(),entryPoints:['src/main.ts'],bundle:true,format:'iife',target:'es2020',outfile:'dist/bundle.js',
  plugins:[{name:'phaser-global',setup(b){
    b.onResolve({filter:/^phaser$/},()=>({path:'phaser',namespace:'runtime'}));
    b.onLoad({filter:/.*/,namespace:'runtime'},()=>({contents:'module.exports = globalThis.Phaser;'}));
  }}]
});
function tree(dir){
  return readdirSync(dir).sort().flatMap(f=>{
    const path=dir+'/'+f;
    return statSync(path).isDirectory()?tree(path):[path];
  });
}
const paths=['index.html','vendor/phaser-4.2.1.min.js','dist/bundle.js','LICENSES.txt','offline.js','cover.webp',...tree('assets')];
writeFileSync('files.json', JSON.stringify(paths.map(path=>[path,statSync(path).size])));
