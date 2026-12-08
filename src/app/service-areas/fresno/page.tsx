import Link from "next/link";
import { CityServiceGuide, cityGuideMetadata } from "@/components/city-service-guide";
import { siteConfig } from "@/lib/site";

const guide = {
  city: "Fresno",
  title: "Fresno pest control guide for homes, rentals, and businesses",
  description: "Find help for rats, mice, bed bugs, and cockroaches in Fresno. Learn what to look for, what to tell your exterminator, and how to request an estimate.",
  intro: "A tenant hears scratching above the ceiling. A restaurant employee spots a roach after closing. A guest finds a bug in a mattress seam. Each call starts differently. Here’s how to describe the problem and choose the right service.",
} as const;

export const metadata = cityGuideMetadata(guide);

export default function FresnoGuide() {
  return (
    <CityServiceGuide guide={guide}>
      <h2 className="content-subhead">Which service fits what you’re seeing?</h2>
      <div className="guide-list">
        <article className="guide-item"><h3><Link href={siteConfig.pages.rodentControlFresno.path}>Mouse and rat control</Link></h3>
          <p>Scratching in an attic, gnawed packages in a storeroom, or droppings along a garage wall are worth reporting together. Note the room and time of day. If you hear noise but haven’t seen an animal, describe the sound and leave identification to the visit.</p></article>
        <article className="guide-item"><h3><Link href={siteConfig.pages.roachControlFresno.path}>Cockroach control</Link></h3>
          <p>If you see roaches when the kitchen lights come on, note which appliance or cabinet they run toward. In a restaurant, ask the closing crew which station had activity. That detail is more useful for an estimate than a guess about the total number.</p></article>
        <article className="guide-item"><h3><Link href={siteConfig.pages.bedBugExterminatorFresno.path}>Bed bug inspection and treatment</Link></h3>
          <p>Start with the place people sleep. Mention a bug seen in a mattress seam, spotting on a headboard, or activity on a sofa. If you have a photo, keep it for identification. Tell us which rooms are affected, especially in a shared building.</p></article>
      </div>
      <h2 className="content-subhead">What to do before a visit</h2>
      <p className="section-copy">Keep a short sighting log. “Tuesday after closing, under the prep sink” gives us a place to start. Store exposed food in closed containers and note leaks near sinks. Ask us about preparation before shifting appliances or emptying an entire room.</p>
      <h2 className="content-subhead">If you manage a Fresno property</h2>
      <p className="section-copy">Include the unit or suite, who can provide access, and when the area is in use. For a recurring problem, tell us what changed since the last sighting. If you manage a food-service or warehouse site, our <Link href="/commercial">commercial pest control page</Link> covers the property types we serve.</p>
      <h2 className="content-subhead">One visit or ongoing service?</h2>
      <p className="section-copy">You can request a one-time visit. If pests keep returning, tell us how often and where. We’ll discuss the scope and price for your property. If you need help today, call so we can check the schedule.</p>
    </CityServiceGuide>
  );
}
