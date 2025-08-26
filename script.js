const API = "/chat"; // relative - works when frontend served by same app OR change to full URL of your render service
const chat = document.getElementById('chat');
const input = document.getElementById('input');
const send = document.getElementById('send');

function addBubble(text, cls){
  const d = document.createElement('div');
  d.className = 'bubble ' + cls;
  d.innerText = text;
  chat.appendChild(d);
  chat.scrollTop = chat.scrollHeight;
}

async function sendMessage(){
  const txt = input.value.trim();
  if(!txt) return;
  addBubble('நீ: ' + txt, 'user');
  input.value = '';
  addBubble('typing...', 'bot');
  const lastBot = chat.querySelectorAll('.bot');
  const typingDiv = lastBot[lastBot.length-1];

  try {
    const res = await fetch(API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: txt })
    });

    const ct = res.headers.get('content-type') || '';
    if(!res.ok){
      const t = await res.text();
      typingDiv.innerText = '⚠️ Server error: ' + (t || res.status);
      return;
    }

    if(ct.includes('application/json')){
      const data = await res.json();
      // safe checks: prefer data.reply, fallback to other fields
      const reply = data?.reply ?? data?.choices?.[0]?.message?.content ?? data?.message ?? null;
      if(reply) {
        typingDiv.innerText = reply;
      } else {
        typingDiv.innerText = '⚠️ No reply field in response.';
        console.log('DEBUG Response:', data);
      }
    } else {
      const text = await res.text();
      typingDiv.innerText = text || '⚠️ Non-JSON response';
    }
  } catch (err) {
    typingDiv.innerText = '❌ Error: ' + err.message;
    console.error(err);
  }
}

send.addEventListener('click', sendMessage);
input.addEventListener('keydown', e=> { if(e.key==='Enter') sendMessage(); });
