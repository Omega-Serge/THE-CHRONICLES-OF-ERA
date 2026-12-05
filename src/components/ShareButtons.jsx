import { Share2, Facebook, Twitter, Instagram } from "lucide-react";

function ShareButtons() {
  const url = window.location.href;
  const text = "Check out my art on ERA Canvas!";

  const socials = [
    {
      name: "Facebook",
      icon: Facebook,
      link: "https://www.facebook.com/sharer/sharer.php?u=" + encodeURIComponent(url),
    },
    {
      name: "Twitter",
      icon: Twitter,
      link:
        "https://twitter.com/intent/tweet?text=" +
        encodeURIComponent(text) +
        "&url=" +
        encodeURIComponent(url),
    },
    {
      name: "Instagram",
      icon: Instagram,
      link: "https://www.instagram.com/",
    },
  ];

  async function handleShare() {
    if (navigator.share) {
      try {
        await navigator.share({ title: "ERA Canvas", text, url });
      } catch (error) {
        return;
      }
    } else {
      await navigator.clipboard.writeText(url);
      alert("Link copied!");
    }
  }

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={handleShare}
        className="flex items-center gap-2 rounded-full border border-line bg-card px-4 py-2 text-xs font-bold"
      >
        <Share2 size={14} />
        Share
      </button>
      {socials.map(({ name, icon: Icon, link }) => (
        <a
          key={name}
          href={link}
          target="_blank"
          rel="noreferrer"
          title={name}
          className="flex h-9 w-9 items-center justify-center rounded-full border border-line bg-card"
        >
          <Icon size={14} />
        </a>
      ))}
    </div>
  );
}

export default ShareButtons;
