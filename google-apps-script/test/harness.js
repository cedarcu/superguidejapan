// Minimal fake of the Apps Script runtime so Code.gs can be exercised locally.
const fs = require('fs');

function makeSheet(name) {
  const rows = [];
  return {
    name, rows,
    appendRow: r => rows.push(r),
    getLastRow: () => rows.length,
    setFrozenRows(){}, 
    getRange(r, c, nr = 1, nc = 1) {
      return {
        setValues(v) { for (let i=0;i<v.length;i++) rows[r-1+i] = v[i].slice(); return this; },
        getValues() {
          const out = [];
          for (let i = 0; i < nr; i++) out.push((rows[r-1+i] || []).slice(c-1, c-1+nc));
          return out;
        },
        setFontWeight(){return this;}, setBackground(){return this;}, createFilter(){return this;}
      };
    }
  };
}

function makeEnv({ quota = 100 } = {}) {
  const sheets = {};
  const sent = [];
  const env = {
    console,
    SpreadsheetApp: {
      getActiveSpreadsheet: () => ({
        getSheetByName: n => sheets[n] || null,
        insertSheet: n => (sheets[n] = makeSheet(n)),
        getUrl: () => 'https://docs.google.com/spreadsheets/d/FAKE',
        toast: () => {}
      })
    },
    MailApp: {
      sendEmail: o => { if (quota <= 0) throw new Error('Service invoked too many times'); quota--; sent.push(o); },
      getRemainingDailyQuota: () => quota
    },
    ContentService: {
      MimeType: { JSON: 'json' },
      createTextOutput: t => ({ _t: t, setMimeType() { return this; }, getContent() { return this._t; } })
    },
    LockService: { getScriptLock: () => ({ waitLock(){}, releaseLock(){} }) }
  };
  env.__sheets = sheets; env.__sent = sent;
  env.__quota = () => quota;
  return env;
}

function load(env) {
  const vm = require('vm');
  const ctx = vm.createContext(env);
  vm.runInContext(fs.readFileSync(require('path').join(__dirname, '..', 'Code.gs'), 'utf8'), ctx);
  return ctx;
}
module.exports = { makeEnv, load };
