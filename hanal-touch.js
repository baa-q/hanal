/* The UI remains scrollable and keyboard accessible. Native editing controls
   keep their iOS selection, copy/paste and other text editing behaviors. */
(() => {
 'use strict';
 const editing='input:not([type=checkbox]):not([type=radio]):not([type=button]):not([type=range]), textarea, select, [contenteditable]:not([contenteditable="false"])';
 const allows=(n)=>(n?.nodeType===1?n:n?.parentElement)?.closest(editing);
 for(const type of ['contextmenu','selectstart','dragstart']){
  document.addEventListener(type,e=>{if(!allows(e.target))e.preventDefault();},true);
 }
 document.addEventListener('selectionchange',()=>{
  const selection=window.getSelection();
  if(selection&&!selection.isCollapsed&&!allows(selection.anchorNode)&&!allows(selection.focusNode)&&!allows(document.activeElement))selection.removeAllRanges();
 });
})();
