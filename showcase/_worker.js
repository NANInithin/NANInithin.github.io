export default {
  fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === "agentmilieu.naninithin.me") {
      const showcase = new URL("https://build.naninithin.me/agentmilieu/");
      showcase.search = url.search;
      return Response.redirect(showcase, 308);
    }

    return env.ASSETS.fetch(request);
  },
};
