import Link from "next/link";
import { CityServiceGuide, cityGuideMetadata } from "@/components/city-service-guide";

const guide = {
  city: "Sanger",
  title: "Pest control in Sanger, California",
  description: "Get pest control for your Sanger home, rental, or business. Follow practical tips for ant trails and suspected bed bugs, then call or text for an estimate.",
  intro: "Sanger is our owner’s hometown. Whether ants have found the kitchen or a tenant has spotted a bug near a bed, you can call or text The Bug Dude directly. Here’s what to check before you request a visit.",
} as const;

export const metadata = cityGuideMetadata(guide);

export default function SangerGuide() {
  return (
    <CityServiceGuide guide={guide}>
      <h2 className="content-subhead">When ants keep coming back to the kitchen</h2>
      <p className="section-copy">Before wiping up the trail, follow it with your eyes. Are ants coming from a window frame, a gap by a pipe, or underneath the back door? Note where they enter and what they gather around. A photo of the trail can help if they disappear before the visit.</p>
      <div className="guide-list">
        <article className="guide-item"><h3>Remove the food source</h3><p>Wipe sticky residue off jar rims and shelves, clear crumbs under the toaster, and store pet food in a closed container. Check beneath the sink for moisture as well.</p></article>
        <article className="guide-item"><h3>Wipe the route and check again</h3><p>Use soapy water on the trail. The next time you see ants, note whether they used the same opening or found another route. That’s useful information when asking for service.</p></article>
      </div>
      <p className="section-copy">For more prevention tips, see the <a href="https://ipm.ucanr.edu/home-and-landscape/ants/">University of California’s guide to household ants</a>.</p>
      <h2 className="content-subhead">If you suspect bed bugs in a Sanger home or rental</h2>
      <p className="section-copy">A bite alone is hard to identify. If you spot an insect or dark marks around a mattress seam, note the room and take a clear photo if you can. Before carrying bedding or furniture into another room, call and ask how to prepare. For a rental, let the property manager know which room or unit needs attention.</p>
      <h2 className="content-subhead">What to include in your estimate request</h2>
      <p className="section-copy">A short message is enough: “Sanger rental, ants entering under the kitchen window for three mornings.” For suspected bed bugs, tell us which beds or sofas are affected. You can ask about a one-time visit and the next available appointment when we discuss the estimate.</p>
      <p className="section-copy">Seeing something else? We also help with roaches, spiders, and rodents. The <Link href="/services">pest service guide</Link> can help you describe what you found.</p>
    </CityServiceGuide>
  );
}
