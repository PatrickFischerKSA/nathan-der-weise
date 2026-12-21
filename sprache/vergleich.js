import {env,pipeline} from './transformers.min.js'
env.allowRemoteModels=false
env.localModelPath=new URL('./',import.meta.url).href
env.backends.onnx.wasm.wasmPaths=env.localModelPath
env.backends.onnx.wasm.numThreads=1
env.useBrowserCache=false
const network=self.fetch.bind(self)
async function localFile(url){
 let cache
 try{
  cache=await caches.open('nathan-minilm-1')
  const hit=await cache.match(url)
  if(hit)return hit
 }catch{}
 const res=await network(url)
 if(!res.ok)throw Error('Modelldatei fehlt')
 if(cache)try{await cache.put(url,res.clone())}catch{}
 return res
}
self.fetch=async (url,opts)=>{
 const path=String(url)
 if(!path.startsWith(env.localModelPath+'mini/'))return network(url,opts)
 if(!path.endsWith('model_quantized.onnx'))return localFile(path)
 const chunks=[]
 for(const part of ['aa','ab','ac']){
  const res=await localFile(new URL('teil-'+part,path).href)
  chunks.push(await res.blob())
  postMessage({progress:chunks.length})
 }
 const blob=new Blob(chunks)
 return new Response(blob,{headers:{'Content-Length':String(blob.size)}})
}
let ready
async function encode(texts){
 const model=await (ready??=pipeline('feature-extraction','mini'))
 const result=await model(texts,{pooling:'mean',normalize:true})
 return result.tolist()
}
let queue=Promise.resolve()
self.onmessage=({data})=>{
 queue=queue.then(async()=>{
  const {id,texts}=data
  const vectors=[]
  for(let i=0;i<texts.length;i+=4)vectors.push(...await encode(texts.slice(i,i+4)))
  postMessage({id,vectors})
 }).catch(e=>{console.error(e);postMessage({error:true})})
}
