import { Link, useNavigate } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { useSiteSettings } from "@/lib/site";

export function Footer() {
  const site = useSiteSettings();
  return (
    <footer className="mt-24 border-t border-border bg-background text-foreground">
      <div className="checker-stripe h-1 w-full opacity-50" />
      <div className="container-x grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center">
            <span className="font-display text-2xl font-extrabold tracking-tight relative z-0 inline-block leading-none pb-1">
              Bengal<span className="text-brand">Taxi</span>
              <svg className="absolute bottom-0 left-0 w-full -z-10" viewBox="0 0 300 12" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="underline-fade-footer" x1="0" y1="0" x2="300" y2="0" gradientUnits="userSpaceOnUse"><stop offset="0%" stopColor="#FACC15" stopOpacity="1" /><stop offset="60%" stopColor="#FACC15" stopOpacity="0.6" /><stop offset="100%" stopColor="#FACC15" stopOpacity="0.1" /></linearGradient></defs><path d="M2 6 L298 6" stroke="url(#underline-fade-footer)" strokeWidth="5" strokeLinecap="round" style={{ strokeDasharray: "none" }} /></svg>
            </span>
          </div>
          <p className="mt-4 max-w-md text-sm text-muted-foreground">
            Trusted taxi service based in Siliguri — covering Darjeeling, Sikkim, Dooars and
            Bagdogra Airport with safe, on-time, affordable cabs.
          </p>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Explore</h4>
          <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("home");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#home"); }
                }}
              >
                Home
              </button>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("vehicle");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#vehicle"); }
                }}
              >
                Vehicle
              </button>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("destinations");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#destinations"); }
                }}
              >
                Destinations
              </button>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("services");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#services"); }
                }}
              >
                Services
              </button>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("about");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#about"); }
                }}
              >
                About
              </button>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("contact");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#contact"); }
                }}
              >
                Contact
              </button>
            </li>
            <li>
              <button
                type="button"
                className="hover:text-foreground cursor-pointer"
                onClick={() => {
                  const el = document.getElementById("faq");
                  if (el) { el.scrollIntoView({ behavior: "smooth" }); window.history.pushState(null, "", "#faq"); }
                }}
              >
                FAQ
              </button>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">Contact</h4>
          <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={site.phoneHref} className="hover:text-foreground">{site.phone}</a>
            </li>
            <li className="flex items-start gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${site.email}`} target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{site.email}</a>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
              <a href="https://www.google.com/maps/place/Baba+Lokenath+Communication/@26.7154538,88.4266311,17z/data=!3m1!4b1!4m6!3m5!1s0x39e4416d11743705:0x7114c027dc33aeca!8m2!3d26.715449!4d88.429206!16s%2Fg%2F1hdzfqnnp?hl=en-US" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">{site.address}</a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="container-x flex flex-col items-center text-center gap-2 py-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p>© {new Date().getFullYear()} Bengal Taxi. All rights reserved.</p>
          <p>
            Design & Developed by{" "}
            <a
              href="https://www.swapniltech.com/#"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium hover:text-brand transition-colors md:font-semibold md:text-foreground"
            >
              SWAPNIL
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
