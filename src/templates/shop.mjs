// 回批 · The reply from home — shop, item, policy and contact pages.
import { layout, esc, glyphHero, peopleLinks, contact } from './layout.mjs';
import { SHOP, ITEMS, boxes, services } from '../data/shop.mjs';
import { SITE } from '../data/site.mjs';

const page = (path, opts) => ({ path, html: layout({ path, ...opts }) });
const STATUS = { preorder: 'Batch pre-order', batch: 'Flight batch', soon: 'Coming soon' };

const isFreshItem = (it) => it.type === 'fresh' || it.category === 'fresh';
const isFoodItem = (it) => it.type === 'box' || isFreshItem(it);
const freshItems = () => ITEMS.filter((i) => isFreshItem(i));
const shelfBoxes = () => boxes().filter((i) => !isFreshItem(i));

function itemKindLabel(it) {
  if (it.type === 'service') return 'Heritage service';
  if (isFreshItem(it)) return 'Chilled · Flight batch';
  return 'Sent from Fujian';
}

/* An item drawn as a qiaopi envelope: the red-framed strip carries the Chinese name,
   the stamp carries the item's character. */
export function envelope(it, { link = true, big = false } = {}) {
  const tag = link ? 'a' : 'div';
  const href = link ? ` href="/shop/${it.key}/"` : '';
  return `<${tag} class="env${big ? ' big' : ''}"${href}>
  <span class="env-strip" aria-hidden="true"><span class="v">${[...it.zh].map((c) => `<i>${c}</i>`).join('')}</span></span>
  <span class="env-stamp" aria-hidden="true">${it.glyph}</span>
  <span class="env-body">
    ${big ? '' : `<span class="env-kind">${itemKindLabel(it)}${STATUS[it.status] ? ` · ${STATUS[it.status]}` : ''}</span>`}
    ${big ? `<span class="env-post">回批 · MINNAN · ${it.type === 'service' ? 'WORLDWIDE' : isFreshItem(it) ? 'PH · DIRECT AIR' : 'SG · MY · PH'}</span>` : `<h3>${esc(it.name)}</h3>
    <span class="env-lead">${esc(it.lead)}</span>
    <span class="env-price">${esc(it.priceLabel)}</span>`}
  </span>
</${tag}>`;
}

export const envelopeRow = (items) => `<div class="env-grid">\n${items.map((i) => envelope(i)).join('\n')}\n</div>`;

/* Homepage section */
export function homeReply() {
  const featuredFood = ITEMS.filter((i) => isFoodItem(i));
  return `<section class="reply" id="send">
  <div class="wrap">
    <div class="reply-head">
      <div>
        <div class="eyebrow">回批 · HOMELAND SOURCING</div>
        <h2 class="sec">Taste of Minnan, sent from Fujian.</h2>
      </div>
      <p class="sec-lead">For a hundred years, letters went home across the sea and a 回批 came back in return. Today we source authentic southern Fujian flavors — from fragrant Anxi tea gifts and flaky tea pastries to scheduled batches of savory bah-tsàng (肉粽) and crisp ngóo-hiang (五香) — packed in Fujian with a handwritten red card.</p>
    </div>
    ${envelopeRow(featuredFood)}
    <div class="reply-services">
      <p><strong>Also from the home side:</strong> custom hometown food requests, reading old qiaopi letters, and tracing your ancestral village.</p>
      <div class="reply-links">${services().map((s) => `<a href="/shop/${s.key}/"><span>${s.zh}</span>${esc(s.name)} · ${esc(s.priceLabel)}</a>`).join('')}</div>
    </div>
    <a class="text-link" href="/shop/">See all Fujian tea, pastries &amp; specialty batches →</a>
  </div>
</section>`;
}

/* Short block for section pages (taste, letters, roots, ports). */
export function shopTeaser(keys, { heading, zi, text }) {
  const list = keys.map((k) => ITEMS.find((i) => i.key === k)).filter(Boolean);
  return `<div class="page-section">
      <h2><span class="zi">${zi}</span>${heading}</h2>
      ${text ? `<p>${text}</p>` : ''}
      ${envelopeRow(list)}
    </div>`;
}

/* ---------------------------------------------------------------- /shop/ */
export function shopIndex({ css }) {
  const chilled = freshItems();
  const regularBoxes = shelfBoxes();
  const main = `${glyphHero({
    glyph: '寄',
    title: 'The reply from home',
    sub: '回批 · Minnan tea gifts, tea pastries & specialty food sourcing.',
    lead: 'Sourced directly in Quanzhou, Xiamen and Zhangzhou. Shelf-stable tea gifts and pastries ship year-round; savory bah-tsàng and ngóo-hiang travel in chilled flight batches.',
    tone: 'brick',
  })}
<div class="page-body">
  <div class="wrap">
    ${chilled.length ? `<div class="page-section">
      <h2><span class="zi">冷鮮</span>Signature Savory Specialties · 肉粽與五香專班</h2>
      <p>Vacuum-sealed, chilled and dispatched around direct flight schedules (such as Fujian–Manila same-day air channels) so cooked hometown delicacies arrive fresh.</p>
      ${envelopeRow(chilled)}
      <p class="fine-note">Subject to flight cutoff times, cold-chain packing and destination customs rules. <a href="/shop/policy/">How chilled flight batches work</a>.</p>
    </div>` : ''}
    <div class="page-section">
      <h2><span class="zi">茶禮</span>Tea Gifts &amp; Traditional Pastries · 茶禮與茶點</h2>
      <p>Sealed, shelf-stable Fujian tea gifts and classic tea pastries packed with a handwritten red card. Shipping to Singapore, Malaysia and the Philippines is included; ask first for other destinations.</p>
      ${envelopeRow(regularBoxes)}
      <p class="fine-note">Shelf-stable items travel via standard international parcel in 7–12 days. <a href="/shop/policy/">Shipping, cold-chain and refunds</a>.</p>
    </div>
    <div class="page-section">
      <h2><span class="zi">家事</span>Custom Sourcing &amp; Heritage Services</h2>
      <p>Looking for a specific old bakery in Fujian, or need help reading old family letters and tracing your ancestral village?</p>
      ${envelopeRow(services())}
    </div>
    <div class="page-section">
      <h2><span class="zi">怎樣買</span>How sourcing &amp; ordering works</h2>
      <ol class="steps">
        <li><b>Submit a request</b><span>Choose an item or tell us the dish/tea you want. No payment yet.</span></li>
        <li><b>We confirm batch &amp; transit within ${SHOP.replyWithin}</b><span>We confirm flight cutoff or parcel schedule, destination rules, your red-card message, and total quote on WhatsApp, WeChat or email.</span></li>
        <li><b>Pay via PayPal or agreed method</b><span>Once confirmed, complete payment securely before sourcing and packing begin.</span></li>
        <li><b>Freshly sourced, packed &amp; dispatched</b><span>You receive packing photos and tracking or flight pickup details on dispatch day.</span></li>
      </ol>
      ${peopleLinks({ text: 'Hello minnan.org, I would like to source: ' })}
    </div>
  </div>
</div>`;
  return page('/shop/', {
    title: '回批 · Minnan Food Sourcing, Bah-tsàng, Ngóo-hiang & Fujian Tea Gifts | minnan.org',
    description: 'Authentic southern Fujian sourcing: Anxi tea gifts, traditional tea pastries, and scheduled chilled batches of savory bah-tsàng (肉粽) and ngóo-hiang (五香), plus qiaopi readings and village tracing.',
    current: 'shop',
    css,
    main,
  });
}

/* --------------------------------------------------------- /shop/<item>/ */
function orderForm(it) {
  const isFood = isFoodItem(it);
  const isFresh = isFreshItem(it);
  const countries = isFresh ? ['Philippines (Manila / Direct Air)', ...SHOP.boxCountries.filter((c) => c !== 'Philippines'), ...SHOP.askCountries] : [...SHOP.boxCountries, ...SHOP.askCountries];
  const waText = `Hello minnan.org, I would like to order: ${it.name} (${it.zh}).`;
  if (it.status === 'paused') {
    return '<div class="order-card"><p>Pre-orders for the New Year box are paused. We are not accepting new requests at the moment.</p></div>';
  }
  if (it.status === 'soon') {
    return `<div class="order-card"><p>Not open for this batch yet. Subscribe to the weekly letter and you will hear first when slots open.</p><a class="text-link" href="#subscribe">Subscribe</a></div>`;
  }
  return `<form class="order-card" action="/api/order" method="post" data-order>
      <input type="hidden" name="item" value="${it.key}">
      <h2>${isFood ? (isFresh ? 'Reserve a batch slot' : 'Send an order request') : 'Ask for a service'}</h2>
      <p class="order-sub">No payment now. We reply within ${SHOP.replyWithin} to confirm ${isFresh ? 'the next flight cutoff, cold-chain packing & customs feasibility' : 'stock, delivery window & your red card'}, then send a payment link.</p>
      <div class="field-row">
        ${isFood ? `<label class="field narrow"><span>${isFresh ? 'Packs / Sets' : 'Boxes'}</span><select name="qty">${[1, 2, 3, 4, 5, 6, 8, 10].map((n) => `<option>${n}</option>`).join('')}</select></label>` : ''}
        <label class="field"><span>${isFood ? 'Destination' : 'Where you live'}</span><select name="country" required>
          <option value="">Choose destination</option>
          ${countries.map((c) => `<option>${c}</option>`).join('')}
        </select></label>
      </div>
      <label class="field"><span>Your name</span><input name="name" autocomplete="name" required maxlength="80"></label>
      <label class="field"><span>Email</span><input type="email" name="email" autocomplete="email" required maxlength="120"><small>Order confirmation and payment link go here.</small></label>
      <label class="field"><span>WhatsApp or WeChat <em>(recommended)</em></span><input name="im" maxlength="80" placeholder="+63 917 123 4567, +65 9123 4567, or WeChat ID"></label>
      ${isFood
        ? `<label class="field"><span>${isFresh ? 'Flavor preferences, delivery city & red-card note' : 'Your message for the red card <em>(optional)</em>'}</span><textarea name="message" rows="3" maxlength="300" placeholder="${isFresh ? 'e.g. Metro Manila delivery. 2 packs Quanzhou bah-tsàng + 2 packs ngóo-hiang. Red card: For Mama & Papa.' : 'e.g. Happy 80th birthday, Ama. From all of us in Manila.'}"></textarea><small>${isFresh ? 'Tell us your city/district so we can confirm same-day flight handover or cold-chain delivery.' : 'We write your message by hand in Chinese on a red card.'}</small></label>`
        : `<label class="field"><span>What are you looking for?</span><textarea name="message" rows="4" maxlength="1200" required placeholder="${it.key === 'read-a-letter' ? 'e.g. Three letters from my great-grandfather in Manila to Jinjiang, around 1930. Two pages each.' : it.key === 'find-our-village' ? 'e.g. Surname Tan (陳). Grandfather came to Penang in 1948. His tombstone says 南安.' : 'e.g. Looking for traditional peanut candy, mung bean cakes or specific Quanzhou/Xiamen snacks sent to Manila.'}"></textarea><small>We confirm availability, transit method and exact quote before you pay.</small></label>`}
      <label class="hp" aria-hidden="true">Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label>
      <button type="submit">${isFood ? (isFresh ? 'Request flight-batch quote' : 'Send order request') : 'Send inquiry'}</button>
      <p class="order-status" role="status" aria-live="polite"></p>
      ${it.paypal ? `<p class="order-alt">Already confirmed? <a href="${esc(it.paypal)}" target="_blank" rel="noopener">Pay with PayPal · ${esc(it.priceLabel)}</a></p>` : ''}
      ${contact().any ? `<div class="order-alt"><span>Prefer to chat first?</span>${peopleLinks({ text: waText, cls: 'im-links small' })}</div>` : ''}
    </form>`;
}

export function itemPage(it, { css }) {
  const isFood = isFoodItem(it);
  const isFresh = isFreshItem(it);
  const others = ITEMS.filter((o) => o.key !== it.key && isFoodItem(o) === isFood);
  const main = `<section class="item-top">
  <div class="wrap item-grid">
    <div class="item-visual">
      ${envelope(it, { link: false, big: true })}
    </div>
    <div class="item-copy">
      <p class="crumb"><a href="/shop/">回批 · The reply from home</a></p>
      <h1>${esc(it.name)}</h1>
      <p class="item-zh">${it.zh}${it.poj ? ` · <i>${esc(it.poj)}</i>` : ''}</p>
      <p class="item-price">${esc(it.priceLabel)}${STATUS[it.status] ? ` <span class="badge">${STATUS[it.status]}</span>` : ''}</p>
      <p class="item-price-note">${esc(it.priceNote)}</p>
      ${it.preorder ? `<p class="item-preorder">${esc(it.preorder)}</p>` : ''}
      <p class="item-lead">${esc(it.lead)}</p>
      ${it.contents ? `<h2 class="mini">${isFresh ? 'What is included' : 'In the box'}</h2><ul class="contents">${it.contents.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>` : ''}
      <dl class="facts">${it.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
    </div>
  </div>
</section>
<div class="page-body">
  <div class="wrap item-lower">
    <div class="item-story">
      <h2><span class="zi">${isFood ? '風味' : '做法'}</span>${isFood ? 'Story & preparation' : 'How it works'}</h2>
      <p>${esc(it.story)}</p>
      ${it.steps ? `<ol class="steps">${it.steps.map(([b, s]) => `<li><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ol>` : ''}
      ${isFresh
        ? `<p class="fine-note">Prepared fresh in southern Fujian, vacuum-sealed and chilled for coordinated direct-flight batches. Subject to destination customs rules. <a href="/shop/policy/">Cold-chain &amp; customs policy</a>.</p>`
        : isFood
          ? `<p class="fine-note">Sealed, shelf-stable Fujian tea and pastries packed for personal family gifting. <a href="/shop/policy/">Shipping, customs and refunds</a>.</p>`
          : `<p class="fine-note">We confirm feasibility and exact cost before you pay. <a href="/shop/policy/">Policy &amp; refunds</a>.</p>`}
      ${it.word ? `<p class="fine-note">Where the word <i>${esc(it.word)}</i> comes from: <a href="/tongue/#wordbook">the wordbook</a>.</p>` : ''}
    </div>
    ${orderForm(it)}
  </div>
  ${others.length ? `<div class="wrap"><div class="page-section"><h2><span class="zi">也可以</span>Also ${isFood ? 'from southern Fujian' : 'from the home side'}</h2>${`<div class="env-grid">${others.map((o) => envelope(o)).join('')}</div>`}</div></div>` : ''}
</div>`;
  return page(`/shop/${it.key}/`, {
    title: `${it.name} · ${it.zh} — ${it.priceLabel} | minnan.org`,
    description: it.lead,
    current: 'shop',
    css,
    main,
    jsonld: {
      '@context': 'https://schema.org',
      '@type': isFood ? 'Product' : 'Service',
      name: `${it.name} (${it.zh})`,
      description: it.lead,
      url: `${SITE.url}/shop/${it.key}/`,
      ...(it.status === 'paused'
        ? (isFood ? { brand: { '@type': 'Brand', name: 'minnan.org' } } : {})
        : isFood
        ? {
            brand: { '@type': 'Brand', name: 'minnan.org' },
            offers: {
              '@type': 'Offer',
              price: String(it.price),
              priceCurrency: SHOP.currency,
              itemCondition: 'https://schema.org/NewCondition',
              availability: it.status === 'preorder' || it.status === 'batch' ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock',
              url: `${SITE.url}/shop/${it.key}/`,
              seller: { '@type': 'Organization', name: 'minnan.org' },
            },
          }
        : {
            provider: { '@type': 'Organization', name: 'minnan.org', url: SITE.url },
            offers: { '@type': 'Offer', price: String(it.price), priceCurrency: SHOP.currency },
          }),
    },
  });
}

/* ------------------------------------------------------------ /shop/policy/ */
export function policyPage({ css }) {
  const main = `${glyphHero({ glyph: '信', title: 'Shipping, cold-chain & customs policy', sub: 'How tea gifts, pastries and chilled specialties travel from Fujian.', tone: 'ink' })}
<div class="page-body">
  <div class="wrap measure">
    <div class="page-section">
      <h2><span class="zi">兩條線</span>Two transit channels</h2>
      <p><strong>1. Shelf-stable tea gifts &amp; dry tea pastries (Regular parcel):</strong> Anxi oolong tea, roasted Fujian teas, peanut brittle, mung-bean cakes and sealed dry biscuits travel via standard international parcel to Singapore, Malaysia, the Philippines and beyond (typically 7–12 days).</p>
      <p><strong>2. Savory bah-tsàng, ngóo-hiang &amp; chilled delicacies (Scheduled flight batches):</strong> Cooked and meat-containing specialties are freshly sourced in Quanzhou or Xiamen, vacuum-sealed, chilled with ice packs in insulated foam boxes, and dispatched around direct flight schedules (such as Fujian–Philippines express air channels).</p>
    </div>
    <div class="page-section">
      <h2><span class="zi">海關</span>Customs &amp; quarantine disclaimer</h2>
      <p>All items are sourced in small quantities for personal family consumption, not commercial resale. Import rules for meat, egg and cooked food products vary by country and airport inspection. Before confirming any chilled or meat-containing order, we review current route feasibility with you; however, final clearance remains subject to destination customs and agricultural quarantine authorities.</p>
    </div>
    <div class="page-section">
      <h2><span class="zi">保鮮</span>Storage &amp; reheating</h2>
      <p>Chilled bah-tsàng and ngóo-hiang must be refrigerated or frozen immediately upon arrival. Steam bah-tsàng thoroughly for 15–20 minutes, and pan-fry or air-fry ngóo-hiang until golden and crisp before serving.</p>
    </div>
    <div class="page-section">
      <h2><span class="zi">退款</span>Refunds &amp; adjustments</h2>
      <ul class="plain">
        <li><strong>Before sourcing/dispatch:</strong> full refund if cancelled before fresh batch preparation or parcel dispatch.</li>
        <li><strong>Arrived damaged in standard parcel:</strong> send clear photos within 48 hours of receipt for replacement or refund.</li>
        <li><strong>Chilled flight-batch delays:</strong> if a flight delay caused by our logistics partner spoils the batch before handover, we re-send on the next batch or refund in full.</li>
        <li><strong>Custom sourcing &amp; readings:</strong> if we cannot locate the requested item or read the letter, we inform you before payment or refund in full.</li>
      </ul>
    </div>
    <div class="page-section">
      <h2><span class="zi">付款</span>Payment &amp; privacy</h2>
      <p>Payment is arranged after order confirmation via PayPal link or agreed transfer method. Your address, phone number and message are used strictly for sourcing, customs coordination and delivery.</p>
      ${peopleLinks({ text: 'Hello minnan.org, I have a question about Fujian food sourcing: ' })}
    </div>
  </div>
</div>`;
  return page('/shop/policy/', { title: 'Shipping, cold-chain & customs policy | minnan.org', description: 'How minnan.org handles Fujian tea gifts, pastries, chilled bah-tsàng and ngóo-hiang flight batches, customs and refunds.', current: 'shop', css, main });
}

/* --------------------------------------------------------------- /contact/ */
export function contactPage({ css }) {
  const c = contact();
  const main = `${glyphHero({ glyph: '問', title: 'Talk to us', sub: 'A person answers, usually within a day.', lead: 'Questions about Fujian tea gifts, pastries, scheduled bah-tsàng/ngóo-hiang batches, or your family’s Hokkien roots. Write in English or 中文.', tone: 'ink' })}
<div class="page-body">
  <div class="wrap measure">
    <div class="page-section">
      <h2><span class="zi">傳話</span>Message us</h2>
      ${peopleLinks({ text: 'Hello minnan.org, ' }) || '<p class="empty-note">Contact details are being set up. Use the 問 button at the bottom of the page in the meantime.</p>'}
      ${c.email ? `<p>Email: <a class="text-link" style="margin:0" href="mailto:${esc(c.email)}">${esc(c.email)}</a></p>` : ''}
    </div>
    ${c.wechat ? `<div class="page-section" id="wechat">
      <h2><span class="zi">微信</span>WeChat</h2>
      <p>Add us by WeChat ID: <strong class="copyable">${esc(c.wechat)}</strong> <button class="copy-btn" type="button" data-copy="${esc(c.wechat)}">Copy</button></p>
      ${c.wechatQr ? `<img class="wx-qr" src="${esc(c.wechatQr)}" alt="WeChat QR code for minnan.org" width="220" height="220" loading="lazy">` : ''}
    </div>` : ''}
    <div class="page-section">
      <h2><span class="zi">即問</span>Quick questions</h2>
      <p>The 問 button at the bottom right answers questions about Hokkien words, dishes, tea gifts and shipping schedules at any hour. For batch bookings and custom sourcing, a person replies.</p>
    </div>
  </div>
</div>`;
  return page('/contact/', { title: 'Contact | minnan.org', description: 'Reach minnan.org on WhatsApp, WeChat, Messenger or email.', css, main });
}
