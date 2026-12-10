// Zero-dependency static server for the demos. Usage: node tests/serve.js [port]
// Binds 0.0.0.0 so a phone on the same Wi-Fi can open http://<computer-LAN-IP>:<port>/
const http=require('http'),fs=require('fs'),path=require('path'),os=require('os');
const ROOT=path.join(__dirname,'..','demos');
const TYPES={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.json':'application/json','.webmanifest':'application/manifest+json'};
function start(port,quiet){return new Promise(res=>{const srv=http.createServer((req,rsp)=>{let u=decodeURIComponent(new URL(req.url,'http://x').pathname);if(u.endsWith('/'))u+='index.html';
  const f=path.normalize(path.join(ROOT,u));if(!f.startsWith(ROOT)){rsp.writeHead(403);return rsp.end()}
  fs.readFile(f,(e,b)=>{if(e){rsp.writeHead(404);return rsp.end('not found')}rsp.writeHead(200,{'Content-Type':TYPES[path.extname(f)]||'application/octet-stream','Cache-Control':'no-store'});rsp.end(b)})});
  srv.listen(port,'0.0.0.0',()=>{const p=srv.address().port;if(!quiet){console.log(`Serving ${ROOT}`);console.log(`  This computer:  http://localhost:${p}/`);
    for(const [n,a] of Object.entries(os.networkInterfaces()))for(const i of a||[])if(i.family==='IPv4'&&!i.internal)console.log(`  Phone (same Wi-Fi): http://${i.address}:${p}/   (${n})`);console.log('Ctrl+C to stop.')}res(srv)})})}
module.exports={start};
if(require.main===module)start(+process.argv[2]||8000);
