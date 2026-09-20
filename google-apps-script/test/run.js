// Runs Code.gs against a stubbed Apps Script runtime.
// Usage:  node google-apps-script/test/run.js
process.chdir(require('path').join(__dirname, '..', '..'));
const { makeEnv, load } = require('./harness.js');
let pass = 0, fail = 0;
const ok = (c, m) => { c ? pass++ : (fail++, console.log('  ✗ ' + m)); if (c) console.log('  ✓ ' + m); };
const post = (ctx, body) => JSON.parse(ctx.doPost({ postData: { contents: JSON.stringify(body) } }).getContent());

const LIVE = { origin: 'https://superguidejapan.com' };

console.log('\n1. Consultation submission');
{
  const env = makeEnv(); const ctx = load(env);
  const r = post(ctx, { ...LIVE, form:'consultation', name:'Aarav', email:'a@example.com',
    phone:'090', visa_status:'Student', service:'Certified Translation',
    message:'Please translate my certificate.', lang:'ne', page:'/services.html' });
  ok(r.ok === true, 'returns ok');
  const s = env.__sheets['Consultations'];
  ok(s && s.rows.length === 2, 'header + 1 row written');
  ok(s.rows[0][0] === 'Timestamp' && s.rows[0][6] === 'Message', 'headers correct');
  ok(s.rows[1][1] === 'Aarav' && s.rows[1][5] === 'Certified Translation', 'fields mapped to right columns');
  ok(s.rows[1][9] === 'New', 'Status defaults to New');
  ok(env.__sent.length === 2, 'owner notification + auto-reply sent');
  const reply = env.__sent.find(m => m.to === 'a@example.com');
  ok(!!reply, 'auto-reply addressed to the visitor');
  ok(/तपाईंको अनुरोध प्राप्त भयो/.test(reply.subject), 'auto-reply is in Nepali (lang=ne)');
  const notif = env.__sent.find(m => m.to === 'superguidejapan@gmail.com');
  ok(notif.replyTo === 'a@example.com', 'Reply-To on notification is the visitor');
}

console.log('\n2. Newsletter submission, Japanese');
{
  const env = makeEnv(); const ctx = load(env);
  const r = post(ctx, { ...LIVE, form:'newsletter', email:'j@example.com', lang:'ja', page:'/' });
  ok(r.ok === true, 'returns ok');
  ok(env.__sheets['Newsletter'].rows.length === 2, 'row written to Newsletter sheet');
  const reply = env.__sent.find(m => m.to === 'j@example.com');
  ok(/日本到着チェックリスト/.test(reply.subject), 'auto-reply is in Japanese');
}

console.log('\n3. Validation and abuse');
{
  const env = makeEnv(); const ctx = load(env);
  ok(post(ctx, { ...LIVE, form:'consultation', email:'not-an-email', message:'x' }).error === 'invalid_email', 'rejects bad email');
  ok(post(ctx, { ...LIVE, form:'consultation', email:'a@b.co' }).error === 'missing_message', 'rejects empty message');
  ok(post(ctx, { ...LIVE, _gotcha:'bot', form:'newsletter', email:'bot@x.com' }).ok === true, 'honeypot returns ok');
  ok(!env.__sheets['Newsletter'] || env.__sheets['Newsletter'].rows.length < 2, 'honeypot wrote no row');
  ok(post(ctx, { origin:'https://evil.example', form:'newsletter', email:'a@b.co' }).error === 'origin_not_allowed', 'rejects foreign origin');
  ok(env.__sent.length === 0, 'no email sent for any rejected submission');
}

console.log('\n4. Duplicate guard (double-clicked submit)');
{
  const env = makeEnv(); const ctx = load(env);
  const body = { ...LIVE, form:'consultation', email:'d@example.com', message:'hi', name:'D' };
  post(ctx, body);
  const second = post(ctx, body);
  ok(second.duplicate === true, 'second identical submission flagged duplicate');
  ok(env.__sheets['Consultations'].rows.length === 2, 'only one row written');
  ok(env.__sent.length === 2, 'no duplicate emails');
}

console.log('\n5. Gmail quota exhausted — the lead must still survive');
{
  const env = makeEnv({ quota: 0 }); const ctx = load(env);
  const r = post(ctx, { ...LIVE, form:'consultation', email:'q@example.com', message:'urgent', name:'Q' });
  ok(r.ok === true, 'visitor still sees success (no false error)');
  ok(env.__sheets['Consultations'].rows.length === 2, 'row saved despite no email quota');
  ok(env.__sent.length === 0, 'no emails sent');
  ok(!!env.__sheets['Errors'], 'failure logged to Errors sheet');
}

console.log('\n6. Low quota — owner notification yields to the auto-reply');
{
  const env = makeEnv({ quota: 5 }); const ctx = load(env);
  post(ctx, { ...LIVE, form:'consultation', email:'low@example.com', message:'hi', name:'L' });
  ok(env.__sent.length === 1, 'only one email sent');
  ok(env.__sent[0].to === 'low@example.com', 'the one sent is the visitor auto-reply');
}

console.log('\n7. Digest mode');
{
  const env = makeEnv(); const ctx = load(env);
  ctx.CONFIG.notifyMode = 'digest';
  post(ctx, { ...LIVE, form:'consultation', email:'x@example.com', message:'m1', name:'X', service:'Visa' });
  post(ctx, { ...LIVE, form:'newsletter', email:'y@example.com', lang:'hi' });
  ok(env.__sent.length === 2, 'digest mode sends only auto-replies per submission');
  ok(!env.__sent.some(m => m.to === 'superguidejapan@gmail.com'), 'no per-submission owner email');
  ctx.sendDailyDigest();
  const d = env.__sent[env.__sent.length - 1];
  ok(d.to === 'superguidejapan@gmail.com', 'digest goes to the owner');
  ok(/1 request\(s\), 1 signup\(s\)/.test(d.subject), 'digest subject counts both');
  ok(/x@example\.com/.test(d.htmlBody) && /y@example\.com/.test(d.htmlBody), 'digest lists both entries');
}

console.log('\n8. Health check');
{
  const env = makeEnv(); const ctx = load(env);
  ok(JSON.parse(ctx.doGet().getContent()).ok === true, 'doGet returns ok');
}

console.log('\n' + (fail ? `FAILED: ${fail}` : `ALL PASSED (${pass} assertions)`));
process.exit(fail ? 1 : 0);
