import {createServer} from 'node:http';
import {DatabaseSync} from 'node:sqlite';
import {readFileSync} from 'node:fs';
import {isTester,canonical,award,insert,lookup} from './fortune.mjs';
const root=new URL('../',import.meta.url);
const db=new DatabaseSync(new URL('./demo.sqlite',import.meta.url));
if(!db.prepare("select name from sqlite_master where type='table' and name='bstar_cny_2027'").get())db.exec(readFileSync(new URL('./schema.sql',import.meta.url),'utf8'));
const get=db.prepare(lookup),put=db.prepare(insert);
const types={htm:'text/html; charset=utf-8',png:'image/png',jpg:'image/jpeg',webp:'image/webp',woff:'font/woff',mp3:'audio/mpeg',txt:'text/plain'};
const server=createServer(async(req,res)=>{
 const send=(data,status=200,type='application/json')=>{
 res.writeHead(status,{'Content-Type':type,'Cache-Control':'no-store'});res.end(Buffer.isBuffer(data)?data:JSON.stringify(data))};
 try{
 const path=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
 if(req.method==='POST'&&path==='/api/fortune'){
  if(!req.headers['content-type']?.startsWith('application/json'))return send({},415);
  let raw='';for await(const chunk of req){raw+=chunk;if(raw.length>1024)return send({},413)}
  const payload=JSON.parse(raw),account=canonical(payload.name);
  if(!account)return send({invalid:true},403);
  if(payload.action==='verify')return send({account,record:isTester(account)?null:get.get(account)||null});
  if(payload.action!=='draw')return send({},400);
  const {prize,code}=award();
  const existing=!put.run(account,code,prize).changes;
  const record=get.get(account);
  if(isTester(account))return send({account,record:{prize,code:record.code},existing:false});
  return send({account,record,existing});
 }
 const file=path==='/'?'index.htm':path.slice(1);
 if(req.method!=='GET'||!(file==='index.htm'||/^bstarcny\/(bstarfortune\/)?[a-zA-Z0-9 _-]+\.[a-z]+$/.test(file)))return send({},404);
 return send(readFileSync(new URL(file,root)),200,types[file.split('.').pop()]||'application/octet-stream');
 }catch{return send({},400)}
});
server.listen(8080,'127.0.0.1',()=>console.log('Open http://127.0.0.1:8080/'));
