// The booking page for a free demo. `source` lands in utm_content so each button can be told apart.
const CALENDLY = "https://calendly.com/clientrelations-abba/presentation";

export function demoUrl(source: string, page = "website") {
  const params = new URLSearchParams({
    utm_source: page,
    utm_medium: "web",
    utm_campaign: "yahshuaone",
    utm_content: source,
  });
  return `${CALENDLY}?${params}`;
}
