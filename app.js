const tools = [
  {name:'Nmap',symbol:'N>',category:'network',label:'Network scanner',stars:'35.1k',url:'https://github.com/nmap/nmap',description:'Descoberta de hosts e auditoria de serviços em redes autorizadas.',demo:'$ nmap -sV 192.0.2.10\n\nPORT     STATE  SERVICE    VERSION\n22/tcp   open   ssh        OpenSSH\n80/tcp   open   http       nginx\n\n✓ Inventário do laboratório concluído.'},
  {name:'OWASP ZAP',symbol:'ZAP',category:'web',label:'Web security',stars:'14.2k',url:'https://github.com/zaproxy/zaproxy',description:'Proxy de análise para encontrar vulnerabilidades em aplicações web durante o desenvolvimento.',demo:'$ zap-baseline.py -t http://localhost:3000\n\nPASS: X-Content-Type-Options Header\nWARN: Content Security Policy Header\nPASS: Anti-clickjacking Header\n\n✓ Relatório local gerado.'},
  {name:'Metasploit Framework',symbol:'M//',category:'web',label:'Validation platform',stars:'36.7k',url:'https://github.com/rapid7/metasploit-framework',description:'Plataforma modular para validar, em laboratório, se controles de segurança funcionam.',demo:'msf6 > workspace lab-autorizado\nmsf6 > services\n\nhost          port  proto  name\n192.0.2.10    443   tcp    https\n\n✓ Workspace isolado e pronto.'},
  {name:'Wireshark',symbol:'W~',category:'network',label:'Packet analysis',stars:'8.3k',url:'https://github.com/wireshark/wireshark',description:'Analisador de protocolos para diagnóstico e investigação detalhada de tráfego.',demo:'$ tshark -i loopback -c 3\n\n1  localhost → localhost  TCP  SYN\n2  localhost → localhost  TCP  SYN, ACK\n3  localhost → localhost  TCP  ACK\n\n✓ 3 pacotes locais analisados.'},
  {name:'theHarvester',symbol:'tH',category:'recon',label:'OSINT & recon',stars:'13.6k',url:'https://github.com/laramies/theHarvester',description:'Coleta de fontes públicas para inventário de exposição e inteligência defensiva.',demo:'$ theHarvester -d example.com -b crtsh\n\n[*] Target: example.com\n[*] Public hosts found: 2\n[*] Source: Certificate Transparency\n\n✓ Consulta pública finalizada.'},
  {name:'Trivy',symbol:'Tr',category:'defense',label:'Cloud security',stars:'29.1k',url:'https://github.com/aquasecurity/trivy',description:'Scanner de vulnerabilidades e configurações para containers, repositórios e cloud.',demo:'$ trivy fs ./demo-project\n\nNode.js (package-lock.json)\nTotal: 1 (HIGH: 0, MEDIUM: 1)\n\n✓ Dependências do projeto verificadas.'},
  {name:'Ghidra',symbol:'G#',category:'defense',label:'Reverse engineering',stars:'61.4k',url:'https://github.com/NationalSecurityAgency/ghidra',description:'Suíte de engenharia reversa para estudar binários e investigar software malicioso.',demo:'$ analyzeHeadless /tmp/lab Demo -import sample.bin\n\nINFO  Loading file...\nINFO  Analysis completed\nINFO  Saved program: sample.bin\n\n✓ Amostra de laboratório indexada.'},
  {name:'MISP',symbol:'MI',category:'defense',label:'Threat intelligence',stars:'5.8k',url:'https://github.com/MISP/MISP',description:'Plataforma colaborativa para organizar e compartilhar inteligência de ameaças.',demo:'$ misp-cli events list --limit 2\n\nEVENT  TAG             STATUS\n0412   phishing:lab    reviewed\n0411   malware:test    reviewed\n\n✓ Feed defensivo sincronizado.'},
  {name:'Amass',symbol:'A.',category:'recon',label:'Attack surface',stars:'12.7k',url:'https://github.com/owasp-amass/amass',description:'Mapeamento de superfície de ataque e descoberta de ativos pertencentes à organização.',demo:'$ amass enum -passive -d example.com\n\napi.example.com\ndocs.example.com\nwww.example.com\n\n✓ Ativos públicos do domínio de teste mapeados.'}
];

const list = document.querySelector('#tool-list');
const search = document.querySelector('#search');
const filters = [...document.querySelectorAll('[data-filter]')];
const modal = document.querySelector('#demo-modal');
let activeFilter = 'all';

function render(){
  const query=search.value.toLowerCase().trim();
  const visible=tools.filter(tool=>(activeFilter==='all'||tool.category===activeFilter)&&(`${tool.name} ${tool.description} ${tool.label}`.toLowerCase().includes(query)));
  list.innerHTML=visible.map((tool,index)=>`<article class="tool-card">
    <div class="tool-visual"><span class="tool-symbol">${tool.symbol}</span></div>
    <div class="tool-info"><span class="tag">${tool.label}</span><h3>${tool.name}</h3><p>${tool.description}</p></div>
    <div class="tool-meta"><div class="stars">☆ ${tool.stars} GITHUB</div><div class="card-actions"><button class="icon-button demo" data-name="${tool.name}">Ver demo</button><a class="icon-button repo-button" href="${tool.url}" target="_blank" rel="noreferrer" aria-label="Abrir ${tool.name} no GitHub">↗</a></div></div>
  </article>`).join('');
  document.querySelector('#empty').hidden=visible.length>0;
}

filters.forEach(button=>button.addEventListener('click',()=>{filters.forEach(item=>item.classList.remove('active'));button.classList.add('active');activeFilter=button.dataset.filter;render()}));
search.addEventListener('input',render);
list.addEventListener('click',event=>{const button=event.target.closest('.demo');if(!button)return;const tool=tools.find(item=>item.name===button.dataset.name);document.querySelector('#modal-title').textContent=tool.name;document.querySelector('#modal-description').textContent=tool.description;document.querySelector('#terminal-content').textContent=tool.demo;modal.showModal();document.body.classList.add('no-scroll')});
function closeModal(){modal.close();document.body.classList.remove('no-scroll')}
document.querySelector('.close').addEventListener('click',closeModal);
modal.addEventListener('click',event=>{if(event.target===modal)closeModal()});
render();
