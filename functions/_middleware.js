// Runs only on the Cloudflare Pages copy of this repo (defensivepedal-com.pages.dev), never on the Worker
// that serves defensivepedal.tech: scripts/ and functions/ are in .assetsignore. It forwards every request
// to the real site, so the duplicate host drops out of search indexes.
export const onRequest = ({ request }) => {
  const url = new URL(request.url);
  return Response.redirect(`https://defensivepedal.tech${url.pathname}${url.search}`, 301);
};
