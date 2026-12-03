export function renderTextWithLinks(text) {
  if (!text) return null;

  const linkRegex =
    /((?:https?:\/\/|www\.)[^\s<]+|(?:[a-z0-9-]+\.)+(?:com|in|org|net|edu|co|io|ai|me|gov)\/[^\s<]+|(?:forms\.gle|bit\.ly|tinyurl\.com|rb\.gy|cutt\.ly)\/[^\s<]+)/gi;

  const parts = text.split(linkRegex);

  return (
    <span style={{ color: "#ffffff" }}>
      {parts.map((part, index) => {
        if (!part) return null;

        linkRegex.lastIndex = 0;
        if (linkRegex.test(part)) {
          const cleanText = part.replace(/[.,;:!?]+$/, "");
          const trailing = part.slice(cleanText.length);

          const href = /^https?:\/\//i.test(cleanText)
            ? cleanText
            : `https://${cleanText}`;

          return (
            <span key={index}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                onKeyDown={(e) => e.stopPropagation()}
                style={{
                  color: "#60a5fa",
                  textDecoration: "underline",
                  wordBreak: "break-word",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#93c5fd";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#60a5fa";
                }}
              >
                {cleanText}
              </a>
              {trailing}
            </span>
          );
        }

        return part;
      })}
    </span>
  );
}
