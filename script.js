'use strict';
const projects = window.PORTFOLIO_PROJECTS;
const descriptionMeta = document.querySelector('meta[name="description"]');
const openGraphTitle = document.querySelector('meta[property="og:title"]');
const openGraphDescription = document.querySelector('meta[property="og:description"]');
const pageMetadata = {
  es: {title: document.title, description: descriptionMeta.content},
  en: {
    title: "José Alfredo Arriaga | Software Engineer",
    description: "José Alfredo Arriaga Rosillo’s portfolio. Full-stack development, cross-platform apps, and video games. Featured projects: Vizzely, Echo Insight, and SkyDome."
  }
};
const byId = id => document.getElementById(id);
const make = (tag, className, text) => {
  const element = document.createElement(tag);
  element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
};
const english = {
  skip:'Skip to content',navHome:'Home',navProjects:'Projects',navContact:'Contact',
  brandRole:'Software Engineering',
  heroEyebrow:'José Alfredo Arriaga Rosillo · Software Engineer',
  heroTitle:'Full-stack development, UI/UX design, and <span>interactive experiences</span>',
  heroDescription:'I’ve been building and publishing software projects since 2018. My work spans cross-platform apps, games, and XR experiences, from design to implementation.',
  explore:'Explore projects',currentCV:'Download resume',availability:'Available · Remote and On-site · Full-time',
  arxbiteRole:'Software and Product Development | ARXBITE',
  selected:'A selection of my work',featured:'Featured projects',allProjects:'All projects',
  background:'Background and education',aboutTitle:'From design to implementation.',
  aboutDescription:'I build full-stack and cross-platform apps with Flutter, SwiftUI, Node.js, and MongoDB. I also develop games and virtual reality experiences, from interface design to release.',
  aboutUnreal:'I am an Unreal Authorized Instructor and have taught workshops on interactive experiences and responsible integration of AI tools into projects.',
  micaiMeta:'Instructor at MICAI 2024 · INAOE, Cholula, Puebla · October 2024',
  micaiDescription:"I taught a hands-on tutorial on integrating ChatGPT into applications with prompts and using JSON responses to automate data-processing tasks.",
  bachelor:'Software and Computer Systems Engineering',bachelorMeta:'Universidad La Salle Bajío · Degree completed',
  masterDate:'11/2026 – Present',master:'Master’s in Video Game Design and Development',online:'Online',
  credentials:'Certifications',contactTitle:'Contact me',
  contactIntro:'I’m open to hearing proposals. I also give talks and lead workshops.',
  write:'Get in touch',projectsEyebrow:'Development, design and exploration',
  projectsIntro:'Released products, interactive experiences and design projects. Explore my contributions and see the work.',
  contactEyebrow:'Contact',contactLead:'I’m open to hearing proposals. I also give talks and lead workshops.',
  email:'Email',resume:'Resume',languages:'Native Spanish · English B2+ / C1',
  technologyLabel:'Core technologies',
  navigation:'Main navigation',profile:'Profile',filterLabel:'Filter projects'
};
const labels = {
  all:['Todos','All'],software:['Software','Software'],videojuegos:['Unreal y XR','Unreal & XR'],
  ui:['UI/UX','UI/UX'],m3d:['Modelado 3D','3D modeling'],a3d:['Animación 3D','3D animation'],
  ilustracion:['Ilustración','Illustration'],released:['Lanzado','Released'],
  historical:['Publicado · Retirado','Published · Withdrawn'],prototype:['Prototipo','Prototype'],
  design:['Diseño visual','Visual design']
};
const translations = [...document.querySelectorAll('[data-i18n], [data-i18n-html], [data-i18n-aria]')].map(node => {
  if (node.dataset.i18nHtml) return [node,'innerHTML',node.dataset.i18nHtml,node.innerHTML];
  if (node.dataset.i18nAria) return [node,'aria-label',node.dataset.i18nAria,node.getAttribute('aria-label')];
  return [node,'textContent',node.dataset.i18n,node.textContent];
});
let lang = new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'es';
let category = 'all';
let query = '';
const pick = (es,en) => lang === 'es' ? es : en;
const label = key => labels[key] ? pick(...labels[key]) : '';
const featured = [26, 3, 2, 25];
const order = [...featured, 23, 19, 20, 1, 4];
const priority = id => order.includes(id) ? order.indexOf(id) : order.length + id;
const normalize = text => text.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase();
const thumbnail = project => project.id === 26 ? 'images/vizzely-top.jpg' : 'images/' + project.imageSrc;
const status = project => project.status || project.kind;
function link(text,href,className,external=false) {
  const a = make('a',className,text);
  a.href = href;
  if (external) { a.target = '_blank'; a.rel = 'noopener'; }
  return a;
}
function tags(project) {
  const list = make('ul','tag-list');
  for (const tag of project.tags) list.append(make('li','',tag));
  return list;
}
function picture(project, alt = '', eager = false) {
  const img = make('img','');
  img.src = thumbnail(project);
  img.alt = alt;
  img.loading = eager ? 'eager' : 'lazy';
  return img;
}
function card(project, eager = false) {
  const a = link('', '#proyecto/' + project.slug, 'project-card');
  const media = make('div','project-cover' + (project.id === 26 ? ' cover--vizzely' : ''));
  media.append(picture(project, '', eager));
  const state = status(project);
  if (state) {
    const badges = make('div','cover-label');
    badges.append(make('span','cover-pill ' + state,label(state)));
    media.append(badges);
  }
  const body = make('div','project-card-content');
  body.append(make('p','project-category',label(project.categories[0])),make('h3','',project.title));
  if (project.subtitle) body.append(make('p','card-description',project.subtitle));
  body.append(make('p','card-description',project.description),tags(project),
    make('span','card-bottom',pick('Ver proyecto ↗','View project ↗')));
  a.append(media,body);
  return a;
}
function renderGrid() {
  const items = [...projects[lang]].sort((a,b) => priority(a.id) - priority(b.id)).filter(project => {
    const searchable = normalize([project.title,project.description,...project.tags].join(' '));
    return (category === 'all' || project.categories.includes(category)) && searchable.includes(normalize(query));
  });
  byId('project-count').textContent = items.length + (items.length === 1 ? pick(' proyecto',' project') : pick(' proyectos',' projects'));
  byId('project-grid').replaceChildren(...(items.length ? items.map(card) :
    [make('p','empty-state',pick('No hay proyectos que coincidan con tu búsqueda.','No projects match your search.'))]));
}
function renderFilters() {
  const filters = byId('filters');
  filters.replaceChildren();
  for (const key of Object.keys(labels).slice(0,7)) {
    const button = make('button','',label(key));
    button.type = 'button';
    button.dataset.filter = key;
    button.setAttribute('aria-pressed',String(key === category));
    button.addEventListener('click',() => {
      category = key;
      for (const item of filters.children) item.setAttribute('aria-pressed',String(item === button));
      renderGrid();
    });
    filters.append(button);
  }
}
function detail(project) {
  const page = byId('detalle');
  page.replaceChildren(link(pick('← Volver a proyectos','← Back to projects'),'#proyectos','back-link'));
  if (!project) {
    page.append(make('h1','',pick('Proyecto no encontrado','Project not found')));
    return;
  }
  document.title = project.title + ' | Alfredo Arriaga';
  const header = make('div','detail-header');
  const heading = make('div','');
  heading.append(make('p','eyebrow',label(project.categories[0])),make('h1','',project.title));
  if (project.subtitle) heading.append(make('p','',project.subtitle));
  heading.append(tags(project));
  header.append(heading);
  if (status(project)) header.append(make('div','detail-status'));
  if (status(project)) header.lastElementChild.append(make('span','cover-pill ' + status(project),label(status(project))));
  const layout = make('div','detail-layout');
  const main = make('div','detail-main');
  const media = make('div','detail-media');
  const actions = [project.button1,project.button2].filter(button => button?.isVisible && button.link);
  const videoLink = actions.find(button => /\.mp4$/i.test(button.link));
  let video;
  if (videoLink) {
    video = make('video','');
    const source = make('source','');
    source.src = videoLink.link;
    source.type = 'video/mp4';
    video.append(source);
    video.poster = project.id === 25 ? 'images/granja-ui.jpg' : thumbnail(project);
    video.controls = true;
    video.playsInline = true;
    video.preload = 'none';
    video.setAttribute('aria-label',pick('Video de ', 'Video of ') + project.title);
    video.tabIndex = 0;
    media.append(video);
  } else {
    media.append(picture(project,project.title,true));
  }
  const story = make('div','detail-story');
  for (const [title,body] of [
    [pick('Acerca del proyecto','About the project'),project.detailedDescription],
    [pick('Implementación','Implementation'),project.technical]
  ]) if (body) story.append(make('h2','',title),make('p','',body));
  if (project.warning?.isVisible) story.append(make('p','project-warning',project.warning['text_' + lang]));
  main.append(media,story);
  const facts = make('aside','detail-facts');
  facts.append(make('h2','',pick('Ficha del proyecto','Project details')));
  const list = make('dl','');
  for (const [title,body] of [
    [pick('Mi participación','My contribution'),project.role],
    [pick('Fecha','Date'),project.date],
    [pick('Resultado','Outcome'),project.outcome]
  ]) if (body) list.append(make('dt','',title),make('dd','',body));
  facts.append(list);
  if (video) {
    const play = make('button','button primary',pick('Reproducir video','Play video'));
    play.type = 'button';
    const playbackMessage = make('p','',pick('No se pudo reproducir el video. Usa los controles del reproductor para volver a intentarlo.','Could not play the video. Use the player controls to try again.'));
    playbackMessage.hidden = true;
    playbackMessage.setAttribute('role','status');
    play.addEventListener('click', async () => {
      playbackMessage.hidden = true;
      video.focus({preventScroll:true});
      video.scrollIntoView({block:'nearest'});
      try {
        await video.play();
      } catch {
        playbackMessage.hidden = false;
      }
    });
    facts.append(play,playbackMessage);
  }
  for (const button of actions) {
    if (button === videoLink) continue;
    facts.append(link(button['text_' + lang] + ' ↗',button.link,'button primary',true));
  }
  layout.append(main,facts);
  page.append(header,layout);
}
function route(focus = false) {
  let hash = location.hash.slice(1);
  try { hash = decodeURIComponent(hash); } catch { hash = ''; }
  if (hash === 'main') return;
  const isDetail = hash.startsWith('proyecto/');
  const target = isDetail ? 'detalle' : ['proyectos','contacto'].includes(hash) ? hash : 'inicio';
  document.querySelectorAll('.page').forEach(page => { page.hidden = page.id !== target; });
  document.querySelectorAll('nav [data-route]').forEach(a => {
    if (a.dataset.route === (isDetail ? 'proyectos' : target)) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  document.title = pageMetadata[lang].title;
  if (isDetail) detail(projects[lang].find(project => project.slug === hash.slice(9)));
  document.querySelectorAll('video').forEach(video => { if (video.closest('[hidden]')) video.pause(); });
  if (focus) { window.scrollTo(0,0); byId('main').focus({preventScroll:true}); }
}
function translate() {
  document.documentElement.lang = lang;
  const metadata = pageMetadata[lang];
  descriptionMeta.content = metadata.description;
  openGraphTitle.content = metadata.title;
  openGraphDescription.content = metadata.description;
  for (const [node,property,key,spanish] of translations) {
    const value = pick(spanish,english[key] || spanish);
    if (property === 'aria-label') node.setAttribute(property,value);
    else node[property] = value;
  }
  const toggle = byId('lang-toggle');
  toggle.textContent = pick('EN ↗','ES ↗');
  toggle.setAttribute('aria-label',pick('Switch to English','Cambiar a español'));
  byId('hero-cv').href = pick('cves.pdf','cven.pdf');
  const search = byId('project-search');
  search.placeholder = pick('Buscar proyecto o tecnología','Search projects or technologies');
  search.setAttribute('aria-label',search.placeholder);
  byId('featured-grid').replaceChildren(...featured.map(id => card(projects[lang].find(project => project.id === id), true)));
  renderFilters();
  renderGrid();
  route();
}
byId('lang-toggle').addEventListener('click',() => {
  lang = pick('en','es');
  const url = new URL(location.href);
  if (lang === 'en') url.searchParams.set('lang', 'en');
  else url.searchParams.delete('lang');
  history.replaceState(history.state, '', url);
  translate();
});
byId('project-search').addEventListener('input',event => { query = event.target.value.trim(); renderGrid(); });
window.addEventListener('hashchange',() => {
  route(true);
});
translate();
