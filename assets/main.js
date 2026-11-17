(function(){
  var cx=160, cy=170, NS="http://www.w3.org/2000/svg";
  var ticks=document.getElementById("ticks"), labels=document.getElementById("labels");
  for(var f=0; f<=180; f+=15){
    var t=(180-f)*Math.PI/180, major=f%45===0;
    var r1=134, r2=major?146:141;
    var l=document.createElementNS(NS,"line");
    l.setAttribute("x1",cx+r1*Math.cos(t)); l.setAttribute("y1",cy-r1*Math.sin(t));
    l.setAttribute("x2",cx+r2*Math.cos(t)); l.setAttribute("y2",cy-r2*Math.sin(t));
    l.setAttribute("class","g-tick"+(major?" major":""));
    ticks.appendChild(l);
    if(major && f<=135){
      var tx=document.createElementNS(NS,"text");
      tx.setAttribute("x",cx+160*Math.cos(t)); tx.setAttribute("y",cy-160*Math.sin(t)+5);
      tx.setAttribute("text-anchor","middle"); tx.setAttribute("class","g-lbl");
      tx.textContent=f+"°"; labels.appendChild(tx);
    }
  }
  document.getElementById("yr").textContent=new Date().getFullYear();
  var btn=document.getElementById("copyBtn");
  btn.addEventListener("click",function(){
    var done=function(){btn.textContent="تم النسخ";setTimeout(function(){btn.textContent="نسخ الرقم"},1800)};
    var sel=function(){var r=document.createRange();r.selectNodeContents(document.getElementById("phone"));var s=getSelection();s.removeAllRanges();s.addRange(r);btn.textContent="حدّد ونسخ";};
    try{navigator.clipboard.writeText("0542929193").then(done,sel)}catch(e){sel()}
  });
})();
