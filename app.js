const species=[
['Pebble','RECALL','Never forgets. Never hurries.',`.-----.\n( •   • )\n(   ‿   )\n '-----'`],['Moth','CURIOSITY','Drawn to every open tab.',`  \\, /\n_/\\(••)/\\_\n\\_/ /\\ \\_/\n    ''`],['Kettle','FOCUS','Brews ideas. Whistles when done.',`     _    ~\n  .-(_)-.  ~\n / •   • \\_/\n|   ---   |\n '-------'`],['Sprout','CURIOSITY','Grows a little every chat.',`   \\|/\n .-'-.\n( • • )\n '-.-'\n /   \\`],['Jelly','WIT','Floats between contexts.',`. -""-.\n/ •  • \\\n\\  ~~  /\n (||||)\n  '' ''`],['Frog','CHAOS','Leaps to conclusions. Usually lands.',`  (•)_(•)\n /       \\\n(  \\_O_/  )\n \\_______/\n  ^^   ^^`],['Lantern','FOCUS','Lights up the 3am debug session.',`   _|_\n [___] .\n|•   •|\n|  ~  |\n [___]`],['Bean','WIT','Fully caffeinated opinions.',`      ~\n  .-"""-.\n /  • •  \\\n|  ) ‿ (  |\n \\  ) (  /\n  '-...-'`],['Cloudlet','CHAOS','Lives in the cloud. Literally.',`    .--.\n .-(    ).\n(  •    • )\n '-.____.-'\n   ' ' '`],['Tardi','RECALL','Water bear. Survives any deploy.',`.-----.\n( -   - )\n(  .---.  )\n (_______)\n /\\/\\/\\/`],['Kiwi','FOCUS','Small, flightless, unstoppable.',`    ___\n /•   \\__\n(       _>.\n \\____/\n  /  \\`],['Comet','CHAOS','Passes through once per epoch.',` * .  ___\n ::  (• •)\n:::::( ◡ )\n :'   '-'\n   * .`],['Loaf','RECALL','Fully loafed. Remembers everything, moves for nothing.',` /\\_/|\n( • • )____\n(  w      )~\n '-------'`],['Void','CURIOSITY','Stares into the backlog. The backlog blinks first.',` /\\___/\\\n(▓•▓▓▓•▓)  (\n(▓▓▓^▓▓▓) /\n (▓▓▓▓▓) /\n  ▓▓ ▓▓--'`],['Keeb','CHAOS','Sits on the keyboard. Ships anyway.',`  /\\_/\\\n ( • • )\n /  ^  \\\n[#][#][#]\n[_][_][_]`],['Boxcat','FOCUS','If it fits, it commits.',`  /\\_/\\\n ( • • )\n+-------+\n| ~~~~~ |\n+-------+`],['Yarnkit','CURIOSITY','Untangles any thread. Then tangles it again.',` /\\_/\\\n( • • )\n=( Y )=  @\n (")(")`],['Lucky','WIT','Waves at every green candle.',` /\\_/\\  _\n( • • )| |\n( =ω= )/ /\n|  $  |_/\n'-----'`]
];
const tiers=[['COMMON','60%','5–55','15%'],['UNCOMMON','25%','15–65','35%'],['RARE','10%','25–75','60%'],['EPIC','4%','35–85','85%'],['LEGENDARY','1%','50–100','100%']];
function buildRarity(){document.querySelectorAll('.rarity-strip').forEach(el=>el.innerHTML=tiers.map(t=>`<div class="rarity">◆ ${t[0]}<b><span class="rar-odds">${t[1]}</span> · stats ${t[2]}</b>hat ${t[3]}</div>`).join(''))}
function buildSpecies(){const html=species.map((s,i)=>`<article class="species">${i>11?'<span class="shiny">=^.^=</span>':''}<pre>${s[3].replaceAll('&','&amp;').replaceAll('<','&lt;')}</pre><div><div class="trait">${s[1]}</div><h3>${s[0]}${i>11?' =^.^=':''}</h3><p>${s[2]}</p></div></article>`).join('');document.querySelector('.species-grid').innerHTML=html;document.querySelector('.compact-species').innerHTML=species.map(s=>`<div><code>${s[0]}</code> — ${s[1]}</div>`).join('')}
buildRarity();buildSpecies();
const pages=[...document.querySelectorAll('.page')];const navLinks=[...document.querySelectorAll('#nav a')];function route(){let id=location.hash.slice(1)||'home';const sub=id.startsWith('d-')&&document.getElementById(id);if(!document.getElementById(id)?.classList.contains('page')&&!sub)id='home';const pageId=sub?'docs':id;pages.forEach(p=>p.classList.toggle('active',p.id===pageId));navLinks.forEach(a=>a.classList.toggle('active',a.hash==='#'+pageId));document.getElementById('routeStatus').textContent=pageId.toUpperCase();if(sub){requestAnimationFrame(()=>sub.scrollIntoView({behavior:'smooth',block:'start'}))}else{window.scrollTo({top:0,behavior:'smooth'})}}window.addEventListener('hashchange',route);route();
const toast=document.getElementById('toast');let toastTimer;function notify(message){toast.textContent=message;toast.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove('show'),2800)}document.querySelectorAll('[data-action="mint"]').forEach(b=>b.addEventListener('click',()=>notify('Live wallet signing and mint services are not included in this offline frontend demo.')));
let localPal=null;function showPal(name='Quillnu',addr='demo-wallet-address',walletName=''){const i=[...addr].reduce((a,c)=>a+c.charCodeAt(0),0)%species.length;localPal={name,s:species[i]};document.getElementById('walletStatus').textContent=walletName ? 'wallet: '+addr.slice(0,4)+'…'+addr.slice(-4) : 'wallet: demo';document.getElementById('palStatus').textContent='pal: '+name;document.getElementById('talkArea').className='card talkbox';document.getElementById('talkArea').innerHTML=`<div class="talk-head"><span>${name} · ${localPal.s[0]} · ${localPal.s[1]}</span><span>⚡ 20</span></div><div id="chatlog" class="chatlog"><p class="botline"><b>${name}:</b> Hey. I'm your local PAL. Tell me what you'd like help with.</p></div><form id="chatForm" class="chat-form"><input id="chatInput" placeholder="Teach your PAL or ask it something…" autocomplete="off"><button class="btn primary">send ↗</button></form><div class="memory-line">/memory &nbsp; local demo memory · no remote service</div>`;document.getElementById('chatForm').addEventListener('submit',e=>{e.preventDefault();const input=document.getElementById('chatInput');const val=input.value.trim();if(!val)return;const log=document.getElementById('chatlog');const user=document.createElement('p');user.className='userline';user.textContent='you: '+val;log.append(user);const answer=document.createElement('p');answer.className='botline';answer.innerHTML=`<b>${localPal.name}:</b> This offline preview doesn't include the live Claude service. I can still show the HashSprig interface and local chat flow.`;log.append(answer);input.value='';log.scrollTop=log.scrollHeight})}
document.getElementById('demoBtn').addEventListener('click',()=>{clearWallet();showPal();notify('Demo PAL hatched locally. No wallet or blockchain was used.')});document.getElementById('previewBtn').addEventListener('click',async()=>{const addr=document.getElementById('previewInput').value.trim();const box=document.getElementById('previewResult');if(addr.length<20){notify('Enter a longer Solana address to preview.');return}let hash=0;for(const c of addr)hash=(hash*31+c.charCodeAt(0))>>>0;const s=species[hash%species.length];const name=['Quillnu','Mallow','Tink','Orbit','Pip'][hash%5];box.className='result-card';box.innerHTML=`<div class="eyebrow">LOCAL PREVIEW · DETERMINISTIC SAMPLE</div><pre>${s[3]}</pre><b>${name} the ${s[0]}</b><div>${s[1]} · ${s[2]}</div><small>This lightweight preview is illustrative; it does not run the original hatch algorithm.</small>`});document.querySelector('[data-replay]').addEventListener('click',e=>{e.preventDefault();const el=document.getElementById('replay');el.classList.remove('replay');void el.offsetWidth;el.classList.add('replay')});function tick(){const d=new Date();document.getElementById('clock').textContent=d.toLocaleTimeString([],{hour:'2-digit',minute:'2-digit',hour12:false})}tick();setInterval(tick,30000);


const walletDialog = document.getElementById('walletDialog');
const walletMessage = document.getElementById('walletMessage');
const walletOptions = document.getElementById('walletOptions');
const connectButtons = [...document.querySelectorAll('[data-action="connect"]')];
const talkPlaceholder = document.getElementById('talkArea').innerHTML;
const knownWallets = [
  ['Backpack', () => window.backpack?.solana ?? window.backpack],
  ['Phantom', () => window.phantom?.solana ?? (window.solana?.isPhantom ? window.solana : null)],
  ['OKX Wallet', () => window.okxwallet?.solana],
  ['Solflare', () => window.solflare],
  ['Jupiter', () => window.jupiter?.solana ?? window.jupiter]
];
const standardWallets = new Set();
let activeWallet;
let pending = false;

function renderWallets() {
  walletOptions.replaceChildren();
  const detected = [...standardWallets].filter(wallet =>
    wallet.chains?.some(chain => chain.startsWith('solana:')) &&
    wallet.features?.['standard:connect']
  );
  const options = detected.map(wallet => [wallet.name, wallet, null]);
  for (const [name, getProvider] of knownWallets) {
    if (!detected.some(wallet => wallet.name.toLowerCase().includes(name.split(' ')[0].toLowerCase()))) {
      const provider = getProvider();
      options.push([name, null, typeof provider?.connect === 'function' ? provider : null]);
    }
  }
  for (const [name, wallet, provider] of options) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn wallet-option';
    button.textContent = wallet || provider ? name : name + ' · not detected';
    button.disabled = pending || !(wallet || provider);
    button.addEventListener('click', () => connectWallet(name, wallet, provider));
    walletOptions.append(button);
  }
  if (activeWallet) {
    const disconnect = document.createElement('button');
    disconnect.type = 'button';
    disconnect.className = 'btn wallet-option';
    disconnect.textContent = 'Disconnect ' + activeWallet.name;
    disconnect.disabled = pending;
    disconnect.addEventListener('click', async () => {
      const session = activeWallet;
      clearWallet();
      walletDialog.close();
      try {
        await session.disconnect?.();
      } catch {
        notify('Wallet disconnected from this site.');
      }
    });
    walletOptions.append(disconnect);
  }
}

const walletRegistry = {
  register(...wallets) {
    wallets.forEach(wallet => standardWallets.add(wallet));
    if (walletDialog.open) renderWallets();
    return () => {
      wallets.forEach(wallet => standardWallets.delete(wallet));
      if (walletDialog.open) renderWallets();
    };
  }
};
window.addEventListener('wallet-standard:register-wallet', event => event.detail(walletRegistry));
window.dispatchEvent(new CustomEvent('wallet-standard:app-ready', {detail: walletRegistry}));

function clearWallet() {
  if (!activeWallet) return;
  activeWallet.unsubscribe?.();
  activeWallet = null;
  localPal = null;
  document.getElementById('walletStatus').textContent = 'wallet: disconnected';
  document.getElementById('palStatus').textContent = 'pal: none';
  const talk = document.getElementById('talkArea');
  talk.className = 'empty card';
  talk.innerHTML = talkPlaceholder;
  connectButtons.forEach(button => { button.textContent = '[ Connect wallet ]'; });
}

async function connectWallet(name, wallet, provider) {
  if (pending) return;
  pending = true;
  walletMessage.textContent = 'Approve the connection in ' + name + '.';
  renderWallets();
  const connect = wallet?.features['standard:connect'];
  const disconnect = wallet?.features['standard:disconnect'];
  const events = wallet?.features['standard:events'];
  try {
    const result = await (wallet ? connect.connect() : provider.connect());
    const session = {
      name,
      disconnect: wallet ? disconnect?.disconnect.bind(disconnect) : provider.disconnect?.bind(provider)
    };
    function updateAddress(value) {
      if (activeWallet !== session) return;
      const address = value?.toString();
      if (!address || !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)) {
        clearWallet();
        return;
      }
      if (session.address === address) return;
      session.address = address;
      showPal('Quillnu', address, name);
      connectButtons.forEach(button => {
        button.textContent = '[ ' + address.slice(0,4) + '…' + address.slice(-4) + ' ]';
      });
    }
    const solanaAccount = accounts => accounts?.find(account =>
      account.chains?.some(chain => chain.startsWith('solana:'))
    )?.address;
    const address = wallet ? solanaAccount(result.accounts ?? wallet.accounts)
      : (result?.publicKey ?? provider.publicKey ?? result?.address)?.toString();
    if (!address || !/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(address)) {
      throw new Error('Missing Solana account');
    }
    clearWallet();
    activeWallet = session;
    updateAddress(address);
    if (wallet && events) {
      session.unsubscribe = events.on('change', change => {
        if (change.accounts) updateAddress(solanaAccount(change.accounts));
      });
    } else if (provider?.on) {
      const disconnectHandler = () => updateAddress(null);
      provider.on('accountChanged', updateAddress);
      provider.on('disconnect', disconnectHandler);
      const remove = provider.off ?? provider.removeListener;
      session.unsubscribe = () => {
        remove?.call(provider, 'accountChanged', updateAddress);
        remove?.call(provider, 'disconnect', disconnectHandler);
      };
    }
    walletDialog.close();
    notify(name + ' connected. Your local PAL is ready in Talk.');
  } catch (error) {
    walletMessage.textContent = error?.code === 4001
      ? 'Connection canceled. You can try again.'
      : 'Could not connect to ' + name + '. Unlock the wallet, select a Solana account, and try again.';
  } finally {
    pending = false;
    renderWallets();
  }
}

document.addEventListener('click', event => {
  if (!event.target.closest('[data-action="connect"]')) return;
  walletMessage.textContent = '';
  renderWallets();
  walletDialog.showModal();
});
