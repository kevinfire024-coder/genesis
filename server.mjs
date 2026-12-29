import {createServer} from 'node:http';
import {appendFile,readFile} from 'node:fs/promises';
const assets=new Map(Object.entries({'/':'index.html','/index.html':'index.html','/film.css':'film.css','/film.js':'film.js','/genesis.jpg':'genesis.jpg','/proposal.pdf':'摺維者_創世構型_電影企劃書.pdf','/archive.html':'archive.html','/styles.css':'styles.css','/script.js':'script.js'}));
const types={html:'text/html',js:'text/javascript',css:'text/css',jpg:'image/jpeg',pdf:'application/pdf'};
createServer(async(req,res)=>{
 const end=code=>res.writeHead(code).end();
 try{
 if(req.headers.host!=='localhost:4186'&&req.headers.host!=='127.0.0.1:4186')return end(403);
 if(req.url==='/apply'&&req.method==='POST'){
 if(req.headers['content-type']!=='application/json'||req.headers.origin!=='http://'+req.headers.host)return end(403);
 let body='';req.setEncoding('utf8');
 for await(const chunk of req){body+=chunk;if(body.length>5000)return end(413)}
 let entry;try{entry=JSON.parse(body)}catch{return end(400)}
 const {mode,name,email,url,note}=entry||{};
 if(![mode,name,email,url,note].every(x=>typeof x==='string')||!name.trim()||!note.trim()||!mode.trim()||name.length>70||mode.length>30||email.length>150||!/^\S+@\S+$/.test(email)||url.length>350||note.length>1200)return end(400);
 await appendFile(process.env.FILM_RECORDS||'.film-records.jsonl',JSON.stringify({time:new Date(),mode,name,email,url,note})+'\n',{mode:0o600});
 return end(201);
 }
 const file=assets.get(req.url.split('?')[0]);
 if(!file)return end(404);
 const data=await readFile(file);res.setHeader('Content-Type',types[file.split('.').pop()]);res.end(data);
 }catch{end(500)}
}).listen(4186,'127.0.0.1');
