/* Shared pointer interaction for cards, table rows and draft ordering. */
(function(root){
  'use strict';
  class DragSort {
    constructor(options){this.options=options;this.pending=null;this.drag=null;this.suppressUntil=0;
      document.addEventListener('pointerdown',e=>this.start(e));
      document.addEventListener('pointermove',e=>this.move(e),{passive:false});
      document.addEventListener('pointerup',e=>this.finish(e));
      document.addEventListener('pointercancel',()=>this.cancel());
      document.addEventListener('keydown',e=>{if(e.key==='Escape'&&(this.drag||this.pending)){e.preventDefault();e.stopImmediatePropagation();this.cancel();}const handle=e.target.closest('[data-drag-handle]');if(handle&&e.altKey&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();this.options.onKeyboard?.(handle.dataset.dragHandle,e.key==='ArrowUp'?-1:1,handle.closest('[data-sort-group]')?.dataset.sortGroup);}},true);
      document.addEventListener('click',e=>{if(performance.now()<this.suppressUntil){e.preventDefault();e.stopImmediatePropagation();}},true);
    }
    start(e){const handle=e.target.closest('[data-drag-handle]');if(!handle||e.button!==0||handle.disabled||!this.options.enabled?.(handle))return;const item=handle.closest('[data-sort-item]');if(!item)return;this.pending={handle,item,id:item.dataset.sortItem,group:item.dataset.sortGroup,x:e.clientX,y:e.clientY,pointer:e.pointerId,time:performance.now()};try{handle.setPointerCapture(e.pointerId);}catch(_){} }
    move(e){if(!this.pending&&!this.drag)return;const current=this.drag||this.pending;if(e.pointerId!==current.pointer)return;
      if(!this.drag&&Math.hypot(e.clientX-current.x,e.clientY-current.y)>7){this.drag=this.pending;this.pending=null;this.drag.item.classList.add('sort-source');document.body.classList.add('is-dragging');const ghost=document.createElement('div');ghost.className='drag-ghost';ghost.setAttribute('aria-hidden','true');ghost.textContent=this.options.label(this.drag.id);(this.drag.item.closest('dialog')||document.body).append(ghost);this.drag.ghost=ghost;this.options.announce('Arrastando '+ghost.textContent+'. Escape cancela.');this.tick();}
      if(this.drag){e.preventDefault();this.drag.x=e.clientX;this.drag.y=e.clientY;this.position();}
    }
    position(){const d=this.drag;if(!d)return;d.ghost.style.left=Math.min(d.x+16,window.innerWidth-d.ghost.offsetWidth-10)+'px';d.ghost.style.top=Math.max(8,Math.min(d.y+14,window.innerHeight-d.ghost.offsetHeight-10))+'px';
      const element=document.elementsFromPoint(d.x,d.y).find(x=>x.closest('[data-sort-item],[data-drop-parent]')&&!x.closest('.drag-ghost'));
      const intent=element?this.options.resolve(d,element,d.x,d.y):null;
      this.clearMarks();d.intent=intent;if(intent){intent.element.classList.add(intent.kind==='inside'?'drop-inside':intent.position==='after'?'drop-after':'drop-before');d.ghost.dataset.intent=intent.kind;d.ghost.textContent=this.options.label(d.id)+' · '+intent.message;}
      else d.ghost.textContent=this.options.label(d.id)+' · escolha uma posição';
    }
    tick(){if(!this.drag)return;const d=this.drag;const under=document.elementFromPoint(d.x,d.y);const scroller=under?.closest('.sidebar,.modal-body');if(scroller&&scroller.scrollHeight>scroller.clientHeight){const r=scroller.getBoundingClientRect();if(d.y<r.top+55)scroller.scrollTop-=9;else if(d.y>r.bottom-55)scroller.scrollTop+=9;}else{if(d.y<65)window.scrollBy(0,-10);else if(d.y>innerHeight-65)window.scrollBy(0,10);}this.position();this.frame=requestAnimationFrame(()=>this.tick());}
    clearMarks(){document.querySelectorAll('.drop-before,.drop-after,.drop-inside').forEach(x=>x.classList.remove('drop-before','drop-after','drop-inside'));}
    finish(e){if(!this.drag){this.pending=null;return;}if(e.pointerId!==this.drag.pointer)return;const d=this.drag,intent=d.intent;this.cleanup();this.suppressUntil=performance.now()+250;if(intent)this.options.onDrop(d,intent);else this.options.announce('Arraste cancelado. A organização foi mantida.');}
    cleanup(){if(this.frame)cancelAnimationFrame(this.frame);this.drag?.ghost.remove();this.drag?.item.classList.remove('sort-source');this.clearMarks();document.body.classList.remove('is-dragging');this.pending=null;this.drag=null;}
    cancel(){this.cleanup();this.suppressUntil=performance.now()+180;this.options.announce('Reorganização cancelada.');}
  }
  root.KaizenDragSort=DragSort;
})(window);
