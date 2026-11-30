/* Arcade rate-on-close + sound bridge */
(function(){
  var _close = window.closeTheater;
  if (typeof _close !== 'function') return;
  window.closeTheater = function(){
    var titleEl=document.getElementById('theaterTitle');
    var lastTitle=titleEl?titleEl.textContent:'protocol';
    _close.apply(this, arguments);
    setTimeout(function(){
      try{
        var stars=prompt('Cómo estuvo el juego? 1–5 estrellas (cancelar omite):','5');
        if(stars==null) return;
        stars=Math.max(1,Math.min(5,parseInt(stars,10)||5));
        var note=prompt('Comentario opcional:','')||'';
        var all=JSON.parse(localStorage.getItem('promii_game_ratings')||'[]');
        all.push({title:lastTitle,stars:stars,note:String(note).slice(0,300),ts:Date.now()});
        localStorage.setItem('promii_game_ratings',JSON.stringify(all.slice(-80)));
        if(typeof PromiiToast==='function') PromiiToast('RATING '+stars+'/5');
      }catch(e){}
    },80);
  };
  window.PromiiArcadeSound = (function(){ try{return localStorage.getItem('promii_arcade_sound')!=='0';}catch(e){return true;} })();
})();
