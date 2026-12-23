(() => {
 const canonical='https://asideloko.github.io/Red-de-computadoras/';
 const entries=[['link','rel','canonical',canonical],['meta','property','og:type','website'],['meta','property','og:title','Red de computadoras | Mapa interactivo de redes'],['meta','property','og:description','Explora 15 temas de redes de computadoras: fundamentos, direccionamiento IP, protocolos, seguridad y arquitectura.'],['meta','property','og:url',canonical],['meta','property','og:site_name','Red de computadoras'],['meta','name','twitter:card','summary'],['meta','name','twitter:title','Red de computadoras | Mapa interactivo de redes'],['meta','name','twitter:description','Explora un mapa interactivo de redes de computadoras organizado en 15 temas.']];
 for(const [tag,attr,key,value] of entries){const el=document.createElement(tag);el.setAttribute(attr,key);if(tag==='link')el.setAttribute('href',value);else el.setAttribute('content',value);document.head.appendChild(el);}
})();
