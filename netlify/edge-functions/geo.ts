// Tells the dynamic-QR scan page which country the visitor is in, so
// country redirect rules work. Netlify resolves the country from the IP at
// the edge; nothing else about the visitor is stored or forwarded.
import type { Config, Context } from "https://edge.netlify.com";

export default async (_request: Request, context: Context) => {
  const response = await context.next();
  const country = context.geo?.country?.code;
  if (country && /^[A-Z]{2}$/.test(country)) {
    response.headers.append(
      "set-cookie",
      `qr_geo_country=${country}; Path=/r; Max-Age=3600; SameSite=Lax; Secure`
    );
  }
  return response;
};

export const config: Config = { path: "/r/*" };
