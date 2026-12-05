import { get, put, BlobPreconditionFailedError } from '@vercel/blob';

const path = 'rankings-v1.json';
const access = 'private';
const headers = { 'cache-control': 'no-store' };
const order = (a,b) => b.score - a.score || b.solved - a.solved || a.at - b.at;
const reply = (value,status=200) => Response.json(value,{headers,status});

async function readRanks() {
  const blob = await get(path,{access,useCache:false});
  return blob ? {etag:blob.blob.etag,rows:await new Response(blob.stream).json()} : {rows:[]};
}

export default {
  async fetch(request) {
    const { method } = request;
    if (method !== 'GET' && method !== 'POST') return reply({error:'Method not allowed'},405);
    if (method === 'GET') {
      try { return reply({rows:(await readRanks()).rows}); }
      catch { return reply({error:'Ranking temporarily unavailable'},503); }
    }
    if (!request.headers.get('content-type')?.startsWith('application/json')) return reply({error:'Invalid content type'},415);
    if (Number(request.headers.get('content-length')) > 1024) return reply({error:'Payload too large'},413);
    let data;
    try { data = JSON.parse(await request.text()); } catch { return reply({error:'Invalid record'},400); }
    const {id,name,score,solved} = data ?? {};
    const valid = typeof id === 'string' && /^[a-z0-9.-]{10,64}$/i.test(id)
      && typeof name === 'string' && name.trim().length > 0 && name.trim().length <= 16 && !/[\x00-\x1f\x7f]/.test(name)
      && Number.isInteger(solved) && solved >= 0 && solved <= 240
      && Number.isInteger(score) && score >= solved*10 && score <= solved*100 && score%10===0;
    if (!valid) return reply({error:'Invalid record'},400);
    const record = {id,name:name.trim(),score,solved,at:Date.now()};
    for (let attempt=0;attempt<10;attempt++) {
      try {
        const {etag,rows} = await readRanks();
        if (rows.some(row=>row.id===id)) return reply({rows});
        const updated = [...rows,record].sort(order);
        const kept = updated.slice(0,500);
        if (kept.includes(record)) {
          await put(path,JSON.stringify(kept),{
            access,contentType:'application/json',allowOverwrite:Boolean(etag),...(etag?{ifMatch:etag}:{})
          });
        }
        return reply({rows: updated});
      } catch (error) {
        if (!(error instanceof BlobPreconditionFailedError) && !/already exists/i.test(error.message)) {
          console.error('Ranking write failed:',error.name);
          return reply({error:'Ranking temporarily unavailable'},503);
        }
        await new Promise(resolve=>setTimeout(resolve,20 + Math.random()*100 + attempt*30));
      }
    }
    return reply({error:'Ranking temporarily busy'},503);
  }
};
