const categories=[
{name:'Network Security',icon:'security.svg',description:'Control access, detect threats and protect critical applications.',items:[['Next-generation Firewall','Control traffic and protect network boundaries.'],['Web Application Firewall (WAF)','Protect web applications from malicious traffic.'],['Intrusion Detection (IDS)','Identify suspicious network activity.'],['Intrusion Prevention (IPS)','Block detected threats in network traffic.'],['DDoS Protection','Help maintain availability during disruptive attacks.'],['Network Access Control','Control which devices can access your network.']]},
{name:'Endpoint Security',icon:'secure.svg',description:'Protect endpoints and the information they hold across your organization.',items:[['Antivirus','Detect and block malicious software.'],['EDR','Detect and investigate endpoint threats.'],['XDR','Connect detection and response across security layers.'],['Disk Encryption','Protect data stored on devices.'],['Device Control','Manage access through connected devices.']]},
{name:'Identity Security',icon:'authoritative.svg',description:'Protect identities and manage access to critical systems and applications.',items:[['IAM','Manage identities and access permissions.'],['PAM','Protect and control privileged access.'],['SSO','Simplify access across applications.'],['MFA','Add a layer of identity verification.'],['Password Vault','Secure and manage passwords.']]},
{name:'Data Security',icon:'database-sync.svg',description:'Protect sensitive information wherever it is stored or used.',items:[['DLP','Help prevent sensitive data loss.'],['Encryption','Protect data through encryption.'],['Database Activity Monitoring','Monitor activity across databases.'],['Data Classification','Identify and classify sensitive information.']]},
{name:'Email Security',icon:'secure.svg',description:'Protect email communications and reduce exposure to malicious messages.',items:[['Secure Email Gateway','Filter threats from incoming email.'],['Email Encryption','Protect the contents of messages.'],['Anti-Spam','Reduce unwanted messages.'],['Anti-Phishing','Help identify and block phishing attempts.']]},
{name:'Cloud Security',icon:'cloud-operations.svg',description:'Strengthen visibility and protection across cloud environments.',items:[['CSPM','Monitor cloud security posture.'],['CWPP','Protect cloud workloads.'],['CIEM','Manage cloud identities and entitlements.'],['CASB','Apply security controls to cloud services.']]}];

const paths = {
  shield:'M12 2q4 3 9 3v6q0 7-9 11-9-4-9-11V5q5 0 9-3Z',
  web:'M7 18H2V3h20v15h-5M2 8h20M5 5.5h.1m3 0h.1M12 11l5 2v4q0 3-5 5-5-2-5-5v-4Z',
  target:'M12 4a8 8 0 1 0 .01 0M12 1v5m0 12v5M1 12h5m12 0h5M12 9a3 3 0 1 0 .01 0',
  layers:'M2 8l10-6 10 6-10 6ZM2 12l10 6 10-6M2 16l10 6 10-6',
  network:'M12 2a3 3 0 1 0 .01 0M5 15a3 3 0 1 0 .01 0M19 15a3 3 0 1 0 .01 0M10 7l-4 8m8-8 4 8M8 18h8',
  lock:'M5 10h14v12H5ZM8 10V6a4 4 0 0 1 8 0v4M12 15v2',
  mail:'M2 5h20v14H2ZM2 6l10 8L22 6',
  user:'M12 2a5 5 0 1 0 .01 0M3 22a9 7 0 0 1 18 0',
  screen:'M2 3h20v14H2ZM12 17v4m-5 0h10',
  cloud:'M6 19a5 5 0 0 1-1-10 7 7 0 0 1 14 1 4.6 4.6 0 0 1-1 9Z'
};
paths.check = paths.shield + ' M8 11l3 3 5-5';
const icons = [
  ['shield','web','target','check','layers','network'],['check','target','network','lock','screen'],
  ['user','shield','network','check','lock'],['shield','lock','target','layers'],
  ['mail','lock','check','target'],['cloud','shield','user','web']
];
const navTabs = document.querySelector('#security-nav');
const slugs = categories.map(c => c.name.toLowerCase().replace(' ', '-'));
function glyph(key) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[key]}"/></svg>`;
}
function showCategory(index, expanded = 0) {
  const category = categories[index];
  [...navTabs.children].forEach((button,i) => {
    button.setAttribute('aria-selected', i === index);
    button.tabIndex = i === index ? 0 : -1;
  });
  document.querySelector('#security-view').setAttribute('aria-labelledby','category-' + index);
  document.querySelector('#security-name').textContent = category.name;
  document.querySelector('#solution-count').textContent = category.items.length + ' solutions';
  document.querySelector('#security-description').textContent = category.description;
  const link = document.querySelector('#security-link');
  link.href = slugs[index] + '.html';
  link.textContent = 'Explore ' + category.name + ' ↗';
  link.setAttribute('aria-label','Explore ' + category.name);
  const rows = category.items.map(([name, description], i) => {
    const row = document.createElement('details');
    row.name = 'security-offering';
    row.open = i === expanded;
    const summary = document.createElement('summary');
    summary.innerHTML = glyph(icons[index][i]);
    summary.append(name);
    const copy = document.createElement('p');
    copy.textContent = description;
    row.append(summary, copy);
    return row;
  });
  document.querySelector('#security-list').replaceChildren(...rows);
}
categories.forEach(({name}, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'category-' + index;
  button.innerHTML = glyph(['network','screen','user','layers','mail','cloud'][index]);
  button.append(name.split(' ')[0]);
  button.setAttribute('role','tab');
  button.setAttribute('aria-controls','security-view');
  button.addEventListener('click', () => {
    showCategory(index);
    history.replaceState(null, '', '#' + slugs[index]);
  });
  button.addEventListener('keydown', event => {
    const count = categories.length;
    const target = {ArrowLeft:(index+count-1)%count,ArrowRight:(index+1)%count,ArrowUp:(index+count-1)%count,ArrowDown:(index+1)%count,Home:0,End:count-1}[event.key];
    if (target === undefined) return;
    event.preventDefault();
    navTabs.children[target].focus();
    navTabs.children[target].click();
  });
  navTabs.append(button);
});
function followCategory() {
  const index = slugs.indexOf(location.hash.slice(1));
  if (index < 0) return;
  showCategory(index);
  document.querySelector('#capabilities').scrollIntoView();
}
showCategory(Math.max(0, slugs.indexOf(location.hash.slice(1))));
window.addEventListener('load', followCategory);
window.addEventListener('hashchange', followCategory);

const query = document.querySelector('#solution-query');
const results = document.querySelector('#solution-results');
const searchBox = query.parentElement;
function searchSolutions() {
  const term = query.value.toLowerCase().trim();
  results.hidden = !term;
  results.replaceChildren();
  if (!term) return;
  categories.forEach((category, index) => {
    category.items.forEach(([name, description], i) => {
      const aliases = index === 0 ? ['NGFW','WAF','IDS','IPS','DDoS','NAC'][i] : '';
      if (![name,category.name,description,aliases].join(' ').toLowerCase().includes(term)) return;
      const result = document.createElement('button');
      result.type = 'button';
      result.addEventListener("mousedown", event => event.preventDefault());
      result.textContent = name;
      const label = document.createElement('small');
      label.textContent = category.name;
      result.append(label);
      result.addEventListener('click', () => {
        query.value = '';
        results.hidden = true;
        showCategory(index, i);
        history.replaceState(null, '', '#' + slugs[index]);
        document.querySelector('#security-list details[open] summary').focus();
      });
      results.append(result);
    });
  });
  if (!results.childElementCount) results.textContent = 'No solutions found. Try another term.';
}
query.addEventListener('input', searchSolutions);
query.addEventListener('focus', searchSolutions);
searchBox.addEventListener('focusout', e => {
  if (!searchBox.contains(e.relatedTarget)) results.hidden = true;
});
searchBox.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    query.focus();
    results.hidden = true;
  } else if (!results.hidden && e.key === 'Enter' && e.target === query) {
    results.firstElementChild?.click();
  } else if (!results.hidden && ['ArrowDown','ArrowUp'].includes(e.key)) {
    e.preventDefault();
    const next = e.target === query ? results.firstElementChild :
      e.key === 'ArrowDown' ? e.target.nextElementSibling : e.target.previousElementSibling || query;
    next?.focus();
  }
});
