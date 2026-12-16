import {ttsRecorded} from './tts-recorded.js';
import {ttsBrowser} from './tts-browser.js';
export function ttsHybrid({recordingFor,base,browserOptions={},recordedProvider,browserProvider}={}){
 const recorded=recordedProvider??ttsRecorded({lookup:recordingFor,base});
 const browser=browserProvider??ttsBrowser(browserOptions);let active=null;
 return {name:'recorded-story-and-browser-ai',isAvailable:()=>true,
 speak(text,options){active?.stop();active=recordingFor(text)?recorded:browser;return active.speak(text,options);},
 stop(){active?.stop();active=null;},pause(){recorded.pause();browser.pause();},resume(){recorded.resume();browser.resume();},
 configure(value){recorded.configure(value);browser.configure(value);},get settings(){return browser.settings;},listVoices:()=>browser.listVoices(),
 get diagnostics(){return {recorded:recorded.diagnostics,aiVoice:browser.diagnostics};}};
}
