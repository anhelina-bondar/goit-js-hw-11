import{a as m,S as g,i as l}from"./assets/vendor-B9EWEexw.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))o(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&o(a)}).observe(document,{childList:!0,subtree:!0});function t(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function o(e){if(e.ep)return;e.ep=!0;const s=t(e);fetch(e.href,s)}})();const h="53613119-f2730f8cf542fb1098fca49a3",d="https://pixabay.com/api/";function y(i,{page:r=1,per_page:t=40}={}){const o={key:h,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0,page:r,per_page:t};return m.get(d,{params:o}).then(e=>e.data).catch(e=>{throw e})}const n=document.getElementById("gallery"),c=document.querySelector(".loader"),L=new g(".gallery a",{captionsData:"alt",captionDelay:250});function v(i=[]){const r=i.map(({webformatURL:t,largeImageURL:o,tags:e,likes:s,views:a,comments:u,downloads:f})=>`
        <li class="photo-card">
          <a class="gallery__link" href="${o}">
            <img src="${t}" alt="${e}" loading="lazy" />
          </a>


        <ul class="stats-list">
      <li><p class="stats-title">Likes</p><p class="stats-value">${s}</p></li>
      <li><p class="stats-title">Views</p><p class="stats-value">${a}</p></li>
      <li><p class="stats-title">Comments</p><p class="stats-value">${u}</p></li>
      <li><p class="stats-title">Downloads</p><p class="stats-value">${f}</p></li>
    </ul>
      `).join("");n.insertAdjacentHTML("beforeend",r),L.refresh()}function b(){n.innerHTML=""}function $(){c.classList.add("is-visible")}function S(){c.classList.remove("is-visible")}const p=document.querySelector(".form"),q=p.querySelector('input[name="search-text"]');p.addEventListener("submit",i=>{i.preventDefault();const r=q.value.trim();if(!r){l.warning({title:"Увага",message:"Будь ласка, введіть пошуковий запит.",position:"topRight"});return}b(),$(),y(r,{page:1,per_page:40}).then(t=>{if(!t||!Array.isArray(t.hits)){l.error({title:"Помилка",message:"Невірна відповідь від сервера.",position:"topRight"});return}if(t.hits.length===0){l.info({title:"Нічого не знайдено",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"});return}v(t.hits),l.success({title:"Готово",message:`Знайдено ${t.totalHits} результат(ів). Показано ${t.hits.length}.`,position:"topRight",timeout:2e3})}).catch(t=>{l.error({title:"Помилка",message:"Не вдалося завантажити зображення. Спробуйте пізніше.",position:"topRight"})}).finally(()=>{S()})});
//# sourceMappingURL=index.js.map
