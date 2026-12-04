// ================= TK TECHNOLOGIES: EDIT YOUR CONTACTS HERE =================
// Use the full international WhatsApp number with country code, digits only.
// Example format for India: 91XXXXXXXXXX (replace with your real number).
const siteContact = {
  whatsapp: '+91 6382005427',
  instagram: 'https://www.instagram.com/YOURACCOUNT/',
  facebook: 'https://www.facebook.com/YOURPAGE/',
  linkedin: 'https://www.linkedin.com/company/YOURCOMPANY/',
  email: 'tktech@gmail.com'
};
const socialMarkup = () => [
  ['instagram','Instagram','bi-instagram'],
  ['facebook','Facebook','bi-facebook'],
  ['linkedin','LinkedIn','bi-linkedin']
].filter(([key]) => siteContact[key]).map(([key,label,icon]) =>
  `<a class="social-link" href="${siteContact[key]}" target="_blank" rel="noopener noreferrer" aria-label="${label}" title="${label}"><i class="bi ${icon}"></i></a>`
).join('');

const header = document.getElementById('site-header');
const footer = document.getElementById('site-footer');
const navItems = [['Home','index.html'],['About','about.html'],['Services','services.html'],['Our Work','work.html'],['Packages','packages.html'],['Contact Us','contact.html']];
const current = location.pathname.split('/').pop() || 'index.html';
const rootPrefix = location.pathname.includes('/services/') ? '../' : '';
const pageUrl = (url) => rootPrefix + url;
if(header){
  header.innerHTML = `<nav class="navbar navbar-expand-lg navbar-dark sticky-top"><div class="container"><a class="navbar-brand" href="${pageUrl('index.html')}"><span class="brand-mark tk-brand-mark">TK</span>TK <span class="gradient-text">Technologies</span></a><button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-label="Toggle navigation"><span class="navbar-toggler-icon"></span></button><div class="collapse navbar-collapse" id="mainNav"><ul class="navbar-nav ms-auto align-items-lg-center">${navItems.map(([n,u])=>`<li class="nav-item"><a class="nav-link ${current===u?'active':''}" href="${pageUrl(u)}">${n}</a></li>`).join('')}<li class="nav-item ms-lg-2"><a class="btn btn-outline-brand" href="${pageUrl('login.html')}">Login</a></li><li class="nav-item ms-lg-2 mt-2 mt-lg-0"><a class="btn btn-brand" href="${pageUrl('signup.html')}">Sign up</a></li></ul></div></div></nav>`;
}
if(footer){
 footer.innerHTML = `<footer class="site-footer"><div class="container"><div class="row g-4"><div class="col-lg-5"><a class="navbar-brand" href="${pageUrl('index.html')}"><span class="brand-mark tk-brand-mark">TK</span>TK <span class="gradient-text">Technologies</span></a><p class="footer-copy mt-3">Websites, mobile apps and digital solutions for growing businesses.</p></div><div class="col-lg-4"><h6>Explore</h6><div class="footer-links mt-3">${navItems.map(([n,u])=>`<a href="${pageUrl(u)}">${n}</a>`).join('')}</div></div><div class="col-lg-3"><h6>Connect with us</h6><div class="social-links mt-3">${socialMarkup()}</div><div class="footer-links mt-3"><a href="${pageUrl('login.html')}">Login</a><a href="${pageUrl('signup.html')}">Sign up</a></div></div></div><hr class="border-secondary opacity-25 my-4"><div class="d-flex flex-wrap justify-content-between gap-2 footer-copy"><span>© ${new Date().getFullYear()} TK Technologies. All rights reserved.</span><span>Made for the next big idea.</span></div></div></footer>`;
}

// Floating WhatsApp shortcut appears only after a real number is configured above.
if (siteContact.whatsapp) {
  const wa = document.createElement('a');
  wa.className = 'whatsapp-float';
  wa.href = `https://wa.me/${siteContact.whatsapp}?text=${encodeURIComponent('Hi TK Technologies, I would like to enquire about your services.')}`;
  wa.target = '_blank'; wa.rel = 'noopener noreferrer';
  wa.setAttribute('aria-label','Chat with TK Technologies on WhatsApp');
  wa.innerHTML = '<i class="bi bi-whatsapp"></i><span>Chat with us</span>';
  document.body.appendChild(wa);
}

// Replace these five URLs with your own images whenever you are ready.
const heroImages = [
 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=2000&q=90',
 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=2000&q=90',
 'https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=2000&q=90',
 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=2000&q=90',
 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=2000&q=90'
];
let heroIndex=0;
const hero=document.querySelector('.hero-section');
if(hero){hero.style.backgroundImage=`url("${heroImages[0]}")`;setInterval(()=>{heroIndex=(heroIndex+1)%heroImages.length;hero.style.backgroundImage=`url("${heroImages[heroIndex]}")`;},10000);}

const services=[
 {slug:'website-development',icon:'bi-window',title:'Website Development',desc:'Professional, responsive business websites that build trust and turn visitors into enquiries.',long:'We design and develop fast, mobile-friendly websites that clearly communicate your brand, services and value. Whether you need a company website, landing page or a multi-page business site, we plan the structure around your goals and make it easy for customers to contact you.',includes:['Responsive desktop, tablet and mobile layouts','Custom page structure and visual design','Contact and enquiry form interface','Basic on-page SEO setup','Browser and device testing'],deliverables:'A polished, responsive website ready for your business content and launch.',img:'https://images.unsplash.com/photo-1547658719-da2b51169166?auto=format&fit=crop&w=900&q=85'},
 {slug:'mobile-app-development',icon:'bi-phone',title:'Mobile App Development',desc:'Useful Android and iOS app experiences designed around your customers.',long:'We help turn your app idea into a clear mobile product. From planning the key screens and user journeys to building the app experience and connecting it to backend services, we focus on usability, performance and a consistent brand experience.',includes:['App requirement and feature planning','User-friendly screen and navigation design','Android / iOS development scope discussion','API and backend integration planning','Testing and release preparation'],deliverables:'A mobile application project scoped to your required platforms and features.',img:'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=900&q=85'},
 {slug:'frontend-development',icon:'bi-palette',title:'Frontend Development',desc:'Beautiful, accessible interfaces built to work smoothly across screen sizes.',long:'We build the part of your website or application that customers see and interact with. Our frontend work focuses on clean layouts, reusable components, responsive behaviour, accessibility and smooth interactions.',includes:['HTML, CSS, JavaScript and Bootstrap / React options','Responsive page and component development','Interactive forms, menus and UI elements','Cross-browser checks','API integration on the frontend'],deliverables:'Clean, responsive frontend code that can connect to your backend.',img:'https://images.unsplash.com/photo-1559028012-481c04fa702d?auto=format&fit=crop&w=900&q=85'},
 {slug:'backend-development',icon:'bi-server',title:'Backend Development',desc:'APIs, databases, authentication and business logic to power your product.',long:'The backend handles the data and operations behind your website or app. We can plan and develop API endpoints, database structures, user access and server-side logic to support your required features.',includes:['REST API planning and development','Database schema and CRUD operations','Authentication and role-based access planning','Input validation and error handling','API testing and documentation'],deliverables:'A backend service and API foundation based on your agreed project scope.',img:'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=85'},
 {slug:'ecommerce-development',icon:'bi-cart3',title:'E-commerce Development',desc:'Online stores with product pages, cart flows and payment integration planning.',long:'We create online shopping experiences that help customers discover products and place orders. The store scope can include product categories, product details, cart and checkout flows, order management and payment gateway integration.',includes:['Product and category pages','Shopping cart and checkout flow','Payment gateway integration scope','Order and customer management','Mobile-friendly shopping experience'],deliverables:'An online store tailored to your products, customer journey and operations.',img:'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=900&q=85'},
 {slug:'website-maintenance',icon:'bi-tools',title:'Website Maintenance',desc:'Updates, backups, fixes and ongoing support to keep your website healthy.',long:'A website needs regular care after launch. Maintenance can help keep content current, reduce avoidable issues and support a reliable experience for your visitors.',includes:['Small content and image updates','Routine website health checks','Backup coordination where supported','Bug fixes within agreed scope','Monthly maintenance summary'],deliverables:'Ongoing maintenance support based on the selected monthly plan.',img:'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=900&q=85'},
 {slug:'ui-ux-design',icon:'bi-bezier2',title:'UI / UX Design',desc:'Clear user journeys, wireframes and modern interface designs.',long:'Good design makes digital products easier to understand and use. We map user journeys, organise content and create consistent interface designs before development begins.',includes:['Project discovery and user flow mapping','Wireframes for key screens','Visual interface design','Responsive design guidance','Developer handoff assets'],deliverables:'A structured design concept and screen set for your website or application.',img:'https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=85'},
 {slug:'web-application-development',icon:'bi-window-stack',title:'Web Application Development',desc:'Custom browser-based tools, portals and dashboards for your workflow.',long:'When a standard website is not enough, a web application can support your business processes. We can build dashboards, portals, booking tools and other browser-based systems around your workflow.',includes:['Requirement and workflow analysis','Frontend dashboard and form screens','Backend and database planning','User roles and access requirements','Testing and deployment planning'],deliverables:'A custom web application scoped to the features and users you need.',img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85'},
 {slug:'seo-digital-presence',icon:'bi-graph-up-arrow',title:'SEO & Digital Presence',desc:'Technical and on-page improvements that help customers find your business.',long:'We improve the foundations of your online presence with clear page structure, metadata, performance checks and search-friendly content organisation. SEO results depend on competition, content and ongoing work, so rankings are never guaranteed.',includes:['Page titles and meta description setup','Heading and content structure review','Image alt text and optimisation guidance','Technical SEO basics','Search Console setup guidance'],deliverables:'A set of agreed on-page and technical improvements for your website.',img:'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=85'},
 {slug:'hosting-domain-setup',icon:'bi-cloud-arrow-up',title:'Domain & Hosting Setup',desc:'Get your website online with domain, hosting and deployment configuration.',long:'We help prepare your website for launch by connecting the domain, configuring hosting and checking the live site. Domain registration, hosting subscriptions and third-party services are billed separately unless included in your quote.',includes:['Domain and DNS configuration guidance','Hosting platform setup','Website deployment','HTTPS / SSL configuration where supported','Launch checks and handover'],deliverables:'A deployed website connected to your chosen domain and hosting provider.',img:'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=900&q=85'}
];
// Replace the service image URLs above with your own licensed images when ready.
const serviceCard=(s,withImage=false)=>`<div class="col-md-6 col-xl-4"><article class="service-card">${withImage?`<img class="service-image" src="${s.img}" alt="${s.title}" loading="lazy">`:`<div class="service-icon"><i class="bi ${s.icon}"></i></div>`}<h3>${s.title}</h3><p>${s.desc}</p><a class="text-link d-inline-block mt-3" href="services/${s.slug}.html">Explore service <i class="bi bi-arrow-up-right"></i></a></article></div>`;
const homeServices=document.getElementById('home-services'); if(homeServices)homeServices.innerHTML=services.slice(0,3).map(s=>serviceCard(s)).join('');
const allServices=document.getElementById('all-services'); if(allServices)allServices.innerHTML=services.map(s=>serviceCard(s,true)).join('');


// Individual service detail pages use ?service=slug, but each card links to its own HTML page.
const serviceDetailRoot=document.getElementById('service-detail');
if(serviceDetailRoot){
 const slug=serviceDetailRoot.dataset.service;
 const service=services.find(s=>s.slug===slug);
 if(service){
  document.title=`${service.title} | YourCompany`;
  serviceDetailRoot.innerHTML=`<section class="page-hero"><div class="container"><a class="text-link small" href="../services.html"><i class="bi bi-arrow-left"></i> All services</a><div class="mt-4"><span class="eyebrow">OUR SERVICES</span><h1>${service.title.split(' ').slice(0,-1).join(' ')} <span class="gradient-text">${service.title.split(' ').slice(-1).join(' ')}</span></h1><p>${service.desc}</p><a class="btn btn-brand mt-3" href="../contact.html?service=${encodeURIComponent(service.title)}">Enquire about this service <i class="bi bi-arrow-up-right"></i></a></div></div></section><section class="section-padding"><div class="container"><div class="row g-5 align-items-center"><div class="col-lg-6"><img class="rounded-4 img-fluid shadow-lg" src="${service.img}" alt="${service.title}"></div><div class="col-lg-6"><span class="eyebrow">SERVICE OVERVIEW</span><h2>Built around your <span class="gradient-text">business goals.</span></h2><p class="muted-copy">${service.long}</p><a href="../contact.html?service=${encodeURIComponent(service.title)}" class="btn btn-brand mt-2">Request a quote</a></div></div><div class="row g-4 mt-5"><div class="col-lg-7"><div class="info-card"><h3>What's included</h3><ul class="service-includes mt-3">${service.includes.map(item=>`<li><i class="bi bi-check-circle-fill"></i>${item}</li>`).join('')}</ul></div></div><div class="col-lg-5"><div class="info-card h-100"><i class="bi bi-box-seam"></i><h3>What you'll receive</h3><p>${service.deliverables}</p><hr class="border-secondary"><p class="small">Every project is scoped individually. Final pricing and delivery timelines are confirmed after discussing your requirements.</p><a class="text-link" href="../contact.html?service=${encodeURIComponent(service.title)}">Send an enquiry <i class="bi bi-arrow-right"></i></a></div></div></div></div></section>`;
 } else {
  serviceDetailRoot.innerHTML='<section class="section-padding container"><h2>Service not found</h2><a href="../services.html">Back to services</a></section>';
 }
}

const packages=[
 ['Frontend Starter','₹2,999','Single-page responsive frontend website','Responsive layout','Modern UI design','Contact section'],
 ['Business Website','₹6,999','A clean multi-section business website','Up to 5 sections','Mobile responsive','Enquiry form UI'],
 ['Complete Website','₹9,999','A complete small business website package','Up to 5 pages','Contact / enquiry form','Basic SEO setup'],
 ['Portfolio Website','₹7,999','Showcase your work and services professionally','Portfolio gallery','About and contact pages','Responsive design'],
 ['Landing Page Pro','₹4,999','Focused landing page for a product or campaign','Conversion-focused layout','CTA sections','Lead form UI'],
 ['E-commerce Starter','₹19,999','Starter online store frontend and setup','Product listing UI','Cart interface','Store setup assistance'],
 ['Mobile App UI','₹12,999','Mobile app screen design and frontend prototype','Up to 8 screens','Reusable components','Responsive layouts'],
 ['Web Application UI','₹14,999','Frontend interface for a custom web application','Dashboard screens','Forms and tables','API-ready frontend'],
 ['Backend & API','₹14,999','Backend foundation for your web or app project','API endpoints','Database setup','Authentication planning'],
 ['Website Care Plan','₹999 / month','Basic ongoing website maintenance','Content updates (limited)','Basic checks','Monthly maintenance']
];
const packageCard=(p,i)=>`<div class="col-md-6 col-xl-4"><article class="package-card ${i===2?'featured':''}">${i===2?'<span class="package-tag">POPULAR STARTER</span>':'<span class="package-tag">PACKAGE '+String(i+1).padStart(2,'0')+'</span>'}<h3 class="mt-3">${p[0]}</h3><div class="package-price">${p[1]} <small>${i===9?'':'starting'}</small></div><p class="muted-copy">${p[2]}</p><ul>${p.slice(3).map(x=>`<li>${x}</li>`).join('')}</ul><a class="btn ${i===2?'btn-brand':'btn-outline-brand'} w-100" href="contact.html?package=${encodeURIComponent(p[0])}">Choose package</a></article></div>`;
const homePackages=document.getElementById('home-packages');if(homePackages)homePackages.innerHTML=packages.slice(0,3).map(packageCard).join('');
const allPackages=document.getElementById('all-packages');if(allPackages)allPackages.innerHTML=packages.map(packageCard).join('');

const enquiry=document.getElementById('enquiry-form');
if(enquiry){
 const selected=new URLSearchParams(location.search).get('package');
 const selectedService=new URLSearchParams(location.search).get('service');
 if(selectedService){const serviceSelect=enquiry.querySelector('[name="service"]');if(serviceSelect){const option=[...serviceSelect.options].find(o=>o.text.toLowerCase()===selectedService.toLowerCase());if(option)serviceSelect.value=option.value;}}
 if(selected){const details=enquiry.querySelector('[name="details"]');details.value=`I am interested in the ${selected} package. Please contact me with more details.`;}
 enquiry.addEventListener('submit',e=>{
  e.preventDefault();
  const data=Object.fromEntries(new FormData(enquiry).entries());
  const message=`New website enquiry - TK Technologies\n\nName: ${data.name}\nCompany: ${data.company || '-'}\nEmail: ${data.email}\nPhone: ${data.phone}\nService: ${data.service}\nBudget: ${data.budget || '-'}\nTimeline: ${data.timeline || '-'}\n\nProject details:\n${data.details}`;
  const status=document.getElementById('form-message');
  if(siteContact.whatsapp){
    status.textContent='Opening WhatsApp with your enquiry. Please press Send in WhatsApp to deliver it to TK Technologies.';
    window.open(`https://wa.me/${siteContact.whatsapp}?text=${encodeURIComponent(message)}`,'_blank','noopener');
  } else {
    status.textContent='Opening your email app. Add your WhatsApp number in main.js to enable WhatsApp enquiry handoff.';
    window.location.href=`mailto:${siteContact.email}?subject=${encodeURIComponent('Website enquiry from '+data.name)}&body=${encodeURIComponent(message)}`;
  }
});
}
document.querySelectorAll('#demo-auth').forEach(form=>form.addEventListener('submit',e=>{e.preventDefault();const msg=document.getElementById('auth-message');if(msg)msg.textContent='This is a frontend demo. Secure login and account creation will be enabled when the backend is connected.';}));
