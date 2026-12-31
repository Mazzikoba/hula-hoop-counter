// 저장소의 웹 앱 파일을 앱(www) 폴더로 복사
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..','..'),www=path.resolve(__dirname,'..','www');
fs.rmSync(www,{recursive:true,force:true});fs.mkdirSync(www,{recursive:true});
const cp=(src,dst)=>{const s=path.join(root,src),d=path.join(www,dst||src);if(!fs.existsSync(s))return;
  if(fs.statSync(s).isDirectory()){fs.mkdirSync(d,{recursive:true});for(const f of fs.readdirSync(s))cp(path.join(src,f),path.join(dst||src,f));}
  else{fs.mkdirSync(path.dirname(d),{recursive:true});fs.copyFileSync(s,d);}};
['index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-512-any.png','apple-touch-icon.png','img','mp','models'].forEach(f=>cp(f));
console.log('copied web files to',www);
