export const APP_EVENTS = Object.freeze({ import: 'import', export: 'export' });

const editor = 'https://md2pdf.marcopontili.com/';

// Print preparation changes both location and document.title. Never read either
// for tracking, including on a reload of a temporary print URL.
function send(event) {
  try {
    if (
      window.location.origin !== new URL(editor).origin ||
      navigator.doNotTrack === '1' ||
      window.doNotTrack === '1' ||
      navigator.globalPrivacyControl ||
      navigator.onLine === false
    ) return;

    const body = new URLSearchParams({
      idsite: '4', rec: '1', apiv: '1', url: editor,
      action_name: 'Markdown to PDF', ...event,
    });
    void fetch('https://mt.marcopontili.com/m/', {
      method: 'POST', mode: 'no-cors', credentials: 'omit',
      referrerPolicy: 'no-referrer', keepalive: true, body,
    }).catch(() => {});
  } catch {
    // A blocked tracker must not interrupt editing or printing.
  }
}

export const trackEditorView = () => send();

export function trackAppEvent(name) {
  if (Object.values(APP_EVENTS).includes(name)) send({ e_c: 'App', e_a: name });
}

export function trackSkill(skill, outcome) {
  if (!['import', 'preflight', 'export'].includes(skill)) return;
  if (!['success', 'failure', 'pending', 'dialog'].includes(outcome)) return;
  send({ e_c: 'Skill', e_a: skill, e_n: outcome });
}
