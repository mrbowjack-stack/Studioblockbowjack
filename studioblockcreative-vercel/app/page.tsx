export default function Page() {
  return (
    <div className=\"min-h-screen bg-black text-white font-sans\">
      <header className=\"sticky top-0 z-50 backdrop-blur bg-black/70 border-b border-white/10\">
        <div className=\"max-w-7xl mx-auto px-4 py-3 flex items-center justify-between\">
          <div className=\"flex items-center gap-3\">
            <div className=\"w-9 h-9 rounded-full bg-white/10 grid place-items-center ring-1 ring-white/15\">
              <svg viewBox=\"0 0 24 24\" className=\"w-5 h-5\">
                <rect x=\"4\" y=\"9\" width=\"3\" height=\"11\" fill=\"currentColor\" className=\"text-white/90\"/>
                <rect x=\"9\" y=\"6\" width=\"4\" height=\"14\" fill=\"currentColor\" className=\"text-white/90\"/>
                <rect x=\"15\" y=\"10\" width=\"5\" height=\"10\" fill=\"currentColor\" className=\"text-white/90\"/>
              </svg>
            </div>
            <span className=\"tracking-wide font-semibold\">STUDIO BLOCK</span>
          </div>
          <nav className=\"hidden md:flex gap-6 text-sm text-white/80\">
            <a href=\"#services\" className=\"hover:text-white\">Services</a>
            <a href=\"#pricing\" className=\"hover:text-white\">Pricing</a>
            <a href=\"#membership\" className=\"hover:text-white\">Membership</a>
            <a href=\"#portfolio\" className=\"hover:text-white\">Portfolio</a>
            <a href=\"#podcast\" className=\"hover:text-white\">Podcast</a>
            <a href=\"#contact\" className=\"hover:text-white\">Contact</a>
          </nav>
          <a href=\"#contact\" className=\"inline-flex items-center gap-2 rounded-2xl bg-amber-500 px-4 py-2 text-black font-semibold shadow-[0_8px_30px_rgb(251,191,36,0.35)] hover:shadow-[0_8px_40px_rgb(251,191,36,0.55)]\">Book Now</a>
        </div>
      </header>

      <section className=\"relative overflow-hidden\">
        <div className=\"absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(251,191,36,0.12),transparent_40%),radial-gradient(circle_at_80%_30%,rgba(255,255,255,0.08),transparent_35%)]\"></div>
        <div className=\"max-w-7xl mx-auto px-4 py-20 md:py-28 grid md:grid-cols-2 gap-10 items-center\">
          <div>
            <h1 className=\"text-4xl md:text-6xl font-extrabold leading-tight\">
              Orlando’s <span className=\"text-amber-400\">Cinematic</span> Studio for
              <br className=\"hidden md:block\"/> Creators & Brands
            </h1>
            <p className=\"mt-5 text-white/80 max-w-xl\">
              Fully equipped photo, video, and podcast stages with lighting, set design, and wardrobe options. Batch your content in hours—not weeks.
            </p>
            <div className=\"mt-8 flex flex-wrap gap-3\">
              <a href=\"#pricing\" className=\"rounded-xl bg-amber-500 text-black font-semibold px-5 py-3\">See Packages</a>
              <a href=\"#services\" className=\"rounded-xl ring-1 ring-white/20 px-5 py-3 hover:bg-white/5\">What’s Included</a>
            </div>
            <ul className=\"mt-6 text-sm text-white/60 grid gap-2\">
              <li>• Creator Day (Fridays) — 2 hr bundle</li>
              <li>• Podcast Launch Kit — from $499</li>
              <li>• Small Biz Content Sprint — $950 half‑day</li>
            </ul>
          </div>
          <div className=\"bg-white/[0.03] rounded-3xl p-6 ring-1 ring-white/10 shadow-xl\">
            <div className=\"aspect-video rounded-2xl bg-gradient-to-br from-white/10 to-white/5 grid place-items-center text-white/60 text-sm\">
              Studio Preview
            </div>
            <div className=\"mt-5 grid grid-cols-3 gap-3 text-center\">
              {[
                ['Photo Stage','Aputure/softboxes'],
                ['Video Stage','Teleprompter'],
                ['Podcast','4 mics + switcher']
              ].map(([title,sub],i)=> (
                <div key={i} className=\"rounded-xl bg-white/[0.04] ring-1 ring-white/10 p-4\">
                  <div className=\"text-amber-400 font-bold\">{title}</div>
                  <div className=\"text-[12px] text-white/60 mt-1\">{sub}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id=\"services\" className=\"py-20 border-t border-white/10\">
        <div className=\"max-w-7xl mx-auto px-4\">
          <h2 className=\"text-3xl md:text-4xl font-bold\">Services</h2>
          <p className=\"text-white/70 mt-2\">Book by the hour or choose a bundle. Add set design, wardrobe styling, BTS, and rush delivery.</p>
          <div className=\"mt-10 grid md:grid-cols-3 gap-6\">
            {[
              ['Photo Studio','$75/hr','Seamless backdrops, modifiers, tethering.'],
              ['Video Studio','$100/hr','3‑point lighting, teleprompter, audio kit.'],
              ['Podcast Studio','$60/hr','4 mics, headphones, live switcher.']
            ].map(([title,price,desc],i)=> (
              <div key={i} className=\"rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10 hover:bg-white/[0.05] transition\">
                <div className=\"text-amber-400 text-xl font-bold\">{title}</div>
                <div className=\"mt-2 text-2xl font-extrabold\">{price}</div>
                <p className=\"mt-2 text-white/70 text-sm\">{desc}</p>
                <a href=\"#contact\" className=\"mt-6 inline-block rounded-xl bg-amber-500 text-black font-semibold px-4 py-2\">Reserve</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id=\"pricing\" className=\"py-20 border-t border-white/10 bg-white/[0.02]\">
        <div className=\"max-w-7xl mx-auto px-4\">
          <h2 className=\"text-3xl md:text-4xl font-bold\">Packages that Convert</h2>
          <div className=\"mt-10 grid md:grid-cols-3 gap-6\">
            {[
              ['Creator Day (Fri)','299','2 hr shoot + edits','BTS Reel +$60, Set +$150'],
              ['Content Sprint','950','4 Reels + 10 Photos + 1 Talking‑Head','Teleprompter +$50, Rush +$150'],
              ['Podcast Launch','499','2×90‑min, cover art, intro/outro, distribution','3 clips +$120, Remote kit +$40']
            ].map(([title, price, inc, upsell], i) => (
              <div key={i} className=\"rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10\">
                <div className=\"text-amber-400 font-bold\">{title}</div>
                <div className=\"text-5xl font-extrabold mt-2\">${price}<span className=\"text-base text-white/60 font-medium\">/bundle</span></div>
                <p className=\"mt-2 text-white/80\">{inc}</p>
                <p className=\"mt-3 text-xs text-white/60\">Upsells: {upsell}</p>
                <a href=\"#contact\" className=\"mt-6 inline-block rounded-xl bg-amber-500 text-black font-semibold px-4 py-2\">Book This</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id=\"membership\" className=\"py-20 border-t border-white/10\">
        <div className=\"max-w-7xl mx-auto px-4\">
          <h2 className=\"text-3xl md:text-4xl font-bold\">Founding Membership</h2>
          <p className=\"text-white/70 mt-2\">First 10 members only — lock in savings for 6 months.</p>
          <div className=\"mt-8 grid md:grid-cols-2 gap-6\">
            <div className=\"rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10\">
              <div className=\"text-5xl font-extrabold text-amber-400\">$199<span className=\"text-base text-white/60\">/mo</span></div>
              <ul className=\"mt-4 text-white/80 space-y-2 text-sm\">
                <li>• 2 studio hours / month</li>
                <li>• Member rates on add‑ons</li>
                <li>• Priority booking windows</li>
                <li>• Member showcase on our IG</li>
              </ul>
              <a href=\"#contact\" className=\"mt-6 inline-block rounded-xl bg-amber-500 text-black font-semibold px-4 py-2\">Grab a Spot</a>
            </div>
            <div className=\"rounded-3xl bg-white/[0.03] p-6 ring-1 ring-white/10\">
              <h3 className=\"text-xl font-bold\">Why members love it</h3>
              <p className=\"mt-2 text-white/70\">Batch your content monthly and save. Perfect for creators, trainers, and small brands that post weekly.</p>
              <ul className=\"mt-4 grid grid-cols-2 gap-3 text-sm text-white/70\">
                <li className=\"rounded-xl bg-white/[0.04] p-3\">Flexible time blocks</li>
                <li className=\"rounded-xl bg-white/[0.04] p-3\">Set templates on file</li>
                <li className=\"rounded-xl bg-white/[0.04] p-3\">On‑staff stylist options</li>
                <li className=\"rounded-xl bg-white/[0.04] p-3\">Discounted add‑ons</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section id=\"portfolio\" className=\"py-20 border-t border-white/10 bg-white/[0.02]\">
        <div className=\"max-w-7xl mx-auto px-4\">
          <h2 className=\"text-3xl md:text-4xl font-bold\">Recent Work</h2>
          <div className=\"mt-8 grid grid-cols-2 md:grid-cols-4 gap-4\">
            {Array.from({length:8}).map((_,i)=> (
              <div key={i} className=\"aspect-square rounded-2xl bg-gradient-to-br from-white/10 to-white/5\"></div>
            ))}
          </div>
        </div>
      </section>

      <section id=\"podcast\" className=\"py-20 border-t border-white/10\">
        <div className=\"max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-8 items-center\">
          <div>
            <h2 className=\"text-3xl md:text-4xl font-bold\">Podcast Studio</h2>
            <p className=\"text-white/70 mt-2\">4 microphones, monitoring, and a compact switcher for multicam edits. Bring your show to life with acoustic‑treated sound.</p>
            <ul className=\"mt-4 text-sm text-white/70 space-y-2\">
              <li>• Launch Kit setup & distribution</li>
              <li>• Clip creation for social</li>
              <li>• Remote guest integration</li>
            </ul>
            <a href=\"#contact\" className=\"mt-6 inline-block rounded-xl bg-amber-500 text-black font-semibold px-4 py-2\">Launch My Show</a>
          </div>
          <div className=\"aspect-video rounded-2xl bg-white/[0.04] ring-1 ring-white/10\"></div>
        </div>
      </section>

      <section id=\"contact\" className=\"py-20 border-t border-white/10\">
        <div className=\"max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-10\">
          <div>
            <h2 className=\"text-3xl md:text-4xl font-bold\">Book the Studio</h2>
            <p className=\"text-white/70 mt-2\">Pick your bundle and give us 2 time options. We’ll confirm within 24 hours.</p>
            <div className=\"mt-6 grid gap-3 text-sm text-white/70\">
              <div className=\"flex items-center gap-3\"><span className=\"w-2 h-2 rounded-full bg-amber-400\"></span> Orlando, FL</div>
              <div className=\"flex items-center gap-3\"><span className=\"w-2 h-2 rounded-full bg-amber-400\"></span> IG: @studioblock (placeholder)</div>
              <div className=\"flex items-center gap-3\"><span className=\"w-2 h-2 rounded-full bg-amber-400\"></span> Email: bookings@studioblockcreative.com</div>
            </div>
          </div>
          <form onSubmit={(e)=>e.preventDefault()} className=\"bg-white/[0.03] rounded-3xl p-6 ring-1 ring-white/10 grid gap-4\">
            <div className=\"grid md:grid-cols-2 gap-4\">
              <input required placeholder=\"Full name\" className=\"bg-black/40 rounded-xl px-4 py-3 ring-1 ring-white/10 focus:outline-none focus:ring-amber-400\"/>
              <input required placeholder=\"Email\" type=\"email\" className=\"bg-black/40 rounded-xl px-4 py-3 ring-1 ring-white/10 focus:outline-none focus:ring-amber-400\"/>
            </div>
            <input placeholder=\"Phone (optional)\" className=\"bg-black/40 rounded-xl px-4 py-3 ring-1 ring-white/10 focus:outline-none focus:ring-amber-400\"/>
            <select className=\"bg-black/40 rounded-xl px-4 py-3 ring-1 ring-white/10 focus:outline-none focus:ring-amber-400\">
              <option>Booking Type</option>
              <option>Photo Studio</option>
              <option>Video Studio</option>
              <option>Podcast Studio</option>
              <option>Content Sprint</option>
              <option>Creator Day</option>
              <option>Podcast Launch</option>
            </select>
            <textarea rows={4} placeholder=\"Notes / concept / inspiration\" className=\"bg-black/40 rounded-xl px-4 py-3 ring-1 ring-white/10 focus:outline-none focus:ring-amber-400\"></textarea>
            <button className=\"rounded-xl bg-amber-500 text-black font-semibold px-5 py-3 hover:bg-amber-400\">Request Booking</button>
            <p className=\"text-xs text-white/50\">By submitting, you agree to our standard studio terms. We’ll never share your info.</p>
          </form>
        </div>
      </section>

      <footer className=\"py-10 border-t border-white/10 text-center text-white/50 text-sm\">
        © {new Date().getFullYear()} Studio Block • Built with love for creators.
      </footer>
    </div>
  );
}
