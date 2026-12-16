// Ambient listening is never a pause. Only a real user utterance owns this hold.
export class ConversationHold{
 constructor(){this.clear();}
 begin(){if(!this.active){this.active=true;this.age=0;}this.quiet=0;}
 clear(){this.active=false;this.age=0;this.quiet=0;}
 update(dt,phase,{emergency=false}={}){
  if(emergency){this.clear();return false;}if(!this.active)return false;
  this.age+=Math.max(0,dt);this.quiet=['thinking','speaking'].includes(phase)?0:this.quiet+Math.max(0,dt);
  if(this.age>=45){this.clear();return true;}
  if(this.quiet>=2)this.clear();return false;
 }
}
