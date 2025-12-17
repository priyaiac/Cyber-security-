import { FeatureExplanation } from "./types";

export const FEATURES: FeatureExplanation[] = [
  {
    title: "URL Length",
    description: "Phishers often use long URLs to hide the questionable part of the domain in the address bar (on mobile) or to include redirect tokens.",
    example: "http://secure-login.paypal.com.account-update.cgi-bin.auth... (75+ chars)",
    isTechnical: true
  },
  {
    title: "IP Address in URL",
    description: "Legitimate websites rarely use an IP address (e.g., 192.168.1.1) as the domain. If an IP is used, it's often a sign that the attacker is hosting a site on a compromised server.",
    example: "http://123.45.67.89/paypal/login",
    isTechnical: true
  },
  {
    title: "Presence of '@' Symbol",
    description: "In a URL, the '@' symbol causes the browser to ignore everything before it. Phishers use this to make a URL look like a legitimate domain.",
    example: "http://google.com@phishingsite.com/login",
    isTechnical: true
  },
  {
    title: "Subdomain Count",
    description: "Legitimate sites typically use 1 or 2 dots. Phishing sites often use multiple subdomains to mimic a hierarchy or confuse the user.",
    example: "http://account.update.verify.secure.bank.com.hacker.net",
    isTechnical: true
  },
  {
    title: "Using Shortening Services",
    description: "TinyURL, Bit.ly, etc., obscure the destination. While common for social media, they are highly suspicious in banking emails.",
    example: "http://bit.ly/3x89a (Redirects to malicious site)",
    isTechnical: false
  },
  {
    title: "HTTPS Token in Domain",
    description: "Phishers sometimes put the string 'https' into the domain name part of the URL to trick users who check for 'https', even if the protocol is just 'http'.",
    example: "http://https-secure-login.com",
    isTechnical: true
  }
];