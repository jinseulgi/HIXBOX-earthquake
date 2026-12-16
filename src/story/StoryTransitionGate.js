// Only normal transitions wait for active speech; emergency events never use this gate.
export class StoryTransitionGate{
 constructor(session,busy,hold=()=>false){this.hold=hold;this.session=session;this.busy=busy;this.pending=new Map();this.previous=session.transitionScheduler;session.transitionScheduler=(key,run)=>{if(!this.busy()&&!this.hold()){run();return;}if(!this.pending.has(key))this.pending.set(key,{run,runId:session.state.runId,stage:session.state.stage,age:0});};}
 update(dt,active){if(!active)return;for(const [key,item]of this.pending){if(item.runId!==this.session.state.runId||item.stage!==this.session.state.stage||this.session.state.shaking){this.pending.delete(key);continue;}if(this.hold())continue;item.age+=dt;if(!this.busy()||item.age>=20){this.pending.delete(key);item.run();}}}
 reset(){this.pending.clear();}
 destroy(){this.reset();this.session.transitionScheduler=this.previous;}
}
