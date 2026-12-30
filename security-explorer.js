const categories=[
{name:'Network Security',icon:'security.svg',description:'Protect your network with connected controls that help prevent, detect and respond to threats.',items:[['Next Generation Firewall (NGFW)','Control traffic and protect network boundaries.'],['Web Application Firewall (WAF)','Protect web applications from malicious traffic.'],['Intrusion Detection System (IDS)','Identify suspicious network activity.'],['Intrusion Prevention System (IPS)','Block detected threats in network traffic.'],['DDoS Protection','Help maintain availability during disruptive attacks.'],['Network Access Control (NAC)','Control which devices can access your network.']]},
{name:'Endpoint Security',icon:'secure.svg',description:'Protect endpoints and the information they hold across your organization.',items:[['Antivirus','Detect and block malicious software.'],['EDR','Detect and investigate endpoint threats.'],['XDR','Connect detection and response across security layers.'],['Disk Encryption','Protect data stored on devices.'],['Device Control','Manage access through connected devices.']]},
{name:'Identity Security',icon:'authoritative.svg',description:'Protect identities and manage access to critical systems and applications.',items:[['IAM','Manage identities and access permissions.'],['PAM','Protect and control privileged access.'],['SSO','Simplify access across applications.'],['MFA','Add a layer of identity verification.'],['Password Vault','Secure and manage passwords.']]},
{name:'Data Security',icon:'database-sync.svg',description:'Protect sensitive information wherever it is stored or used.',items:[['DLP','Help prevent sensitive data loss.'],['Encryption','Protect data through encryption.'],['Database Activity Monitoring','Monitor activity across databases.'],['Data Classification','Identify and classify sensitive information.']]},
{name:'Email Security',icon:'secure.svg',description:'Protect email communications and reduce exposure to malicious messages.',items:[['Secure Email Gateway','Filter threats from incoming email.'],['Email Encryption','Protect the contents of messages.'],['Anti-Spam','Reduce unwanted messages.'],['Anti-Phishing','Help identify and block phishing attempts.']]},
{name:'Cloud Security',icon:'cloud-operations.svg',description:'Strengthen visibility and protection across cloud environments.',items:[['CSPM','Monitor cloud security posture.'],['CWPP','Protect cloud workloads.'],['CIEM','Manage cloud identities and entitlements.'],['CASB','Apply security controls to cloud services.']]}];

const illustrations = ['history-network.png','history-shield.png','history-people.png','security-data.svg','security-email.svg','security-cloud.svg'];
const categoryNav = document.querySelector('#security-nav');
const choice = document.querySelector('#security-choice');
const slugs = categories.map(category => category.name.toLowerCase().replace(' ', '-'));

function showCategory(index) {
  const category = categories[index];
  choice.selectedIndex = index;
  [...categoryNav.children].forEach((button, i) => button.setAttribute('aria-pressed', i === index));
  document.querySelector('#security-name').textContent = category.name;
  document.querySelector('#security-description').textContent = category.description;
  document.querySelector('#security-art').src = 'assets/' + illustrations[index];
  const link = document.querySelector('#security-link');
  link.href = slugs[index] + '.html';
  link.textContent = 'Explore ' + category.name + '  →';
  const rows = category.items.map(([name, description], i) => {
    const row = document.createElement('details');
    row.name = 'security-offering';
    row.open = i === 0;
    const heading = document.createElement('summary');
    heading.textContent = name;
    const copy = document.createElement('p');
    copy.textContent = description;
    row.append(heading, copy);
    return row;
  });
  document.querySelector('#security-list').replaceChildren(...rows);
}

function chooseCategory(index) {
  showCategory(index);
  history.replaceState(null, '', '#' + slugs[index]);
}

categories.forEach(({name}, index) => {
  choice.add(new Option(name, slugs[index]));
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = name;
  button.setAttribute('aria-controls','security-view');
  button.addEventListener('click', () => chooseCategory(index));
  categoryNav.append(button);
});
choice.addEventListener('change', () => chooseCategory(choice.selectedIndex));

function followCategory() {
  const index = slugs.indexOf(location.hash.slice(1));
  if (index < 0) return;
  showCategory(index);
  document.querySelector('#capabilities').scrollIntoView();
}
showCategory(Math.max(0, slugs.indexOf(location.hash.slice(1))));
window.addEventListener('load', followCategory);
window.addEventListener('hashchange', followCategory);
