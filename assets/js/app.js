(function(){
  "use strict";
  var $=function(s,c){return (c||document).querySelector(s)},
      $$=function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};

  var bg=$('.bg'), nav=$('.nav');
  if(bg&&nav){bg.addEventListener('click',function(){nav.classList.toggle('mopen')});}
  $$('.nav a').forEach(function(a){a.addEventListener('click',function(){nav&&nav.classList.remove('mopen')});});

  var io=null;
  if('IntersectionObserver' in window){
    io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target);}});},{threshold:.1,rootMargin:'0px 0px -30px 0px'});
  }
  function rev(){$$('.rv').forEach(function(el){if(io){io.observe(el)}else{el.classList.add('in')}});}

  function acc(){
    $$('.faq__q').forEach(function(b){
      b.addEventListener('click',function(){
        var item=b.closest('.faq__i'),panel=$('.faq__a',item),open=item.classList.contains('on');
        $$('.faq__i').forEach(function(o){o.classList.remove('on');var pp=$('.faq__a',o);if(pp)pp.style.maxHeight='0px';});
        if(!open){item.classList.add('on');panel.style.maxHeight=(panel.scrollHeight+40)+'px';}
      });
    });
  }

  var CUT={
    lenta:{t:"Монолитный ленточный",
      d:"Классика для дома с несущими стенами: бетон заливается в опалубку по периметру и под внутренние стены. Работает как замкнутый контур, распределяет вес дома по всей длине.",
      l:["Опалубка по периметру и под несущие стены","Арматурный каркас из рабочей и конструктивной арматуры","Песчано-гравийная подушка под ленту","Заливка бетона и уход за ним до набора прочности","Распалубка и обратная засыпка"]},
    plita:{t:"Монолитная плита",
      d:"Плита под всей площадью дома: нагрузка распределяется по всей поверхности, поэтому подходит для слабых и пучинистых грунтов. Часто делается с утеплением по контуру.",
      l:["Подушка и выравнивание основания","Гидроизоляция и утепление по контуру","Два уровня арматурной сетки на фиксаторах","Заливка плиты одной картой, без холодных швов","Верхняя поверхность готова под стяжку или финиш"]},
    svai:{t:"Свайно-ростверкный",
      d:"Сваи передают нагрузку на плотные слои грунта, ростверк связывает их в одну конструкцию. Решение для перепадов рельефа и грунтов, где лента не подходит.",
      l:["Погружение или бетонирование свай по проекту","Армирование и опалубка ростверка","Связка голов свай с ростверком","Заливка ростверка монолитно","Гидроизоляция и утепление по необходимости"]}
  };

  function cut(){
    var box=$('#cut'); if(!box) return;
    var t=$('#cutT'), d=$('#cutD'), list=$('#cutList');
    function show(k){
      var it=CUT[k]; if(!it) return;
      t.textContent=it.t; d.textContent=it.d;
      list.innerHTML=it.l.map(function(x){return '<li>'+x+'</li>';}).join('');
      $$('.cut__draw',box).forEach(function(el){el.hidden=el.getAttribute('data-k')!==k;});
      $$('#cutTabs button',box).forEach(function(b){b.classList.toggle('on',b.getAttribute('data-k')===k);});
    }
    $$('#cutTabs button',box).forEach(function(b){
      b.addEventListener('click',function(){show(b.getAttribute('data-k'));});
    });
    show('lenta');
  }

  function init(){ rev(); acc(); cut(); }
  if(document.readyState==='loading'){document.addEventListener('DOMContentLoaded',init);}else{init();}
})();
