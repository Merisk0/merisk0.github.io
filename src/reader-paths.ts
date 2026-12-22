import {getCollection} from 'astro:content';
import {getPosts,postSlug} from './utils';
export async function readerPaths(language?:boolean){
  const posts=await getPosts();
  const translations=await getCollection('postsEn');
  const match=(entry:typeof posts[number])=>entry.data.protected?undefined:translations.find(t=>t.id===entry.id||t.id===postSlug(entry));
  return (language===undefined?[false,true]:[language]).flatMap(en=>{
    const entries=posts;
    return entries.map((entry,i)=>({
      params:{slug:(language===undefined&&en?'en-':'')+postSlug(entry)},
      props:{entry,en,translation:match(entry),older:entries[i+1],newer:entries[i-1]}
    }));
  });
}
