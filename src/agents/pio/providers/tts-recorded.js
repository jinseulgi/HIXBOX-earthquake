// Original recordings only: no API, speech synthesis, pitch or speed processing.
export function ttsRecorded({lookup,base,audioFactory=()=>new Audio()}={}){
 let current=null,volume=1,paused=false;
 function stop(){current?.finish(new Error('recording-stopped'));}
 const api={name:'clova-recordings',isAvailable:()=>true,
  get settings(){return {volume,recorded:true};},listVoices:()=>[],
  get diagnostics(){return {engine:'recorded-mp3',playing:!!current,paused};},
  configure(value={}){if(Number.isFinite(value.volume))volume=Math.max(0,Math.min(1,value.volume));if(current)current.audio.volume=volume;},
  pause(){paused=true;current?.audio.pause();},
  resume(){paused=false;current?.resume();},stop,
  speak(text,{onStart,signal}={}){
   stop();const clip=lookup(text);if(!clip)return Promise.reject(new Error('missing-recording'));
   return new Promise((resolve,reject)=>{
    const audio=audioFactory();let done=false,elapsed=0,last=Date.now(),started=false;
    const abort=()=>finish(new Error('aborted'));
    const finish=error=>{if(done)return;done=true;clearInterval(timer);signal?.removeEventListener('abort',abort);audio.onended=audio.onerror=audio.onplaying=null;audio.pause();audio.removeAttribute?.('src');audio.load?.();if(current?.audio===audio)current=null;error?reject(error):resolve();};
    const resume=()=>{if(done||paused)return;try{const p=audio.play();p?.catch(finish);}catch(e){finish(e);}};
    const timer=setInterval(()=>{const now=Date.now();if(!paused)elapsed+=now-last;last=now;const limit=Number.isFinite(audio.duration)?Math.max(15000,audio.duration*1000+5000):20000;if(elapsed>limit)finish(new Error('recording-timeout'));},250);
    current={audio,finish,resume};audio.volume=volume;audio.preload='auto';audio.onended=()=>finish();audio.onerror=()=>finish(new Error('recording-load-error'));audio.onplaying=()=>{if(!started){started=true;onStart?.();}};
    signal?.addEventListener('abort',abort,{once:true});if(signal?.aborted){abort();return;}audio.src=new URL(clip.file,base).href;resume();
   });
  }
 };return api;
}
