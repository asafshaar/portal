/* Counting visits and use with PostHog, as the time cube does. Visitors are anonymous: no names, no typed text,
   no click capture, no screen recording, no cookies. Web addresses are sent without what follows ? or #.
   Nothing is loaded outside https, and ?off=stats turns counting off for that visit.
   The page says who it is with data-app on its script tag; every event carries it as app.
   vendor/posthog.js is posthog-js 1.467.13 (dist/array.js). */
{
const KEY='phc_np7aWEcrwmi87JumSyYrQ33evB3hJTBwoNuuB5RoW6jR',HOST='https://us.i.posthog.com';
const me=document.currentScript,app=me.dataset.app;
const counting=location.protocol==='https:'&&!(new URLSearchParams(location.search).get('off')||'').split(',').includes('stats');
const ID=/\/(\d+|[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12})(?=\/|$)/gi;
const clean=o=>{for(const k in o){const v=o[k];if(v&&typeof v==='object')clean(v);else if(typeof v==='string'&&/url|referrer|pathname|href/i.test(k))o[k]=v.split(/[?#]/)[0].replace(ID,'/:id')}};
let ph=null;const waiting=[];
window.shCount=(name,props)=>{if(!counting)return;if(ph)ph.capture(name,props);else waiting.push([name,props])};
/* A link or button marked data-count="event" is counted when pressed; data-project says which project it opens. */
addEventListener('click',e=>{const el=e.target.closest?.('[data-count]');if(el)shCount(el.dataset.count,el.dataset.project?{project:el.dataset.project}:undefined)});
if(counting){
  const s=document.createElement('script');s.src=new URL(me.dataset.lib,me.src).href;
  s.onload=()=>{
    const lib=window.posthog;
    lib.init(KEY,{api_host:HOST,persistence:'localStorage',person_profiles:'identified_only',
      capture_pageview:true,capture_pageleave:true,
      autocapture:false,rageclick:false,capture_dead_clicks:false,capture_heatmaps:false,capture_performance:false,capture_exceptions:false,
      disable_session_recording:true,disable_surveys:true,advanced_disable_flags:true,disable_external_dependency_loading:true,
      before_send:e=>{if(e){clean(e);Object.assign(e.properties,{app,platform:'web'})}return e}});
    ph=lib;for(const [name,props] of waiting.splice(0))lib.capture(name,props);
  };
  document.head.append(s);
}
}
