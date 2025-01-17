import React, { useEffect } from "react";

const InstagramWidget = () => {
  useEffect(() => {
    const scriptId = "EmbedSocialHashtagScript";

    if (!document.getElementById(scriptId)) {
      const script = document.createElement("script");
      script.id = scriptId;
      script.src = "https://embedsocial.com/cdn/ht.js";
      script.async = true;
      document.head.appendChild(script);
    }
  }, []);

  return (
    <div className="embedsocial-hashtag widgetBox" data-ref="ff788929cf19a2c0a28839e5a1af969a386234aa">
      <a
        className="feed-powered-by-es feed-powered-by-es-feed-img es-widget-branding"
        href="https://embedsocial.com/social-media-aggregator/"
        target="_blank"
        rel="noopener noreferrer"
        title="Instagram widget"
      >
        <img
          src="https://embedsocial.com/cdn/icon/embedsocial-logo.webp"
          alt="EmbedSocial"
        />
        <div className="es-widget-branding-text">Widget built with EmbedSocial</div>
      </a>
    </div>
  );
};

export default InstagramWidget;