(() => {
  const [both, up, down] = [
    "M15.563 7.25c.484 0 .89 0 1.234.031.344.032.656.094.969.235a2.6 2.6 0 0 1 1.078 1.093c.156.297.203.61.234.953.031.344.031.75.031 1.25v1.313c0 .516 0 .906-.078 1.25a2.53 2.53 0 0 1-1.75 1.75c-.343.078-.734.078-1.25.078a.38.38 0 0 0-.312.188l-2.11 3.687-.062.078a.65.65 0 0 1-.61.25l-.265-.031c-1.531-.187-2.5-1.703-2.063-3.172l.313-1h-.938a.663.663 0 0 1-.64-.687c0-.375.312-.657.672-.657.25.016 1.437.016 1.812.016.203 0 .406.094.531.266a.67.67 0 0 1 .094.593l-.562 1.86a1.145 1.145 0 0 0 .78 1.437l1.892-3.297c.187-.328.468-.578.812-.718v-3.688c0-.61-.016-.781-.047-.906a1.11 1.11 0 0 0-.797-.797c-.125-.031-.297-.047-.906-.047a.664.664 0 0 1 0-1.328zm.859 1.344c.078.156.156.312.203.484.078.344.078.735.078 1.25v3.531c.11 0 .172-.015.235-.03.39-.095.703-.407.796-.798.032-.125.047-.297.047-.906v-1.312c0-.516 0-.876-.031-1.141-.016-.25-.047-.39-.094-.469a1.1 1.1 0 0 0-.5-.5 1.4 1.4 0 0 0-.468-.094c-.079-.015-.172-.015-.266-.015M7.078.594l.266.031c1.531.188 2.515 1.719 2.062 3.172l-.312 1.015c.172 0 .328 0 .469.016.374.031.718.094 1.03.25.641.344 1.11.953 1.266 1.656.078.344.047.703-.03 1.063-.063.36-.188.797-.329 1.328l-.281 1c-.188.703-.328 1.25-.64 1.672-.267.328-.61.594-1.017.765-.484.204-1.03.188-1.765.188H4.469c-.5 0-.907 0-1.25-.031-.344-.031-.656-.078-.953-.235a2.48 2.48 0 0 1-1.079-1.078c-.156-.312-.218-.625-.25-.969-.03-.343-.03-.75-.03-1.234V7.875c0-.516 0-.906.093-1.25a2.43 2.43 0 0 1 1.75-1.734c.328-.094.719-.094 1.234-.094.125 0 .25-.063.328-.188L6.422.922l.047-.078a.65.65 0 0 1 .61-.25m-1.61 4.672A1.93 1.93 0 0 1 4.657 6v3.672c0 .61 0 .781.032.906.109.39.406.703.812.797.125.047.281.047.89.047h1.407c.844 0 1.078-.016 1.266-.094.171-.078.343-.187.468-.36.11-.14.188-.374.406-1.187l.282-1.015c.14-.547.25-.922.312-1.22.047-.296.047-.437.031-.53a1.19 1.19 0 0 0-.593-.75c-.078-.047-.203-.094-.5-.11-.297-.031-.703-.031-1.266-.031a.67.67 0 0 1-.547-.266.67.67 0 0 1-.093-.593l.562-1.86a1.11 1.11 0 0 0-.781-1.422zm-2.155.875a.7.7 0 0 0-.22.03c-.405.11-.702.407-.812.798-.031.125-.047.297-.047.906v1.328c0 .516 0 .86.032 1.125.015.266.062.39.093.469.11.219.297.39.5.5.094.047.22.078.47.094.077.015.171.015.265.015a2.6 2.6 0 0 1-.188-.484c-.094-.344-.094-.735-.094-1.25z",
    "m11.297 1.844.172.031c1.86.328 3.015 2.219 2.453 4.047l-.516 1.703h.828c2.079 0 3.594 1.984 3.047 4l-1.14 4.172a3.16 3.16 0 0 1-3.047 2.328H5.828a3.16 3.16 0 0 1-3.156-3.172v-4.156a3.16 3.16 0 0 1 3.156-3.172h.844c.266 0 .531-.14.672-.39l2.719-4.782.109-.14c.219-.297.562-.47.937-.47zM8.484 7.89a2.08 2.08 0 0 1-1.187.968v6.094c0 1.078.875 1.844 1.828 1.844h3.969c.828 0 1.547-.563 1.765-1.36L16 11.282c.313-1.172-.562-2.328-1.766-2.328h-1.453c-.594 0-1-.562-.828-1.125l.703-2.297a1.843 1.843 0 0 0-1.469-2.36zM5.828 8.953A1.834 1.834 0 0 0 4 10.797v4.156c0 1.016.813 1.844 1.828 1.844h.719a3.2 3.2 0 0 1-.594-1.844v-6z",
    "M14.234 1.844A3.157 3.157 0 0 1 17.391 5v4.172a3.157 3.157 0 0 1-3.157 3.156h-.843a.81.81 0 0 0-.672.39L10 17.5l-.11.156a1.3 1.3 0 0 1-.937.469l-.187-.016-.172-.03a3.146 3.146 0 0 1-2.453-4.032l.515-1.719h-.828c-2.078 0-3.594-1.984-3.047-4l1.14-4.156A3.16 3.16 0 0 1 6.97 1.844zM6.97 3.172c-.828 0-1.547.547-1.766 1.344l-1.14 4.172A1.832 1.832 0 0 0 5.828 11h1.453c.578 0 1 .578.828 1.125l-.703 2.313a1.835 1.835 0 0 0 1.469 2.343l2.703-4.718a2.08 2.08 0 0 1 1.188-.97V5c0-1.062-.875-1.828-1.829-1.828zm6.547 0c.359.5.578 1.125.578 1.828v6h.14c1 0 1.828-.812 1.828-1.828V5a1.83 1.83 0 0 0-1.828-1.828z"
];
  const icon = path => `<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${path}"/></svg>`;
  const reasons = {
    good: ['Accurate', 'Easy to understand', 'Answered my question', 'Helpful examples',
      'Right level of detail', 'Great tone', 'Other'],
    bad: ['Visual is unhelpful or broken', 'Incorrect or incomplete',
    'Not what I asked for', 'Slow or buggy', 'Style or tone', 'Safety or legal concern', 'Other']
  };

  const template = document.createElement('template');
  template.innerHTML = `
    <style>
      :host {display:inline-flex;vertical-align:middle;line-height:0}
      * {box-sizing:border-box}
      button,dialog,textarea,[popover] {
        font:400 14px/20px -apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,Arial,sans-serif;
        letter-spacing:normal;color:#0d0d0d;background:transparent;border:0;margin:0;padding:0;
        -webkit-font-smoothing:antialiased;
      }
      button {display:flex;align-items:center;justify-content:center;cursor:pointer;border-radius:999px}
      button:focus-visible,.reason[autofocus]:focus,textarea:focus-visible {outline:2px solid #0169cc;outline-offset:0}
      .trigger,.close {width:32px;height:32px;color:#8f8f8f}
      .trigger:hover,.trigger[aria-expanded=true],.close:hover,[role=menuitem]:is(:hover,:focus) {background:rgba(0,0,0,.05)}
      .trigger:active,.close:active {background:rgba(0,0,0,.1)}
      [popover] {position:fixed;inset:auto;border-radius:16px;overflow:auto;max-width:calc(100vw - 16px)}
      [popover]:popover-open,dialog[open] {animation:appear .13s ease-out}
      @keyframes appear {from {opacity:0;transform:scale(.97)}}
      @media(prefers-reduced-motion:reduce){[popover]:popover-open,dialog[open]{animation:none}}
      #tip {font-weight:600;line-height:18px;padding:5px 12px;border:1px solid #ffffff0d;
        color:white;background:#0d0d0d;box-shadow:0 8px 18px #0f172a33;height:30px;width:90.609375px;padding-inline:0;text-align:center;white-space:nowrap}
      #menu {padding:10px;background:rgba(255,255,255,.9);backdrop-filter:blur(8px);outline:none;
        box-shadow:0 0 0 .5px #0000001a,0 8px 16px -4px #0000001f}
      [role=menuitem] {width:100%;height:36px;padding:6px 10px;gap:6px;justify-content:flex-start;
        border-radius:10px;white-space:nowrap;outline:none}
      dialog {margin:auto;background:#fbfbfb;width:576px;max-width:calc(100vw - 24px);
        max-height:calc(100dvh - 24px);border-radius:16px;padding:16px;overscroll-behavior:contain;
        box-shadow:0 12px 32px -8px #0002,0 2px 6px #0000000a}
      dialog::backdrop {background:rgba(0,0,0,.15)}
      h2 {font-size:18px;font-weight:400;line-height:28px;margin:0 36px 20px 0}
      .close {position:absolute;top:12px;right:12px;color:#404040}
      section {display:flex;flex-wrap:wrap;gap:12px}
      .reason,.submit {min-height:36px;padding:7px 12px;font-weight:500;border:1px solid #0000001a}
      .reason:hover {background:#0000000a}
      .reason[aria-pressed=true],.submit {background:#0d0d0d;color:white}
      .reason[aria-pressed=true]:hover,.submit:hover {background:#303030}
      textarea {display:block;width:100%;height:80px;min-height:60px;resize:vertical;padding:8px 12px;
        margin:24px 0;border:1px solid #0000001a;border-radius:12px}
      textarea::placeholder {color:#8f8f8f}
      .submit {margin-left:auto}
    </style>
    <button class="trigger" aria-label="Feedback" aria-haspopup="menu" aria-expanded="false" aria-controls="menu">${icon(both)}</button>
    <div id="tip" role="tooltip" popover="manual">Feedback</div>
    <div id="menu" role="menu" aria-label="Feedback" popover="auto" tabindex="-1">
      <button role="menuitem" tabindex="-1">${icon(up)}Good response</button>
      <button role="menuitem" tabindex="-1">${icon(down)}Bad response</button>
    </div>
    <dialog aria-labelledby="title" closedby="any">
      <h2 id="title">Share feedback</h2>
      <button aria-label="Close" class="close"><svg width="20" height="20" aria-hidden="true"><path d="M5.5 5.5l9 9m0-9-9 9" stroke="currentColor" stroke-width="1.4"/></svg></button>
      <section></section>
      <textarea placeholder="Share details (optional)" aria-label="Share details (optional)"></textarea>
      <button class="submit">Submit feedback</button>
    </dialog>`;

  class FeedbackButton extends HTMLElement {
    constructor() {
      super();
      const root = this.attachShadow({mode:'open'});
      root.append(template.content.cloneNode(true));
      const find = selector => root.querySelector(selector);
      const trigger = find('.trigger'), tip = find('#tip'), menu = find('#menu');
      const dialog = find('dialog'), details = find('textarea');
      const [good, bad] = menu.children;
      const open = el => el.matches(':popover-open');
      const position = el => {
        const rect = trigger.getBoundingClientRect();
        const gap = el === tip ? 6 : 5;
        const x = el === tip ? rect.left + (rect.width-el.offsetWidth)/2 : rect.left+1;
        const below = rect.bottom + gap;
        const y = below + el.offsetHeight <= innerHeight-8 ? below : rect.top-gap-el.offsetHeight;
        el.style.left = Math.max(8,Math.min(x,innerWidth-el.offsetWidth-8))+'px';
        el.style.top = Math.max(8,y)+'px';
      };
      this.reposition = () => {
        for (const el of [menu,tip]) if (open(el)) position(el);
      };
      let timer;
      const hideTip = () => {
        clearTimeout(timer);
        if (open(tip)) tip.hidePopover();
      };
      this.cleanup = () => {
        hideTip();
        if (open(menu)) menu.hidePopover();
        if (dialog.open) dialog.close();
      };
      const showTip = () => {
        hideTip();
        timer = setTimeout(() => {
          if (this.isConnected && !open(menu) && !dialog.open) {
            tip.showPopover();
            position(tip);
          }
        },350);
      };
      trigger.onpointerenter = e => { if (e.pointerType !== 'touch') showTip(); };
      trigger.onpointerleave = trigger.onblur = hideTip;
      trigger.onfocus = () => { if (trigger.matches(':focus-visible')) showTip(); };
      trigger.popoverTargetElement = menu;
      trigger.onclick = () => requestAnimationFrame(() => {
        if (open(menu)) position(menu);
      });
      menu.onbeforetoggle = e => {
        hideTip();
        trigger.setAttribute('aria-expanded',String(e.newState==='open'));
      };
      menu.ontoggle = () => {
        if (open(menu)) {
          position(menu);
          if (!menu.contains(root.activeElement)) menu.focus({preventScroll:true});
        }
      };
      trigger.onkeydown = e => {
        if (e.key==='Escape') hideTip();
        if (['ArrowDown','ArrowUp'].includes(e.key)) {
          e.preventDefault();
          if (!open(menu)) menu.showPopover();
          position(menu);
          (e.key==='ArrowDown'?good:bad).focus();
        }
      };
      menu.onkeydown = e => {
        const key = e.key;
        if (key==='Escape' || key==='Tab') {
          menu.hidePopover();
          trigger.focus();
          if (key==='Escape') e.preventDefault();
        } else if (['ArrowUp','ArrowDown','Home','End','g','b'].includes(key)) {
          e.preventDefault();
          const first = ['Home','g'].includes(key) || (key==='ArrowDown' && root.activeElement!==good)
            || (key==='ArrowUp' && root.activeElement===bad);
          (first?good:bad).focus();
        }
      };
      for (const item of [good,bad]) item.onpointermove = () => item.focus({preventScroll:true});
      const send = (rating, selected=[], text='') => {
        trigger.innerHTML = icon(rating==='good'?up:down);
        trigger.focus({preventScroll:true});
        this.dispatchEvent(new CustomEvent('feedback',{bubbles:true,composed:true,
          detail:{rating,reasons:selected,details:text}}));
      };
      const section = find('section');
      const showFeedback = rating => {
        menu.hidePopover();
        trigger.focus({preventScroll:true});
        hideTip();
        dialog.dataset.rating = rating;
        section.replaceChildren(...reasons[rating].map((label, index) => {
          const chip = document.createElement('button');
          chip.className = 'reason';
          chip.textContent = label;
          chip.autofocus = index === 0;
          chip.ariaPressed = 'false';
          chip.onclick = () => { chip.ariaPressed = String(chip.ariaPressed !== 'true'); };
          return chip;
        }));
        details.value = '';
        details.style.height = '';
        dialog.showModal();
      };
      good.onclick = () => showFeedback('good');
      bad.onclick = () => showFeedback('bad');
      find('.close').onclick = () => dialog.close();
      find('.submit').onclick = () => {
        const selected = [...section.querySelectorAll('[aria-pressed=true]')].map(c=>c.textContent);
        dialog.close();
        send(dialog.dataset.rating,selected,details.value);
      };
    }
    connectedCallback() {
      window.addEventListener('scroll',this.reposition,true);
      window.addEventListener('resize',this.reposition);
    }
    disconnectedCallback() {
      window.removeEventListener('scroll',this.reposition,true);
      window.removeEventListener('resize',this.reposition);
      this.cleanup();
    }
  }
  if (!customElements.get('feedback-button')) customElements.define('feedback-button',FeedbackButton);
})();
