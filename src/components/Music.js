"use client";

import { useEffect, useImperativeHandle, useRef, useState } from "react";
import Icon from "./Icons";

// Background music: "Moh Moh Ke Dhaage" (flute version), looped, streamed from YouTube's own player.
// Browsers only allow sound after a tap, so it starts with the tap that opens the invitation.
// The round button at the top right turns it off and on.
const VIDEO = "7k7fDGeG7JU";

function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  window.__ytApi ??= new Promise((resolve) => {
    window.onYouTubeIframeAPIReady = () => resolve(window.YT);
    const s = document.createElement("script");
    s.src = "https://www.youtube.com/iframe_api";
    document.head.appendChild(s);
  });
  return window.__ytApi;
}

export default function Music({ ref }) {
  const holder = useRef(null);
  const player = useRef(null); // set once the player is ready
  const want = useRef(false); // the guest wants music (kept while the page is in the background)
  const [on, setOn] = useState(false);

  const play = () => {
    want.current = true;
    player.current?.playVideo();
  };
  const stop = () => {
    want.current = false;
    player.current?.pauseVideo();
    setOn(false); // a player still buffering reports no pause of its own
  };
  useImperativeHandle(ref, () => ({ play }), []);

  useEffect(() => {
    let gone = false;
    let yt = null;
    const box = holder.current;
    loadApi().then((YT) => {
      if (gone) return;
      const el = box.appendChild(document.createElement("div"));
      yt = new YT.Player(el, {
        width: 200,
        height: 200,
        videoId: VIDEO,
        // YouTube loops a single video only when it is also its own playlist
        playerVars: { loop: 1, playlist: VIDEO, controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
        events: {
          onReady: () => {
            if (gone) return;
            yt.getIframe().tabIndex = -1;
            player.current = yt;
            if (want.current) yt.playVideo();
          },
          onStateChange: ({ data }) => {
            // ended and buffering happen between loops: the button stays "on"
            if (data === YT.PlayerState.PLAYING) setOn(want.current);
            else if (data === YT.PlayerState.PAUSED || data === YT.PlayerState.UNSTARTED) setOn(false);
          },
          onError: () => setOn(false),
        },
      });
    });
    // quiet while the guest is in another app or tab
    const onVisibility = () => {
      if (document.hidden) player.current?.pauseVideo();
      else if (want.current) player.current?.playVideo();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      gone = true;
      document.removeEventListener("visibilitychange", onVisibility);
      player.current = null;
      yt?.destroy?.();
      box.replaceChildren();
    };
  }, []);

  return (
    <>
      <div ref={holder} aria-hidden className="pointer-events-none fixed bottom-0 left-0 z-0 h-[200px] w-[200px] overflow-hidden opacity-0" />
      <div className="pointer-events-none fixed inset-x-0 top-[max(10px,env(safe-area-inset-top))] z-40 mx-auto flex max-w-[480px] justify-end px-2.5">
        <button
          type="button"
          onClick={on ? stop : play}
          aria-label={on ? "Turn music off" : "Turn music on"}
          className="pointer-events-auto grid h-10 w-10 place-items-center rounded-full bg-maroon/85 text-gold-soft shadow-[0_6px_14px_-6px_rgba(20,2,3,0.8)] ring-1 ring-gold/70"
        >
          <Icon name={on ? "sound" : "muted"} className="h-[18px] w-[18px]" />
        </button>
      </div>
    </>
  );
}
