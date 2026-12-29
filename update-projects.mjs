import { readFileSync, writeFileSync, copyFileSync } from 'node:fs';

const card = (status, title, a, aText, b, bText, steps, extra = '') =>
  `<article class="case"><em>${status}</em><h3>${title}</h3><p><b>${a}:</b> ${aText}</p><p><b>${b}:</b> ${bText}</p><ol>${steps.map(s => `<li>${s}</li>`).join('')}</ol><button type="button" class="run">Run the flow</button>${extra}</article>`;

const cases = `<div class="cases">
${card('In development', 'PayTrace: did that payment really go through?', 'The problem', 'a gateway fails or a confirmation arrives late, and someone hits “pay” again.', 'What I’m building', 'a reconciliation project that explores how to handle repeat requests safely and trace what happened to each payment.', ['Request', 'Idempotency check', 'Gateway', 'Reconcile'], ' <a class="button" href="https://github.com/NupurDesai/PayTrace" target="_blank" rel="noreferrer">View source</a>')}
${card('At work', 'The morning check that runs itself', 'The problem', 'processes need checking at the start of each day and week, across groups and regions.', 'What it does', 'a scheduled run does those checks, so the routine no longer depends on someone doing it by hand.', ['Autosys', 'Python', 'Process checks', 'Result'])}
${card('Project', 'TIBCO monitor: one window into the system', 'The question', 'what’s the state of this environment and its applications?', 'What it does', 'a Flask web page that brings that information together where you can see it.', ['Browser', 'Flask', 'TIBCO', 'Status'])}
${card('Experiment', 'RAG assistant: look it up before answering', 'The problem', 'an AI can sound sure while knowing nothing about your documents.', 'What it does', 'it finds the relevant parts first, then uses them to ground its answer.', ['Question', 'Retrieve', 'Context', 'Answer'])}
</div>`;

const html = readFileSync('index.html', 'utf8');
const old = /<div class="cases">[\s\S]*?<\/div>(?=\s*<\/section>)/;
if (!old.test(html)) {
  console.log('Projects section not found. Nothing was changed.');
} else {
  copyFileSync('index.html', 'index.backup.html');
  writeFileSync('index.html', html.replace(old, () => cases));
  console.log('Projects updated. Your old page is saved as index.backup.html');
}
