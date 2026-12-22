// Shared settings for the embeddable dosha quiz widget.
//
// The widget itself is served from /embed/dosha-quiz (a plain HTML page with
// inline CSS and JS, no React bundle) so it loads fast inside other sites.
// /dosha-quiz-widget explains it and hands out the copy-paste code below.

export const SITE_ORIGIN = "https://www.doshaflow.com"
export const WIDGET_PATH = "/embed/dosha-quiz"
export const WIDGET_INFO_PATH = "/dosha-quiz-widget"

/** Tags every click that starts inside or under the widget. */
export const WIDGET_UTM = "utm_source=quiz-widget&utm_medium=embed"

/** postMessage type the widget uses to report its height to the host page. */
export const HEIGHT_MESSAGE = "doshaflow-quiz-height"

/** Initial iframe height; the optional script then sizes it to fit. */
export const DEFAULT_HEIGHT = 640

/**
 * The code a site owner pastes into their page. The credit link sits in the
 * host page's own HTML (not inside the iframe) and uses the brand name as its
 * text, so it is a plain, visible attribution link.
 */
export function embedCode(origin: string = SITE_ORIGIN) {
  return `<!-- Free dosha quiz by DoshaFlow. Free to use; please keep the credit link. -->
<div style="max-width:620px;margin:0 auto;">
  <iframe id="doshaflow-quiz" src="${origin}${WIDGET_PATH}" title="Free dosha quiz by DoshaFlow" loading="lazy" style="width:100%;height:${DEFAULT_HEIGHT}px;border:0;border-radius:16px;"></iframe>
  <p style="font-size:13px;text-align:center;margin:8px 0 0;">Dosha quiz by <a href="${origin}/quiz?${WIDGET_UTM.replace(/&/g, "&amp;")}">DoshaFlow</a></p>
</div>
<script>
window.addEventListener("message", function (e) {
  if (e.origin !== "${origin}" || !e.data || e.data.type !== "${HEIGHT_MESSAGE}") return;
  var f = document.getElementById("doshaflow-quiz");
  if (f) f.style.height = Math.min(Math.max(e.data.height, 400), 3000) + "px";
});
</script>`
}
