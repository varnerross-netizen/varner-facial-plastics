import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  CalendarDays,
  MapPin,
  Menu,
  Phone,
  X
} from "lucide-react";
import "./styles.css";

const phone = "385-597-2007";
const email = "office@drjohnvarner.com";
const consultationUrl = "https://www.jotform.com/261048507792058";
const instagramUrl = "https://www.instagram.com/drjohnvarner/";
const legalHashMap = {
  "#privacy-policy": "privacy",
  "#terms-of-use": "terms"
};

const navItems = [
  { label: "Meet my Mom", href: "#meet-my-mom" },
  { label: "About", href: "#about" },
  { label: "Procedures", href: "#procedures" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" }
];

const credentials = [
  ["Facial Plastic & Reconstructive Surgery", ""],
  ["Maxillofacial Surgery", ""],
  ["Comprehensive Facial Surgery Specialist", ""],
  ["Aesthetics, Function, Reconstruction", ""]
];

const coreValues = [
  "Transparency and integrity at the forefront.",
  "Patient centered experience where safety, comfort, and personalized care are paramount.",
  "Committed to excellence, continuous mastery, being a student for life, constantly refining my skills.",
  "Healing optimization through proper nutrition, preparation, overall health and wellness.",
  "Respecting your identity, seeking to refresh and refine.",
  "Results that look like the best version of you.",
  "Harmony over isolation, treating the face as a unified whole.",
  "Committed to long term healing and satisfaction.",
  "No short cuts taken. Real results. Nothing fabricated.",
  "When you choose me, you are choosing a partnership built on trust."
];

const procedures = [
  {
    title: "Deep Plane Facelift (Rhytidectomy)",
    pagePath: "/deep-plane-facelift-utah-county",
    description:
      "A deep plane facelift addresses the visible signs of aging in the lower two-thirds of the face and jawline. This procedure goes beneath the surface to reposition displaced fat, tighten underlying muscles (the SMAS layer), and drape the skin for a naturally firmer appearance. It is ideal for individuals looking to correct deep nasolabial folds, jowls, and loose skin along the jawline."
  },
  {
    title: "Deep Necklift (Lower Rhytidectomy)",
    pagePath: "/deep-necklift-utah-county",
    description:
      'Designed to restore a youthful profile, a deep plane structural necklift specifically targets the area from the jawline down to the collarbone. By tightening the underlying platysma muscles and removing excess, sagging skin and stubborn fat deposits, it eliminates the appearance of a "turkey neck" or double chin, creating a sharp, well-defined jawline.'
  },
  {
    title: "Eyelid Surgery (Blepharoplasty)",
    pagePath: "/blepharoplasty-utah-county",
    description:
      "Eyelid surgery rejuvenates the area immediately surrounding the eyes, making you look more rested, alert, and refreshed. It can be performed on the upper lids to remove hooded skin that may interfere with vision, or on the lower lids to eliminate under-eye bags, puffiness, and fine wrinkles."
  },
  {
    title: "Brow Lift (Forehead Lift)",
    pagePath: "/brow-lift-utah-county",
    description:
      "A brow lift elevates a heavy, drooping brow line to restore a more youthful, approachable expression. To achieve natural-looking results with minimal recovery, advanced techniques are customized to your anatomy. An endoscopic approach brow lift utilizes hidden, minimal incisions to comprehensively lift the entire forehead and brow. Alternatively, a temporal (lateral) brow lift specifically targets the outer tail of the brow through small incisions near the temples, beautifully opening up the eyes and correcting outer lid hooding."
  },
  {
    title: "Nose Surgery (Rhinoplasty)",
    pagePath: "/rhinoplasty-utah-county",
    description:
      "Commonly known as a nose job, rhinoplasty enhances facial harmony by modifying the size, shape, and proportions of the nose. Whether reducing a bridge bump, refining the tip, or narrowing the nostrils, it is highly customized. It can also be performed simultaneously with septoplasty to correct structural issues like a deviated septum to improve breathing."
  },
  {
    title: "Laser Resurfacing",
    pagePath: "/fractional-co2-laser-resurfacing-utah-county",
    description:
      "This non-surgical treatment uses targeted beams of light to precisely remove damaged outer layers of skin while heating the deeper layers to stimulate collagen production. It is highly effective for reducing the appearance of fine lines, wrinkles, acne scars, sun damage, and uneven pigmentation, resulting in smoother, tighter skin."
  },
  {
    title: "Ear Surgery (Otoplasty)",
    pagePath: "/otoplasty-utah-county",
    description:
      "Otoplasty is performed to improve the shape, position, or proportion of the ear. Most commonly used to pin back prominent ears that protrude too far from the head, it can also correct structural deformities from birth or injury. This procedure can be performed on both children (once ear cartilage is stable) and adults to boost self-confidence."
  },
  {
    title: "Jaw Surgery (Orthognathic Surgery)",
    pagePath: "/orthognathic-jaw-surgery-utah-county",
    description:
      "This corrective procedure realigns the upper and lower jaws to fix structural, functional, and aesthetic concerns. It is often a collaborative effort with orthodontics to correct severe underbites, overbites, and crossbites. Beyond significantly improving speech, chewing, and breathing (sleep apnea), it restores facial symmetry."
  },
  {
    title: "Lip Lift",
    pagePath: "/subnasal-lip-lift-utah-county",
    description:
      "Unlike dermal fillers that add temporary volume, a surgical lip lift permanently alters the anatomy of the upper lip. By removing a small strip of skin directly beneath the nose, it shortens the space above the mouth. This rolls the pink tissue of the lip outward, creating a fuller, more youthful appearance and exposing more of the upper teeth when smiling."
  },
  {
    title: "Fat Grafting (Fat Transfer)",
    pagePath: "/facial-fat-grafting-utah-county",
    description:
      "Fat grafting is a natural approach to restoring youthful volume using your own living tissue. Fat is gently harvested via liposuction from an area with an excess (like the abdomen or thighs), purified, and then meticulously injected into areas experiencing volume loss, such as the cheeks, hollows under the eyes, or lips."
  },
  {
    title: "Facial Augmentation",
    pagePath: "/facial-augmentation-utah-county",
    description:
      "This category focuses on enhancing and balancing the underlying structural framework of the face. It typically involves the surgical placement of custom-shaped implants (often for the chin, jaw, cheeks or temples) or the strategic use of high-density dermal fillers to create strong contours, define weak jawlines, and bring features into harmony."
  },
  {
    title: "Injectables",
    pagePath: "/facial-injectables-utah-county",
    description:
      "Injectables are minimally invasive, zero-downtime treatments divided into two main categories: neuromodulators (like Botox) and dermal fillers. Neuromodulators temporarily relax the facial muscles responsible for dynamic wrinkles (like crow's feet and frown lines), while fillers restore lost volume, smooth deep creases, and plump the lips."
  }
];

const procedureId = (title) =>
  `procedure-${title
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")}`;

const procedurePages = [
  {
    path: "/deep-plane-facelift-utah-county",
    title: "Deep Plane Facelift",
    eyebrow: "Deep Plane Facelift in Utah County",
    h1: "Deep Plane Facelift | Advanced Structural Facial Rejuvenation",
    pageTitle: "Deep Plane Facelift in Utah County, Utah | Structural Facial Rejuvenation",
    metaDescription:
      "Restore youthful contour without a pulled look. Learn about the Deep Plane Facelift procedure, anatomical advantages, recovery timeline, and cost. Schedule your consultation with board-certified facial surgeon Dr. John Varner.",
    introHeading: "Reclaiming Youthful Contours Through Anatomical Precision",
    intro: [
      "Facial aging is a three-dimensional process that occurs beneath the surface of the skin. As the decades progress, gravity, loss of structural support, and deep-tissue laxity cause a downward shift of the cheek fat pads, deepening of the nasolabial folds, formation of jowls along the jawline, and loss of neck definition.",
      "Traditional facelifts, often called skin-only or standard SMAS plication facelifts, attempt to correct age-related descent by pulling and tightening the skin or underlying muscle layer while keeping key facial attachments intact. This can create a tight or pulled appearance because dense structural ligaments remain tethered beneath the tissue.",
      "The Deep Plane Facelift changes this dynamic. By entering the naturally occurring avascular plane beneath the SMAS layer and releasing the tethering facial retaining ligaments, the skin, fat, and muscle are repositioned as a single, stress-free unit. This vertical repositioning restores youthful midface volume, sharpens the jawline, and creates results that look natural, never pulled or artificial."
    ],
    highlights: [
      ["Natural facelift results", "procedure-overview"],
      ["Deep plane vs SMAS facelift anatomy", "deep-plane-vs-smas"],
      ["Vertical vector facelift technique", "surgical-technique"],
      ["Deep plane facelift recovery", "recovery"],
      ["Facial retaining ligament release", "deep-plane-anatomy"],
      ["Long-term structural rejuvenation", "investment-longevity"]
    ],
    anatomy: [
      ["Epidermis and Dermis", "The outer skin."],
      ["Subcutaneous Fat", "Provides soft surface contours."],
      ["SMAS / Platysma Complex", "The continuous fibromuscular layer that encloses the muscles of facial expression."],
      ["Deep Retaining Ligaments", "Dense connective tissue anchors that bind the SMAS layer to the underlying facial skeleton."],
      ["Deep Facial Fascia and Facial Nerve", "The deep structural bedrock housing the motor nerves that control facial expression."]
    ],
    anatomyId: "deep-plane-anatomy",
    anatomyTitle: "Anatomy of the Deep Plane Facelift: Why Technique Matters",
    anatomyIntro:
      "To understand why the deep plane technique delivers long-lasting outcomes, it helps to examine the underlying anatomy of the face.",
    comparison: [
      ["Surgical Plane", "Traditional SMAS works above or upon the SMAS layer.", "Deep Plane works beneath the SMAS layer."],
      ["Ligament Release", "Retaining ligaments remain anchored.", "Zygomatic and masseteric ligaments are released."],
      ["Midface Lift", "Limited midface elevation may require fillers.", "Malar fat pads are structurally repositioned."],
      ["Incision Tension", "Skin closures carry more tension.", "Tension rests on deeper fascia, allowing natural skin draping."],
      ["Longevity", "Often lasts 7-10 years.", "Often lasts 12-15+ years."],
      ["Aesthetic Outcome", "Can risk a pulled or windswept look.", "Creates a refreshed, tension-free appearance."]
    ],
    comparisonId: "deep-plane-vs-smas",
    comparisonTitle: "Deep Plane Facelift vs. Traditional SMAS Facelift",
    comparisonHeaders: ["Feature", "Traditional SMAS Facelift", "Deep Plane Facelift"],
    candidates: [
      "Moderate to severe midface sagging with flattened cheekbones or descent of the malar fat pads.",
      "Deep nasolabial folds or marionette lines around the mouth and chin.",
      "Jowl formation and loss of jawline definition.",
      "Loose skin, muscle banding, or excess fullness in the upper neck.",
      "Dissatisfaction after a prior skin-only or SMAS facelift."
    ],
    candidateNote:
      "Candidates should be in good overall physical health, avoid smoking around surgery, and hold realistic expectations regarding surgical outcomes.",
    steps: [
      ["Precision incision design", "Incisions are placed within the hairline near the temple, around the natural curves of the ear, and hidden behind the ear lobe and lower scalp."],
      ["Sub-SMAS entry", "Dissection begins under the skin for a short distance before transitioning beneath the SMAS layer in the midface and lower cheek."],
      ["Ligament release and mobilization", "Zygomatic and masseteric ligaments are released under direct visualization to unlock the deep tissues of the midface and jawline."],
      ["Composite repositioning", "The released SMAS, facial muscles, and fat pads are elevated in an optimal vertical vector and anchored to deep fascia near the ear."],
      ["Tension-free skin closure", "The skin drapes naturally over the lifted foundation, excess skin is trimmed, and fine sutures are used for closure."]
    ],
    recovery: [
      ["Week 1", "Dressings protect the early result, swelling and tightness are expected, and suture removal is typically performed at the first follow-up."],
      ["Week 2", "Swelling continues to decrease. Many patients feel comfortable with light errands, remote work, and camouflage makeup over healed areas."],
      ["Weeks 3-4", "Most bruising and swelling has improved enough for social activities and in-person work, with light aerobic movement as advised."],
      ["Months 2-6", "Residual swelling fades, jawline definition sharpens, and incisions continue to mature into faint lines."]
    ],
    combinations: [
      "Deep Necklift for a sharper cervicomental angle.",
      "Blepharoplasty to refresh upper eyelid hooding or lower eyelid bags.",
      "Brow Lift to reposition a heavy or descending brow.",
      "Facial Fat Grafting to restore temples, tear troughs, cheeks, or lips.",
      "Laser Skin Resurfacing to improve fine lines, sun damage, and texture."
    ],
    investment: [
      "A deep plane facelift is a personalized investment in facial rejuvenation. Total cost depends on surgical complexity, facility fees, anesthesia care, and whether complementary procedures are performed.",
      "While no procedure stops natural aging, deep plane lifting can reset the facial foundation by 10 to 15 years. Because the deeper structural tissues are repositioned and anchored, patients continue to age naturally from a refreshed baseline."
    ],
    faqs: [
      ["Is a deep plane facelift safe?", "When performed by a board-certified surgeon with specialized fellowship training in facial plastic surgery, the deep plane facelift has a strong safety record. Working beneath the SMAS layer allows direct visualization and careful protection of important anatomy."],
      ["Will I look natural or pulled?", "Because the technique lifts the underlying muscle and fat layers as a unified structure rather than pulling on skin, results look relaxed and natural."],
      ["What is the best age to get a deep plane facelift?", "Many patients seek a deep plane facelift between ages 45 and 70, but candidacy depends more on anatomy, jowling, and structural descent than age alone."],
      ["How long do results last?", "Results commonly last 12 to 15 years or longer. Your face continues to age naturally, but from a younger, more supported baseline."],
      ["How does recovery compare to a standard facelift?", "Because broad skin elevation is minimized and key blood supply is preserved, bruising and skin compromise can be reduced compared with wider skin-elevation methods."]
    ]
  },
  {
    path: "/deep-necklift-utah-county",
    title: "Deep Necklift",
    eyebrow: "Deep Necklift in Utah County",
    h1: "Deep Necklift | Structural Cervical & Jawline Rejuvenation",
    pageTitle: "Deep Necklift in Utah County, Utah | Subplatysmal Structural Neck Rejuvenation",
    metaDescription:
      "Eliminate heavy double chins, platysmal bands, and turkey neck contours at the root. Learn about deep necklift anatomy, subplatysmal fat reduction, recovery, and pricing.",
    introHeading: "Redefining the Neckline Beyond Skin Tightening",
    intro: [
      "A sharp, well-defined jawline and crisp cervicomental angle are classic markers of youth and facial balance. Aging and genetics can both create neck fullness, laxity, and a soft transition from chin to neck.",
      "Traditional neck liposuction and skin-only tightening address surface-level concerns. When fullness sits beneath the platysma muscle, those treatments may leave residual bulk or limited definition.",
      "A Deep Necklift works beneath the surface to modify subplatysmal fat, digastric muscle bulk, and gland-related fullness when appropriate. The goal is a clean, sculpted neckline that looks defined without appearing tight."
    ],
    highlights: [
      ["Sharp jawline definition", "procedure-overview"],
      ["Deep necklift anatomy", "deep-neck-anatomy"],
      ["Deep necklift vs liposuction", "deep-neck-comparison"],
      ["Ideal candidates", "candidates"],
      ["Deep necklift recovery", "recovery"],
      ["Long-lasting neck contours", "faqs"]
    ],
    anatomyId: "deep-neck-anatomy",
    anatomyTitle: "Deep Neck Anatomy: What Lies Beneath the Surface",
    anatomyIntro: "The under-chin area has several layers, and the deepest contributors to fullness cannot be corrected with surface liposuction alone.",
    anatomy: [
      ["Subcutaneous Fat", "The thin fat layer directly beneath the skin, reached by standard liposuction."],
      ["Platysma Muscle", "A flat sheet of muscle that can separate with age and create vertical neck bands."],
      ["Subplatysmal Fat", "A deeper fat pocket below the platysma that requires direct visualization."],
      ["Anterior Digastric Muscles", "Paired deep muscles that can add fullness below the chin."],
      ["Submandibular Glands", "Salivary glands beneath the jawline that may contribute to side-to-side neck fullness."]
    ],
    comparisonId: "deep-neck-comparison",
    comparisonTitle: "Deep Necklift vs. Traditional Neck Liposuction",
    comparisonHeaders: ["Feature", "Neck Liposuction", "Deep Necklift"],
    comparison: [
      ["Primary Target", "Subcutaneous fat only.", "Deep subplatysmal structures plus supportive neck anatomy."],
      ["Subplatysmal Fat", "Cannot reach deep fat safely.", "Deep fat can be trimmed under direct visualization."],
      ["Platysmal Bands", "Generally unaddressed.", "Muscle edges can be repaired and re-anchored."],
      ["Cervicomental Angle", "Soft improvement.", "Sharper, more defined neck angle creation."],
      ["Best For", "Younger patients with elastic skin and superficial fat.", "Heavy necks, genetic double chins, and deeper structural fullness."]
    ],
    candidates: [
      "Genetic double chin or blunted cervicomental angle present regardless of weight.",
      "Vertical platysmal bands extending from the chin toward the collarbone.",
      "Fullness beneath the jawbone or sides of the upper neck.",
      "Loss of contrast between the jawline and neck.",
      "Residual fullness or irregularity after prior neck liposuction."
    ],
    stepsIntro: "A deep necklift is performed with discreet access points under anesthesia or deep IV sedation.",
    steps: [
      ["Incision placement", "A small incision is hidden in the natural crease beneath the chin, with optional support behind the ears when skin trimming is needed."],
      ["Platysma elevation", "The platysma muscle is opened along the midline to expose the deep structural compartment."],
      ["Subplatysmal fat resection", "Deep fat pads are carefully trimmed under direct visualization."],
      ["Deep sculpting", "Bulky digastric muscles or gland-related fullness may be modified when appropriate."],
      ["Internal corset platysmaplasty", "The platysma edges are secured to create an internal sling that supports the new neck contour."]
    ],
    recoveryTitle: "Recovery Timeline & Post-Operative Care",
    recovery: [
      ["Week 1", "A supportive chin garment helps control swelling. Tightness is common, and sutures are typically removed around day 7."],
      ["Weeks 2-3", "Most patients feel comfortable returning to work and public activities within 10 to 14 days."],
      ["Weeks 4-6", "Exercise gradually resumes, and definition continues to sharpen as swelling resolves."],
      ["Months 2-4", "The neck contour refines as tissues adapt to their new foundation."]
    ],
    faqs: [
      ["Can a deep necklift be performed without a facelift?", "Yes. Patients with good skin elasticity and deep structural fullness may benefit from an isolated deep necklift."],
      ["How long do results last?", "Because deep fat and muscle tissues are physically reshaped, results are long-lasting and often endure for 10 to 15 years."],
      ["Is deep neck surgery safe?", "When performed by a surgeon with dedicated facial plastic and reconstructive training, direct visualization supports a strong safety profile."]
    ]
  },
  {
    path: "/blepharoplasty-utah-county",
    title: "Blepharoplasty",
    eyebrow: "Blepharoplasty in Utah County",
    h1: "Blepharoplasty | Upper & Lower Eyelid Rejuvenation",
    pageTitle: "Blepharoplasty (Eyelid Surgery) in Utah County, Utah | Restoring Bright, Rested Eyes",
    metaDescription:
      "Refresh tired eyes, remove upper eyelid hooding, and eliminate under-eye bags with precision blepharoplasty. Explore upper and lower eyelid techniques, recovery, and results.",
    introHeading: "Illuminating the Eyes: The Precision of Eyelid Rejuvenation",
    intro: [
      "The eyes are central to facial expression and perceived vitality. Because eyelid skin is extremely thin, it is often one of the first areas to show aging, fatigue, and sun exposure.",
      "Upper eyelid laxity can create hooding that rests on the lashes and may affect vision. Lower eyelid fat can bulge forward, creating persistent bags and tear trough shadows.",
      "Blepharoplasty restores a refreshed, rested appearance by carefully adjusting skin, fat, and support structures while preserving natural eye shape."
    ],
    highlights: [
      ["Rested eye appearance", "procedure-overview"],
      ["Upper and lower eyelid techniques", "eyelid-techniques"],
      ["Upper vs lower blepharoplasty", "blepharoplasty-comparison"],
      ["Ideal candidates", "candidates"],
      ["Blepharoplasty recovery", "recovery"],
      ["Natural eye shape", "faqs"]
    ],
    anatomyId: "eyelid-techniques",
    anatomyTitle: "Surgical Approaches",
    anatomyIntro: "Upper and lower eyelid surgery are customized to the specific source of heaviness, puffiness, or shadowing.",
    anatomy: [
      ["Upper Blepharoplasty", "Removes excess upper eyelid skin and subtle fat fullness through an incision hidden in the natural eyelid crease."],
      ["Lower Blepharoplasty", "Smooths under-eye bags and tear trough transitions, often through an incision inside the lower eyelid."],
      ["Fat Repositioning", "Lower eyelid fat can be repositioned rather than over-removed to avoid a hollowed look."]
    ],
    comparisonId: "blepharoplasty-comparison",
    comparisonTitle: "Upper vs. Lower Blepharoplasty",
    comparisonHeaders: ["Feature", "Upper Blepharoplasty", "Lower Blepharoplasty"],
    comparison: [
      ["Primary Indication", "Heavy, hooded skin resting on lashes.", "Under-eye bags, puffiness, and tear trough hollows."],
      ["Incision Location", "Natural upper eyelid crease.", "Inside the lower lid or near the lash line."],
      ["Fat Handling", "Selective micro-trimming.", "Fat repositioning into tear trough hollows."],
      ["Functional Benefit", "May improve obstructed peripheral vision.", "Smooths the lower eyelid to cheek transition."],
      ["Recovery Window", "Often 5 to 7 days for public readiness.", "Often 7 to 10 days for public readiness."]
    ],
    candidates: [
      "Upper eyelid hooding that creates a tired appearance or affects vision.",
      "Lower eyelid bags, puffiness, or tear trough shadows.",
      "Loose, crepey skin around the eyes.",
      "Patients seeking a refreshed look without changing their natural eye shape."
    ],
    steps: [
      ["Pre-operative marking", "Skin folds and eyelid contours are marked while upright for accurate planning."],
      ["Delicate access", "Precise incisions are made to protect underlying eye structures."],
      ["Fat repositioning and sculpting", "Lower lid fat pads may be moved into hollow areas along the upper cheek."],
      ["Support reinforcement", "Lower lid support can be strengthened when laxity is present."],
      ["Fine closure", "Upper lid incisions are closed with delicate sutures to minimize scarring."]
    ],
    recoveryTitle: "Recovery Timeline & Patient Care",
    recovery: [
      ["Days 1-3", "Cool compresses, lubricating drops, and reduced screen time help minimize swelling and eye strain."],
      ["Days 4-7", "Upper lid sutures are removed, and bruising typically begins to fade."],
      ["Days 8-14", "Makeup and contact lenses often resume after healing milestones are met."],
      ["Weeks 3-6", "Residual swelling settles and the eyes continue to look brighter and more rested."]
    ],
    faqs: [
      ["Will blepharoplasty change my natural eye shape?", "No. Modern blepharoplasty preserves natural eye shape and support while correcting excess skin and fat."],
      ["How long do eyelid surgery results last?", "Upper eyelid results often last 10 to 15 years, while lower eyelid fat repositioning rarely needs to be repeated."]
    ]
  },
  {
    path: "/brow-lift-utah-county",
    title: "Brow Lift",
    eyebrow: "Brow Lift in Utah County",
    h1: "Brow Lift | Endoscopic & Temporal Forehead Rejuvenation",
    pageTitle: "Brow Lift Surgery in Utah County, Utah | Natural Forehead Rejuvenation",
    metaDescription:
      "Restore a bright, refreshed upper face without a surprised look. Learn about endoscopic brow lift techniques, recovery, candidacy, and long-term results.",
    introHeading: "Restoring Natural Balance to the Upper Third of the Face",
    intro: [
      "Eyebrow position frames the eyes and strongly influences facial expression. With time, forehead tissues can descend, creating a tired, stern, or sad appearance.",
      "In many patients, what looks like extra upper eyelid skin is partly caused by brow descent. Removing eyelid skin alone can sometimes worsen upper-face heaviness if brow position is not addressed.",
      "A brow lift restores the eyebrow complex to a natural position along the orbital rim using modern endoscopic or temporal techniques with hidden incisions."
    ],
    highlights: [
      ["Natural brow elevation", "procedure-overview"],
      ["Endoscopic and temporal techniques", "brow-techniques"],
      ["Brow lift vs upper blepharoplasty", "brow-comparison"],
      ["Ideal candidates", "candidates"],
      ["Brow lift recovery", "recovery"],
      ["Avoiding a surprised look", "faqs"]
    ],
    anatomyId: "brow-techniques",
    anatomyTitle: "Surgical Techniques",
    anatomy: [
      ["Endoscopic Brow Lift", "Uses small hidden hairline incisions and a camera-guided release of deep forehead tissues and frown muscles."],
      ["Lateral Temporal Brow Lift", "Targets the outer third of the brow through small temporal hair incisions."],
      ["Hairline Brow Lift", "Uses a hairline incision for patients who need brow elevation while preserving or lowering forehead height."]
    ],
    comparisonId: "brow-comparison",
    comparisonTitle: "Brow Lift vs. Upper Blepharoplasty",
    comparisonHeaders: ["Feature", "Upper Blepharoplasty", "Brow Lift"],
    comparison: [
      ["Primary Target", "Upper eyelid skin and local fat.", "Entire brow complex, forehead, and glabella."],
      ["Anatomical Vector", "Vertical skin fold removal.", "Subperiosteal elevation of the forehead plane."],
      ["Glabella Lines", "Usually unaddressed.", "Can be released or softened internally."],
      ["Hairline Impact", "None.", "Preserved or adjusted depending on technique."],
      ["Ideal For", "Pure upper lid skin excess with normal brow height.", "Descending brows that crowd the upper eye."]
    ],
    candidates: [
      "Brows resting at or below the upper orbital rim.",
      "Tired, stern, or sad expression caused by brow descent.",
      "Deep forehead creases from constant brow lifting.",
      "Outer eyelid hooding caused by a drooping brow tail."
    ],
    steps: [
      ["Precision access points", "Small incisions are hidden within hair-bearing scalp."],
      ["Subperiosteal dissection", "Forehead tissues are mobilized down to the upper orbital rim."],
      ["Glabella muscle release", "Frown muscles can be softened under direct visualization."],
      ["Fixation and elevation", "Released tissues are anchored in a natural elevated position."],
      ["Closure", "Incisions are closed carefully while preserving hair follicles."]
    ],
    recoveryTitle: "Recovery Timeline & Aftercare",
    recovery: [
      ["Week 1", "Head elevation and cool compresses help reduce swelling, and sutures or clips are removed around 7 to 10 days."],
      ["Weeks 2-3", "Most patients return to work and social activities as swelling improves."],
      ["Months 1-3", "Temporary scalp numbness continues to resolve as the upper face softens."],
      ["Long term", "Results often last 10 to 12 years or longer while aging continues naturally."]
    ],
    faqs: [
      ["Will a brow lift give me a surprised look?", "No. Modern techniques reposition the deep tissue plane to a natural anatomical level rather than over-tightening skin."],
      ["How long do results last?", "Endoscopic brow lift results typically last 10 to 12 years or longer."]
    ]
  },
  {
    path: "/rhinoplasty-utah-county",
    title: "Rhinoplasty",
    eyebrow: "Rhinoplasty in Utah County",
    h1: "Rhinoplasty | Structural & Functional Nose Surgery",
    pageTitle: "Rhinoplasty (Nose Surgery) in Utah County, Utah | Functional & Aesthetic Precision",
    metaDescription:
      "Balance facial proportions and improve breathing with custom rhinoplasty. Learn about structural nose surgery, open vs closed techniques, recovery, and pricing.",
    image: "/assets/gallery-rhinoplasty.webp",
    imageAlt: "Rhinoplasty before and after result",
    introHeading: "Harmonies of Form & Function: Advanced Structural Rhinoplasty",
    intro: [
      "The nose defines central facial harmony and serves as the primary pathway for airflow. Subtle changes in bridge height, tip shape, or nasal width can shift the balance of the entire face.",
      "Modern structural rhinoplasty avoids over-resection. Cartilage grafts and preservation-minded techniques support the nasal framework while refining shape.",
      "The goal is a nose that complements your facial proportions and protects or improves breathing for long-term stability."
    ],
    highlights: [
      ["Balanced nasal refinement", "procedure-overview"],
      ["Structural nose anatomy", "nose-anatomy"],
      ["Functional airway restoration", "airway-function"],
      ["Ideal candidates", "candidates"],
      ["Rhinoplasty recovery", "recovery"],
      ["Natural nasal results", "faqs"]
    ],
    anatomyId: "nose-anatomy",
    anatomyTitle: "Anatomical Foundations",
    anatomy: [
      ["Nasal Bones", "Form the rigid upper third of the nasal bridge."],
      ["Upper Lateral Cartilages", "Form the middle bridge and internal nasal valve."],
      ["Lower Lateral Cartilages", "Shape tip projection, rotation, and definition."],
      ["Nasal Septum", "The central wall dividing the left and right nasal passages."]
    ],
    comparisonId: "airway-function",
    comparisonTitle: "Addressing Airway Function: Septorhinoplasty",
    comparisonHeaders: ["Technique", "Primary Purpose", "Benefit"],
    comparison: [
      ["Septoplasty", "Straightens a deviated septum.", "Opens blocked internal nasal passages."],
      ["Turbinate Reduction", "Reduces enlarged airway lining.", "Helps relieve persistent congestion."],
      ["Spreader Grafting", "Rebuilds narrow internal nasal valves.", "Prevents collapse during deep breathing."]
    ],
    candidates: [
      "A dorsal hump, crooked bridge, wide nasal bones, or tip concerns.",
      "A nose that feels out of proportion with the rest of the face.",
      "Breathing obstruction from septal deviation, valve collapse, or turbinate enlargement.",
      "Patients seeking aesthetic refinement with durable structural support."
    ],
    steps: [
      ["Access incision", "Incisions are selected based on open or closed surgical planning."],
      ["Framework exposure", "Soft tissue is carefully lifted from bone and cartilage."],
      ["Bridge refinement", "Bone and cartilage humps are reduced with precision instruments when needed."],
      ["Tip support and grafting", "Cartilage grafts help establish stable tip projection and symmetry."],
      ["Airway optimization", "Septal and turbinate issues are corrected under direct visualization."],
      ["Closure and splinting", "Incisions are closed and an external protective splint is applied."]
    ],
    recoveryTitle: "Recovery Timeline & What to Expect",
    recovery: [
      ["Week 1", "An external splint is worn for 7 days and removed at the first follow-up."],
      ["Weeks 2-4", "Bruising usually resolves and much of the early swelling improves."],
      ["Months 2-12", "Bridge swelling settles sooner, while tip refinement continues gradually."],
      ["Long term", "Structural support helps maintain nasal shape and airway function."]
    ],
    faqs: [
      ["Is rhinoplasty painful?", "Most patients describe congestion and pressure more than pain during the first week."],
      ["Can rhinoplasty improve breathing?", "Yes. When airway anatomy is corrected at the same time, septorhinoplasty can improve nasal airflow."]
    ]
  },
  {
    path: "/fractional-co2-laser-resurfacing-utah-county",
    title: "Laser Skin Resurfacing",
    eyebrow: "Fractional CO2 Laser Resurfacing in Utah County",
    h1: "Fractional CO2 Laser Resurfacing | Advanced Skin Renewal",
    pageTitle: "Fractional CO2 Laser Resurfacing in Utah County, Utah | Advanced Skin Renewal",
    metaDescription:
      "Restore youthful texture, reduce deep wrinkles, and address sun damage with targeted fractional CO2 laser resurfacing. Discover recovery timelines and expected results.",
    introHeading: "Renewing Skin Texture & Collagen at the Cellular Level",
    intro: [
      "Surgical lifting repositions deeper tissue, but it does not change pore size, surface texture, sun damage, acne scarring, or fine etched lines.",
      "Fractional CO2 laser resurfacing uses a precise 10,600 nm wavelength to create microscopic thermal treatment zones that remove damaged tissue while preserving surrounding bridges of skin.",
      "This stimulates new collagen and elastin remodeling for smoother texture, tighter skin, and more even tone."
    ],
    highlights: [
      ["Skin texture renewal", "procedure-overview"],
      ["CO2 laser technology", "laser-technology"],
      ["Laser modality comparison", "laser-comparison"],
      ["Ideal candidates", "candidates"],
      ["Laser recovery", "recovery"],
      ["Combination treatments", "faqs"]
    ],
    anatomyId: "laser-technology",
    anatomyTitle: "Fractional CO2 Laser Technology",
    anatomy: [
      ["Mechanism", "Targets water within skin cells to create controlled microscopic ablative columns."],
      ["Primary Advantage", "Improves tightening, deep wrinkles, and long-term collagen remodeling."],
      ["Best For", "Advanced photoaging, perioral lines, severe sun damage, and acne scars."]
    ],
    comparisonId: "laser-comparison",
    comparisonTitle: "Comparison: Laser Resurfacing Modalities",
    comparisonHeaders: ["Feature", "Fractional CO2 Laser", "Non-Ablative Laser"],
    comparison: [
      ["Depth of Action", "Microscopic columns into deeper dermis.", "Dermis treatment while leaving the epidermis intact."],
      ["Skin Tightening", "High structural contraction.", "Mild to moderate improvement."],
      ["Social Downtime", "Often 7 to 10 days.", "Often 1 to 3 days."],
      ["Treatments Needed", "Often a single focused session.", "Usually a series of treatments."],
      ["Anesthesia", "Topical numbing with nerve blocks or sedation depending on depth.", "Topical numbing cream."]
    ],
    candidates: [
      "Deep lip lines, crow's feet, and crinkled eyelid skin.",
      "Sun spots, freckling, leathery texture, or uneven pigmentation.",
      "Acne scars or other atrophic scars.",
      "Crepey lower face, neck, or chest skin.",
      "Patients combining skin renewal with facial surgery."
    ],
    stepsTitle: "Step-by-Step Treatment Execution",
    steps: [
      ["Anesthetic preparation", "Topical numbing and targeted nerve blocks are used for comfort."],
      ["Ocular safety", "Protective shields or eyewear protect the eyes."],
      ["Parameter customization", "Energy, density, and depth are tailored to each facial zone."],
      ["Fractional scanning", "The handpiece creates microscopic treatment columns across the skin."],
      ["Healing dressing", "Protective ointment maintains a clean, hydrated skin barrier."]
    ],
    recovery: [
      ["Days 1-3", "Skin appears red with mild swelling and requires frequent soaks and ointment."],
      ["Days 4-7", "Outer layers peel, revealing fresh pink skin."],
      ["Days 8-14", "Pinkness softens and mineral makeup may be used when approved."],
      ["Ongoing", "Strict daily sun protection is essential to prevent hyperpigmentation."]
    ],
    faqs: [
      ["Is fractional CO2 laser resurfacing painful?", "With modern numbing, nerve blocks, and cooling, discomfort is usually manageable and similar to a sunburn afterward."],
      ["Can laser resurfacing be combined with surgery?", "Yes. It is often paired with facelift or eyelid surgery to address structure and skin quality together."]
    ]
  },
  {
    path: "/otoplasty-utah-county",
    title: "Otoplasty",
    eyebrow: "Otoplasty in Utah County",
    h1: "Otoplasty | Ear Reshaping & Pinning Surgery",
    pageTitle: "Otoplasty (Ear Reshaping) in Utah County, Utah | Natural Ear Contouring",
    metaDescription:
      "Correct protruding or asymmetrical ears with precision otoplasty. Explore surgical techniques, pediatric vs adult care, recovery, and long-term results.",
    introHeading: "Restoring Natural Balance & Symmetry to the Outer Ear",
    intro: [
      "Prominent or asymmetric ears can draw attention away from the rest of the face and cause self-consciousness in children and adults.",
      "Otoplasty reshapes, repositions, and proportionalizes the ears through hidden incisions behind the ear.",
      "Cartilage-sparing techniques recreate natural folds and set the ear closer to the scalp while avoiding an over-pinned appearance."
    ],
    highlights: [
      ["Natural ear contouring", "procedure-overview"],
      ["Ear anatomy", "ear-anatomy"],
      ["Cartilage-sparing technique", "otoplasty-technique"],
      ["Children and adult candidates", "candidates"],
      ["Otoplasty recovery", "recovery"],
      ["Permanent results", "faqs"]
    ],
    anatomyId: "ear-anatomy",
    anatomyTitle: "Key Anatomical Landmarks",
    anatomy: [
      ["Antihelical Fold", "The inner fold that helps bend the outer rim back toward the head."],
      ["Conchal Bowl", "The deep cartilage basin that can push the ear outward when overdeveloped."],
      ["Lobule", "The soft earlobe, which may project outward and require subtle re-alignment."]
    ],
    comparisonId: "otoplasty-technique",
    comparisonTitle: "Otoplasty Technique Cartilage-Sparing Features",
    comparisonHeaders: ["Feature", "Cartilage-Sparing Approach", "Benefit"],
    comparison: [
      ["Surgical Approach", "Uses precise internal permanent sutures.", "Reshapes cartilage without harsh flattening."],
      ["Edge Contours", "Creates smooth, continuous curves.", "Maintains a natural ear shape."],
      ["Incisions", "Hidden behind the ear.", "Scars remain concealed."],
      ["Long-Term Stability", "Supported by internal mattress sutures.", "Excellent durability."]
    ],
    candidates: [
      "Children age 5 and older with ear cartilage firm enough to hold reshaping sutures.",
      "Adults bothered by protruding, wide, or asymmetric ears.",
      "Ears projecting noticeably from the scalp.",
      "Ear shape altered by prior trauma."
    ],
    steps: [
      ["Hidden access incision", "A fine incision is placed in the natural crease behind the ear."],
      ["Cartilage sculpting", "Cartilage is exposed and gently shaped when needed."],
      ["Antihelical fold creation", "Permanent sutures bend cartilage into a smooth natural fold."],
      ["Conchal bowl reduction", "Excess central cartilage is set back or reduced when needed."],
      ["Precision closure", "Skin is closed carefully with incisions hidden from view."]
    ],
    recoveryTitle: "Recovery Timeline & Protective Care",
    recovery: [
      ["Week 1", "A padded headband dressing protects the new contours for 5 to 7 days."],
      ["Weeks 2-4", "A light headband is worn at night to protect the ears while sleeping."],
      ["Children", "School often resumes after about 7 days, with contact sports paused."],
      ["Adults", "Most routine activities resume as comfort allows."]
    ],
    faqs: [
      ["Will my ears look pinned back or unnatural?", "No. Modern suture techniques rebuild natural folds while preserving a normal space behind the ear rim."],
      ["Are otoplasty results permanent?", "Yes. Internal sutures and maturing scar tissue provide long-term support."]
    ]
  },
  {
    path: "/orthognathic-jaw-surgery-utah-county",
    title: "Orthognathic Jaw Surgery",
    eyebrow: "Jaw Surgery in Utah County",
    h1: "Orthognathic (Jaw) Surgery | Corrective Jaw & Facial Skeletal Surgery",
    pageTitle: "Orthognathic (Jaw) Surgery in Utah County, Utah | Corrective Jaw Alignment",
    metaDescription:
      "Correct bite misalignments, facial asymmetry, and breathing issues with orthognathic jaw surgery. Explore Le Fort, BSSO, and genioplasty procedures, recovery, and benefits.",
    introHeading: "Restoring Skeletal Balance, Airway Function & Facial Harmony",
    intro: [
      "Upper and lower jaw discrepancies affect much more than dental bite. They can influence chewing, speech, TMJ symptoms, airway health, and overall facial balance.",
      "Orthodontics can align teeth within bone, but significant skeletal differences require surgical repositioning of the jawbones.",
      "Orthognathic surgery coordinates jaw movement with orthodontic care to improve bite mechanics, airway space, and facial harmony."
    ],
    highlights: [
      ["Balanced jaw alignment", "procedure-overview"],
      ["Jaw surgery procedures", "jaw-procedures"],
      ["Surgery vs orthodontics alone", "jaw-comparison"],
      ["Ideal candidates", "candidates"],
      ["Jaw surgery recovery", "recovery"],
      ["Airway and bite improvement", "faqs"]
    ],
    anatomyId: "jaw-procedures",
    anatomyTitle: "Surgical Mechanics: Anatomical Procedures Breakdown",
    anatomy: [
      ["Le Fort I Osteotomy", "Mobilizes the upper jaw through hidden intraoral incisions to correct maxillary position."],
      ["BSSO", "Splits and repositions the lower jaw to correct severe overbite, underbite, or asymmetry."],
      ["Osseous Genioplasty", "Repositions the chin bone to improve projection, height, or symmetry."]
    ],
    comparisonId: "jaw-comparison",
    comparisonTitle: "Orthognathic Surgery vs. Orthodontics Alone",
    comparisonHeaders: ["Feature", "Orthodontics Alone", "Combined Orthognathic Surgery"],
    comparison: [
      ["Primary Scope", "Moves teeth within existing bone limits.", "Moves jawbones and teeth into balance."],
      ["Skeletal Correction", "Cannot correct underlying bone discrepancy.", "Corrects severe skeletal imbalance directly."],
      ["Facial Profile", "Minimal effect on facial profile.", "Improves profile, jawline, and chin projection."],
      ["Airway Impact", "Minimal effect on upper airway space.", "Can expand the pharyngeal airway."],
      ["Treatment Stability", "Higher relapse risk in severe skeletal cases.", "Stable, long-term skeletal results."]
    ],
    candidates: [
      "Severe overbite, underbite, crossbite, or open bite.",
      "Obstructive sleep apnea related to jaw position.",
      "Facial asymmetry, off-center chin, or uneven jawline.",
      "Gummy smile or long-face pattern caused by maxillary position.",
      "Chronic difficulty biting, chewing, or swallowing comfortably."
    ],
    stepsIntro: "Jaw surgery uses pre-operative 3D planning and custom guides for high precision.",
    steps: [
      ["3D virtual planning", "CT imaging creates a model for simulating bone movements before surgery."],
      ["Intraoral access", "Surgical cuts are placed inside the mouth, avoiding external facial scars."],
      ["Precision osteotomies", "Guided cuts mobilize jaw segments while protecting teeth roots and nerves."],
      ["Skeletal realignment", "Custom splints help lock in a harmonious bite."],
      ["Rigid fixation", "Titanium plates and screws secure the jawbones in their new positions."]
    ],
    recovery: [
      ["Week 1", "A soft liquid diet, head elevation, elastics, and close monitoring support early healing."],
      ["Weeks 2-4", "Swelling decreases and patients transition to non-chew soft foods."],
      ["Weeks 6-12", "Bone healing strengthens and food texture gradually advances."],
      ["Months 3-6", "Orthodontic fine-tuning continues to refine the final bite."]
    ],
    faqs: [
      ["Will my jaws be wired shut?", "In most modern cases, no. Rigid fixation allows speech and hygiene during recovery."],
      ["Can jaw surgery improve sleep apnea?", "Yes. Maxillomandibular advancement can expand the airway and improve obstructive sleep apnea in appropriate patients."]
    ]
  },
  {
    path: "/subnasal-lip-lift-utah-county",
    title: "Subnasal Lip Lift",
    eyebrow: "Subnasal Lip Lift in Utah County",
    h1: "Subnasal Lip Lift | Subnasal Lip Shortening",
    pageTitle: "Subnasal Lip Lift in Utah County, Utah | Permanent Lip Rejuvenation",
    metaDescription:
      "Shorten an elongated philtrum, increase natural upper lip fullness, and expose your teeth naturally. Learn about bullhorn lip lift surgery, recovery, and results.",
    introHeading: "Restoring Youthful Proportions to the Central Lower Face",
    intro: [
      "An attractive upper lip is shaped by vertical height, Cupid's bow contour, and natural pink lip show.",
      "With age, the upper lip can lengthen, roll inward, and cover the upper teeth. Filler may add volume, but it cannot shorten an elongated philtrum.",
      "A subnasal lip lift removes a small strip of skin beneath the nose to lift the upper lip, increase vermilion show, and improve central facial balance."
    ],
    highlights: [
      ["Permanent lip rejuvenation", "procedure-overview"],
      ["Anatomical lip benefits", "lip-benefits"],
      ["Lip lift vs filler", "lip-comparison"],
      ["Ideal candidates", "candidates"],
      ["Lip lift recovery", "recovery"],
      ["Scar and smile questions", "faqs"]
    ],
    anatomyId: "lip-benefits",
    anatomyTitle: "Key Anatomical Benefits of a Surgical Lip Lift",
    anatomy: [
      ["Philtrum Shortening", "Reduces the long vertical distance between the nose and upper lip."],
      ["Increased Vermilion Show", "Unrolls the upper lip outward without synthetic fillers."],
      ["Incisor Show Restoration", "Can reveal more upper tooth display at rest."],
      ["Cupid's Bow Definition", "Sharpens and lifts the central peaks of the lip."]
    ],
    comparisonId: "lip-comparison",
    comparisonTitle: "Surgical Lip Lift vs. Dermal Lip Fillers",
    comparisonHeaders: ["Feature", "Subnasal Bullhorn Lip Lift", "Dermal Lip Fillers"],
    comparison: [
      ["Primary Mechanism", "Shortens the skin gap and lifts tissue vertically.", "Expands tissue volume with hyaluronic acid gel."],
      ["Philtrum Length", "Permanently shortens vertical distance.", "Can weigh down or elongate a long philtrum."],
      ["Tooth Show", "Increases natural tooth display at rest.", "May hide teeth under added lip weight."],
      ["Longevity", "Permanent result.", "Temporary, usually 6 to 12 months."],
      ["Best For", "Long philtrums, thin lips, and age-related lip elongation.", "Short philtrums needing subtle volume."]
    ],
    candidates: [
      "A nose-to-lip distance that appears elongated.",
      "Upper teeth hidden when the mouth is relaxed.",
      "An inwardly rolled upper lip with limited vermilion show.",
      "Patients tired of temporary filler or filler migration."
    ],
    steps: [
      ["Precision marking", "A bullhorn-shaped incision follows the natural curves beneath the nostrils."],
      ["Local anesthesia", "Targeted numbing keeps the in-office procedure comfortable."],
      ["Tissue excision", "A precise strip of skin and tissue is removed."],
      ["Deep anchoring", "Deep sutures reduce tension on the skin surface."],
      ["Concealed closure", "Fine sutures place the incision within the shadow of the nasal base."]
    ],
    recovery: [
      ["Days 1-3", "Mild swelling and tightness are expected; soft foods minimize lip movement."],
      ["Days 5-7", "Sutures are removed and the incision may be covered once healed."],
      ["Weeks 2-6", "Swelling resolves and the upper lip relaxes into its final position."],
      ["Long term", "The scar fades within the natural crease beneath the nose."]
    ],
    faqs: [
      ["Will the scar under my nose be noticeable?", "With deep anchoring and tension-free closure, the incision usually heals as a faint line hidden beneath the nose."],
      ["Will a lip lift affect how I smile?", "The smile may feel tight early on, then returns naturally as swelling softens."]
    ]
  },
  {
    path: "/facial-fat-grafting-utah-county",
    title: "Facial Fat Grafting",
    eyebrow: "Facial Fat Grafting in Utah County",
    h1: "Facial Fat Grafting | Autologous Fat Transfer & Volume Restoration",
    pageTitle: "Facial Fat Grafting in Utah County, Utah | Autologous Volume Restoration",
    metaDescription:
      "Restore lost volume naturally using your body's own living fat cells. Learn about facial fat transfer, micro-fat vs nano-fat techniques, recovery, and long-term results.",
    introHeading: "Restoring Youthful Volume with Living Cellular Tissue",
    intro: [
      "Facial aging includes more than skin laxity. Deep fat compartments in the temples, cheeks, tear troughs, and jawline shrink over time, creating hollowing.",
      "Facial fat grafting restores volume using your own living fat cells harvested from another area of the body.",
      "Surviving graft cells become part of the facial architecture, while regenerative cell fractions can improve skin quality, texture, and tone."
    ],
    highlights: [
      ["Natural volume restoration", "procedure-overview"],
      ["Micro-fat and nano-fat", "fat-processing"],
      ["Fat grafting vs fillers", "fat-comparison"],
      ["Ideal candidates", "candidates"],
      ["Fat transfer recovery", "recovery"],
      ["Permanent volume", "faqs"]
    ],
    anatomyId: "fat-processing",
    anatomyTitle: "Cellular Processing: Micro-Fat vs. Nano-Fat Harvesting",
    anatomy: [
      ["Micro-Fat Grafting", "Purified structural fat is placed deeply to restore temples, cheeks, tear troughs, and hollow areas."],
      ["Nano-Fat Grafting", "Emulsified fat concentrates regenerative cells and growth factors for skin quality improvement."],
      ["Layered Placement", "Tiny micro-droplets are placed across multiple anatomical planes to support graft survival."]
    ],
    comparisonId: "fat-comparison",
    comparisonTitle: "Autologous Fat Transfer vs. Dermal Fillers",
    comparisonHeaders: ["Feature", "Facial Fat Grafting", "Hyaluronic Acid Fillers"],
    comparison: [
      ["Material Source", "Your own living fat cells and stem cells.", "Synthetic hyaluronic acid gel."],
      ["Longevity", "Permanent surviving fat remains indefinitely.", "Temporary, often 6 to 18 months."],
      ["Skin Quality", "Stem cells may stimulate collagen and repair.", "Volume expansion only."],
      ["Treatment Scope", "Comprehensive facial volume restoration.", "Targeted zone filling."],
      ["Downtime", "Often 7 to 10 days of mild swelling.", "Minimal to no downtime."]
    ],
    candidates: [
      "Sunken cheeks, deep nasolabial folds, or tear trough hollows.",
      "Temporal hollowing and a gaunt facial shape.",
      "Lower facial atrophy, thinning lips, or marionette lines.",
      "Patients combining fat transfer with facelift or blepharoplasty.",
      "Crepey skin that may benefit from regenerative nano-fat."
    ],
    steps: [
      ["Gentle donor harvesting", "Fat is harvested with low-pressure technique from areas such as the abdomen, flanks, or thighs."],
      ["Purification", "Harvested tissue is filtered or centrifuged to isolate healthy fat cells."],
      ["Targeted micro-injections", "Blunt cannulas place fat in tiny passes near blood supply."],
      ["Sculpting and contour check", "Volume is layered to match natural youth contours and expected absorption."],
      ["Recovery guidance", "Donor and facial sites are protected while grafts establish blood supply."]
    ],
    recoveryTitle: "Recovery Timeline & Cellular Integration",
    recovery: [
      ["Days 1-3", "Mild facial fullness and donor site soreness are common."],
      ["Days 4-7", "Swelling peaks and begins to settle; light routines often resume."],
      ["Weeks 2-12", "Transferred fat establishes blood supply and stabilizes."],
      ["Long term", "Surviving fat cells become a permanent part of facial structure."]
    ],
    faqs: [
      ["Is facial fat transfer permanent?", "Yes. Fat cells that establish blood supply survive permanently like other fat cells."],
      ["Can fat grafting be combined with a facelift?", "Yes. Combining lifting with volume restoration can create more comprehensive rejuvenation."]
    ]
  },
  {
    path: "/facial-augmentation-utah-county",
    title: "Facial Augmentation",
    eyebrow: "Facial Augmentation in Utah County",
    h1: "Facial Augmentation | Custom Chin, Cheek, Temple Implants",
    pageTitle: "Facial Augmentation in Utah County, Utah | Chin & Cheek Implants",
    metaDescription:
      "Enhance bone structure, correct a weak chin, and build defined cheekbones with custom facial implants. Explore materials, hidden incision approaches, recovery, and results.",
    introHeading: "Structural Bone Balance & Profile Definition",
    intro: [
      "A strong, balanced facial skeleton forms the foundation for facial harmony. Fillers and lifting procedures cannot fully correct an underlying structural bone deficiency.",
      "A recessed chin can make the nose look larger and obscure jawline definition. Flat cheekbones can leave the midface unsupported.",
      "Facial augmentation uses solid, biocompatible implants to create defined cheekbones, stronger chin projection, and balanced facial proportions."
    ],
    highlights: [
      ["Profile definition", "procedure-overview"],
      ["Implant materials", "implant-materials"],
      ["Implants vs fillers", "augmentation-comparison"],
      ["Ideal candidates", "candidates"],
      ["Implant recovery", "recovery"],
      ["Natural feel", "faqs"]
    ],
    anatomyId: "implant-materials",
    anatomyTitle: "Implant Biomaterials & Strategic Placement",
    anatomy: [
      ["Solid Flexible Silicone", "Smooth, biocompatible, and easily contoured for precise placement."],
      ["Porous Polyethylene", "A porous material that allows tissue ingrowth for secure positioning."],
      ["Custom 3D Implants", "Patient-specific implants manufactured from CT planning for complex asymmetry."]
    ],
    comparisonId: "augmentation-comparison",
    comparisonTitle: "Facial Implants vs. Temporary Dermal Fillers",
    comparisonHeaders: ["Feature", "Surgical Facial Implants", "Temporary Fillers"],
    comparison: [
      ["Primary Scope", "Restructures underlying bone contours.", "Expands soft tissue above bone."],
      ["Longevity", "Permanent lifelong solution.", "Temporary and requires repeat injections."],
      ["Structural Support", "Firm definition that mimics natural bone.", "Gel volume can spread or soften over time."],
      ["Cost Efficiency", "Single investment with long-lasting results.", "Recurring cost over repeated treatments."],
      ["Incisions", "Small hidden incisions inside the mouth or under the chin.", "Needle punctures only."]
    ],
    candidates: [
      "Weak or recessed chin on profile view.",
      "Flat cheekbones or limited midface structure.",
      "Ill-defined jawline or limited separation between chin, jaw, and neck.",
      "Facial asymmetry from skeletal imbalance.",
      "Patients combining chin augmentation with rhinoplasty for profile balance."
    ],
    steps: [
      ["Hidden incisions", "Chin implants use a small under-chin or intraoral incision; cheek implants are placed through the mouth."],
      ["Subperiosteal pocket creation", "A precise pocket is created directly over the bone."],
      ["Positioning and alignment", "The implant is centered over key landmarks and checked for symmetry."],
      ["Secure fixation", "Titanium micro-screws can secure the implant to prevent migration."],
      ["Closure", "Layers are closed with fine dissolvable sutures."]
    ],
    recoveryTitle: "Recovery Timeline & Aftercare",
    recovery: [
      ["Week 1", "Mild tightness and swelling are expected; soft foods and rinses protect intraoral incisions."],
      ["Weeks 2-4", "Swelling resolves quickly and definition becomes more visible."],
      ["Days 7-10", "Many patients return to work and social activity."],
      ["Long term", "Implants settle into a stable structural contour."]
    ],
    faqs: [
      ["Can a chin implant move out of place?", "Secure pocket placement and fixation can lock the implant in position against the bone."],
      ["Will a facial implant feel unnatural?", "No. Implants sit beneath muscle and soft tissue and are designed to feel like natural bone contour."]
    ]
  },
  {
    path: "/facial-injectables-utah-county",
    title: "Facial Injectables",
    eyebrow: "Facial Injectables in Utah County",
    h1: "Facial Injectables | Botox, Dermal Fillers & Biostimulators",
    pageTitle: "Facial Injectables in Utah County, Utah | Botox, Fillers & Biostimulators",
    metaDescription:
      "Soften expression lines, restore volume, and stimulate natural collagen with targeted facial injectables. Explore neuromodulators, fillers, and biostimulators.",
    introHeading: "Non-Surgical Precision: Smoothing, Volumizing & Biostimulation",
    intro: [
      "Modern non-surgical facial rejuvenation is precise and anatomy-driven. Injectables can soften lines, restore volume, refine contours, and help maintain facial youth.",
      "Treatment planning depends on understanding three categories: neuromodulators, hyaluronic acid fillers, and regenerative biostimulators.",
      "Under the care of a facial surgeon, injectable treatments are tailored to preserve natural movement and avoid an overfilled look."
    ],
    highlights: [
      ["Natural injectable results", "procedure-overview"],
      ["Injectable categories", "injectable-categories"],
      ["Botox vs fillers vs biostimulators", "injectables-comparison"],
      ["Ideal candidates", "candidates"],
      ["Injectable aftercare", "recovery"],
      ["Reversibility and movement", "faqs"]
    ],
    anatomyId: "injectable-categories",
    anatomyTitle: "Injectable Categories & Anatomical Targets",
    anatomy: [
      ["Neuromodulators", "Botox, Dysport, Xeomin, and Daxxify relax muscles that create dynamic wrinkles."],
      ["Hyaluronic Acid Fillers", "Juvederm and Restylane restore immediate volume in lips, tear troughs, folds, and jawline."],
      ["Regenerative Biostimulators", "Sculptra and Radiesse stimulate collagen production for gradual firmness and volume support."]
    ],
    comparisonId: "injectables-comparison",
    comparisonTitle: "Comparison: The Three Categories of Injectables",
    comparisonHeaders: ["Feature", "Neuromodulators", "HA Fillers / Biostimulators"],
    comparison: [
      ["Primary Action", "Relaxes dynamic muscles.", "Restores volume or stimulates collagen."],
      ["Onset", "Usually 3 to 7 days.", "Fillers are immediate; biostimulators develop gradually."],
      ["Reversibility", "Wears off naturally.", "HA fillers can be dissolved; biostimulators fade gradually."],
      ["Treatment Goal", "Smooths motion lines and prevents deeper wrinkles.", "Sculpts features and restores structural support."],
      ["Downtime", "Minimal.", "Minimal, with possible swelling or bruising."]
    ],
    candidates: [
      "Preventative wrinkle softening in the 20s and 30s.",
      "Lip border definition, chin sharpening, or under-eye smoothing.",
      "Volume maintenance for patients in their 40s and beyond.",
      "Maintenance after prior facial surgery.",
      "Patients seeking non-surgical refinement with minimal downtime."
    ],
    stepsTitle: "Step-by-Step Treatment & Anatomy-First Technique",
    steps: [
      ["Anatomic assessment", "Muscle vectors and volume loss points are mapped during natural expression."],
      ["Comfort preparation", "Topical numbing or cooling is used when appropriate."],
      ["Vascular mapping", "Needle and cannula paths are planned around important blood vessels."],
      ["Precision injection", "Product is placed at specific anatomical depths."],
      ["Smoothing and review", "Treated areas are checked for symmetry and smooth integration."]
    ],
    recoveryTitle: "Recovery & Post-Treatment Guidelines",
    recovery: [
      ["First 24-48 hours", "Mild redness, swelling, or bruising can occur at access sites."],
      ["Activity limits", "Avoid strenuous workouts, saunas, hot tubs, and heavy alcohol for 24 hours."],
      ["Pressure precautions", "Avoid pressing firmly on injected zones early after treatment."],
      ["Results", "Neuromodulators settle in days; fillers are immediate; biostimulators build gradually."]
    ],
    faqs: [
      ["Will my face look frozen or overfilled?", "No. Precise micro-dosing and anatomy-based planning preserve movement and subtle enhancement."],
      ["Can dermal fillers be dissolved?", "Yes. Hyaluronic acid fillers can be dissolved with hyaluronidase when appropriate."]
    ]
  }
];

const process = [
  ["Schedule", "Request a private consultation online or by phone."],
  ["Consult", "Meet with Dr. Varner to discuss your goals and options."],
  ["Plan", "Receive a personalized treatment plan and clear next steps."],
  ["Procedure", "Move forward with confidence and a thoughtful recovery plan."]
];

const galleryItems = [
  {
    title: "Upper Blepharoplasty & Brow Lift",
    image: "/assets/gallery-upper-bleph-brow-lift.webp",
    fullImage: "/assets/gallery-upper-bleph-brow-lift.png"
  },
  {
    title: "Isolated Deep Neck Lift",
    image: "/assets/gallery-isolated-deep-neck-lift.webp",
    fullImage: "/assets/gallery-isolated-deep-neck-lift.png"
  },
  {
    title: "Rhinoplasty",
    image: "/assets/gallery-rhinoplasty.webp",
    fullImage: "/assets/gallery-rhinoplasty.png"
  },
  {
    title: "Isolated Deep Neck Lift",
    image: "/assets/gallery-isolated-deep-neck-lift-2.webp",
    fullImage: "/assets/gallery-isolated-deep-neck-lift-2.png"
  },
  {
    title: "Upper Blepharoplasty",
    image: "/assets/gallery-upper-blepharoplasty.webp",
    fullImage: "/assets/gallery-upper-blepharoplasty.png"
  }
];

const practiceLocations = [
  {
    city: "Spanish Fork",
    address: "128 W 900 N Ste. A, Spanish Fork, UT 84660",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=128%20W%20900%20N%20Ste.%20A%2C%20Spanish%20Fork%2C%20UT%2084660",
    embedUrl: "https://maps.google.com/maps?q=128%20W%20900%20N%20Ste.%20A%2C%20Spanish%20Fork%2C%20UT%2084660&output=embed"
  },
  {
    city: "American Fork",
    address: "48 N 1100 E A, American Fork, UT 84003",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=48%20N%201100%20E%20A%2C%20American%20Fork%2C%20UT%2084003",
    embedUrl: "https://maps.google.com/maps?q=48%20N%201100%20E%20A%2C%20American%20Fork%2C%20UT%2084003&output=embed"
  }
];

const legalDocuments = {
  privacy: {
    title: "Privacy Policy",
    content: `Effective Date: June 10, 2026

Introduction
Welcome to Varner Facial Plastics & Jaw Surgery PLLC ("we," "us," or "our"). We are committed to protecting the privacy and security of your personal and medical information. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website, use our Patient Portal, book appointments, or communicate with us electronically.

By accessing or using our website and services, you agree to the terms of this Privacy Policy.

1. Information We Collect
We may collect several types of information from and about users of our website, including:

• Personal Identification Information: Name, email address, phone number, mailing address, date of birth, and payment/billing details when you request an appointment, submit an intake form, or make a payment.
• Protected Health Information (PHI): Medical history, symptoms, clinical photographs, and signed consent forms that you voluntarily submit through our HIPAA-compliant patient portal or intake features powered by our electronic medical records system, 4D EMR.
• Technical and Usage Data: IP address, browser type, operating system, and tracking details collected via cookies to help improve website performance.

2. How We Use Your Information
We use the information we collect to:

• Schedule appointments, collect deposits, and facilitate virtual consultations (telehealth).
• Deliver and manage clinical intake forms, medical records, and surgical consents via our 4D EMR system.
• Send automated transaction confirmations, billing receipts, and administrative updates.
• Send appointment reminders, pre-operative instructions, and follow-up communications via email or SMS (text messaging).

3. SMS/Text Messaging Communication & Opt-Out
If you opt-in to receive text messages from us (such as appointment reminders or clinical follow-ups), we will use your mobile number strictly for those purposes.

• Consent: Mobile numbers collected for SMS communication and the explicit consent provided will not be shared, sold, or leased to third parties or affiliates for marketing or promotional purposes.
• Opt-Out: You can opt-out of text messages at any time by replying "STOP" to any text message you receive from us.

4. Sharing and Disclosure of Information
We treat your data with the highest level of confidentiality. We do not sell, rent, or trade your personal or health information. We only share information with:

• Service Providers: Trusted third-party vendors—such as our cloud-based software 4D EMR and integrated secure payment processors—who assist us in operating our practice, provided they are bound by strict Business Associate Agreements (BAAs) to maintain HIPAA compliance.
• Legal Requirements: When required by law, court order, or government regulation to protect the safety, rights, or property of our practice, patients, or the public.

5. HIPAA Compliance and Data Security
As a medical practice, we implement stringent administrative, physical, and technical safeguards to secure your Protected Health Information (PHI) in compliance with the Health Insurance Portability and Accountability Act (HIPAA). Data transmitted through our integrated 4D EMR system is encrypted both in transit and at rest. Please note, however, that standard email and web browsing are not fully secure; clinical information should only be submitted through our designated, secure portal.

6. Contact Information
If you have any questions or concerns regarding this Privacy Policy, please contact us at:

Varner Facial Plastics & Jaw Surgery
385-597-2007
office@drjohnvarner.com`
  },
  terms: {
    title: "Terms of Use",
    content: `Effective Date: June 10, 2026

Introduction
These Terms of Use govern your access to and use of the website, patient portal, and digital communication channels provided by Varner Facial Plastics & Jaw Surgery PLLC ("Practice," "we," "us," or "our"). By browsing this website, scheduling an appointment, or using our digital forms, you agree to comply with and be bound by these Terms. If you do not agree, please do not use this site.

1. No Medical Advice Provided via Website Content
The information, text, graphics, images, and descriptions of medical or cosmetic procedures (such as facelifts, rhinoplasty, or jaw surgery) found on this website are provided strictly for educational and informational purposes. They do not constitute medical advice, diagnosis, or a guarantee of treatment outcomes. Browsing this website or communicating with the Practice via web forms does not establish a doctor-patient relationship. A formal doctor-patient relationship is only established after an in-person or formal telehealth consultation and a signed treatment plan with our licensed provider. If you are experiencing a medical emergency, call 911 or visit the nearest emergency room immediately.

2. Patient Portal and Accounts
To complete intake forms, upload clinical photos, sign surgical consents, or access medical records, you may be directed to our secure Patient Portal powered by 4D EMR. You are responsible for:

• Maintaining the confidentiality of your portal username, password, and access codes.
• Providing accurate, current, and truthful information.
• Promptly notifying us of any unauthorized use or security breach of your account.

We reserve the right to terminate portal access or refuse service at our discretion.

3. SMS and Mobile Messaging Terms
By providing your mobile telephone number and opting in to receive communications, you expressly consent to receive transactional and operational text messages (including appointment confirmations, scheduling reminders, and follow-up alerts) from us via our 4D EMR communication platform.

• Message and data rates may apply depending on your mobile carrier.
• Message frequency varies based on your appointment schedule and interactions.
• To permanently stop receiving text messages, reply "STOP" to any message. For assistance, reply "HELP".

4. Online Scheduling and Payments
When booking appointments online, you may be required to pay a deposit or pre-payment. All financial transactions are securely processed through integrated, PCI-compliant vendors. Cancellation policies, refund eligibilities for deposits, and package terms are governed by our specific office financial policies provided during your onboarding.

5. Intellectual Property
All content on this website—including text, logos, procedure descriptions, layouts, graphics, and before-and-after photographs—is the property of the Practice or its content suppliers and is protected by United States copyright, trademark, and intellectual property laws. You may not copy, reproduce, or distribute any content without express written consent.

6. Limitation of Liability
To the fullest extent permitted by law, the Practice, its physicians, and staff shall not be liable for any direct, indirect, incidental, or consequential damages resulting from your use of, or inability to use, this website or the information contained herein.

7. Governing Law
These Terms of Use and any disputes arising out of your use of the website shall be governed by and construed in accordance with the laws of the State of Utah, without regard to its conflict of law principles.

8. Modifications
We reserve the right to modify these Terms of Use at any time without prior notice. Your continued use of the website following any changes constitutes acceptance of the updated Terms.`
  }
};

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [legalModal, setLegalModal] = useState(null);
  const closeMenu = () => setMenuOpen(false);
  const currentProcedurePage = procedurePages.find((page) => page.path === window.location.pathname);
  const isMomPage = window.location.pathname.replace(/\/$/, "") === "/meet-my-mom";
  const homePrefix = currentProcedurePage || isMomPage ? "/" : "";

  useEffect(() => {
    const openLegalFromHash = () => setLegalModal(legalHashMap[window.location.hash] ?? null);
    openLegalFromHash();
    window.addEventListener("hashchange", openLegalFromHash);
    return () => window.removeEventListener("hashchange", openLegalFromHash);
  }, []);

  useEffect(() => {
    if (!currentProcedurePage && window.location.hash) {
      window.requestAnimationFrame(() => {
        document.querySelector(window.location.hash)?.scrollIntoView();
      });
    }
  }, [currentProcedurePage]);

  useEffect(() => {
    document.title = isMomPage ? "Meet my Mom | Dr. John Varner" : currentProcedurePage?.pageTitle ?? "Facial Plastic Surgery & Jaw Surgery in Utah County | Dr. John Varner";
    const descriptionTag = document.querySelector('meta[name="description"]');
    if (descriptionTag) {
      descriptionTag.setAttribute(
        "content",
        isMomPage ? "Explore Dr. Varner's mother's face and neck lift journey through her story, Instagram videos, and before and after photographs." : currentProcedurePage?.metaDescription ??
          "Varner Facial Plastics & Jaw Surgery in Utah County provides facial plastic surgery, reconstructive surgery, jaw surgery, rhinoplasty, eyelid surgery, and deep plane facelift care with Dr. John Varner, MD, DDS."
      );
    }
  }, [currentProcedurePage, isMomPage]);

  const closeLegalModal = () => {
    setLegalModal(null);
    if (legalHashMap[window.location.hash]) {
      window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}#contact`);
    }
  };

  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <UtilityBar />
      <header className="sticky top-0 z-50 border-b border-charcoal/10 bg-ivory text-charcoal shadow-[0_1px_0_rgba(0,0,0,0.06)]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-6 lg:px-8">
          <a href="/" className="group flex min-w-0 shrink-0 items-center" onClick={closeMenu}>
            <LogoMark />
            <div className="sr-only">
              <p className="font-serif text-xl leading-none tracking-wide sm:text-2xl">
                Varner Facial Plastics & Jaw Surgery
              </p>
              <p className="mt-2 text-xs uppercase tracking-[0.24em] text-charcoal/55">
                Dr. John Varner · MD, DDS
              </p>
            </div>
          </a>

          <nav className="hidden shrink-0 items-center gap-5 whitespace-nowrap xl:flex" aria-label="Primary navigation">
            {navItems.map((item) => (
              <a key={item.href} href={item.href.startsWith("#") ? `${homePrefix}${item.href}` : item.href} className="nav-link">
                {item.label}
              </a>
            ))}
            <ExternalConsultationLink className="btn btn-solid">
              Schedule Consultation
            </ExternalConsultationLink>
          </nav>

          <button
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md border border-charcoal/15 text-charcoal xl:hidden"
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {menuOpen && (
          <nav className="border-t border-charcoal/10 px-5 pb-5 xl:hidden" aria-label="Mobile navigation">
            <div className="mx-auto grid max-w-7xl gap-3 pt-4">
              {navItems.map((item) => (
                <a key={item.href} href={item.href.startsWith("#") ? `${homePrefix}${item.href}` : item.href} className="mobile-link" onClick={closeMenu}>
                  {item.label}
                </a>
              ))}
              <ExternalConsultationLink className="btn btn-solid mt-2 justify-center" onClick={closeMenu}>
                Schedule Consultation
              </ExternalConsultationLink>
            </div>
          </nav>
        )}
      </header>

      <main id="top">
        {isMomPage ? (
          <MeetMyMom expanded />
        ) : currentProcedurePage ? (
          <ProcedurePage page={currentProcedurePage} />
        ) : (
          <>
            <Hero />
            <MeetMyMom />
            <TrustBar />
            <Procedures />
            <About />
            <Gallery />
            <ConsultationProcess />
            <Locations />
            <FinalCta />
          </>
        )}
      </main>

      <Footer onLegalClick={setLegalModal} homePrefix={homePrefix} />
      {legalModal && (
        <LegalModal document={legalDocuments[legalModal]} onClose={closeLegalModal} />
      )}
    </div>
  );
}

function MeetMyMom({ expanded = false }) {
  const reels = ["DfOGrj6xqfF", "DfvnJMLRQxZ", "De7YOLFRC1U"];

  return (
    <section id="meet-my-mom" className="section border-y border-line bg-[#12110f]" aria-labelledby="meet-my-mom-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow">A personal facelift journey</p>
          {expanded ? (
            <h1 id="meet-my-mom-title" className="heading mt-5">Meet my Mom</h1>
          ) : (
            <h2 id="meet-my-mom-title" className="heading mt-5">Meet my Mom</h2>
          )}
          <p className="mt-7 text-lg leading-8 text-ivory/75">
            After opening his new practice in Utah County, Dr. Varner's mother trusted him to perform her extended deep plane face and neck lift, awake under local anesthesia and Valium. At her eight-week update, she was healing beautifully. Follow her journey and ongoing healing progress on Instagram, and discover Dr. Varner's artistic eye and attention to detail in facial rejuvenation that aims to help you look like a refreshed version of yourself.
          </p>
          {expanded && (
            <div className="mt-7 space-y-6 text-left text-lg leading-8 text-ivory/75">
              <h2 className="font-serif text-4xl text-ivory">A journey built on trust</h2>
              <p>
                Choosing a surgeon is personal. For Dr. Varner's mother, that choice meant placing her trust in her son as he opened his new practice in Utah County. She underwent an extended deep plane face and neck lift while awake, with local anesthesia and Valium.
              </p>
              <h2 className="font-serif text-4xl text-ivory">Follow her healing progress</h2>
              <p>
                At her eight-week update, she was healing beautifully. These three Instagram reels offer a glimpse into her facelift journey. Follow Dr. Varner on Instagram for continued updates on her healing and more facial rejuvenation cases from the practice.
              </p>
              <h2 className="font-serif text-4xl text-ivory">An artistic eye for facial rejuvenation</h2>
              <p>
                Dr. Varner specializes in deep plane facelifts, with an emphasis on natural-looking facial rejuvenation. His artistic eye and attention to detail guide an individualized approach, with the goal of helping you look like a refreshed version of yourself.
              </p>
            </div>
          )}
          <ExternalConsultationLink className="btn btn-outline-light mt-8 justify-center">
            Request a complimentary consultation
          </ExternalConsultationLink>
          {!expanded && (
            <p className="mt-5">
              <a href="/meet-my-mom" className="text-base text-taupe underline underline-offset-4 hover:text-ivory">Read her full story</a>
            </p>
          )}
        </div>
        <div className="mt-12 grid min-w-0 gap-6 md:grid-cols-3">
          {reels.map((id, index) => (
            <article key={id} className="min-w-0 overflow-hidden rounded-2xl border border-line bg-charcoal">
              <a
                href={`https://www.instagram.com/reel/${id}/`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block text-center text-base font-medium text-ivory transition hover:text-taupe focus-visible:outline focus-visible:outline-2 focus-visible:outline-taupe focus-visible:outline-offset-[-2px]"
                aria-label={`Watch Meet my Mom reel ${index + 1} on Instagram (opens in a new tab)`}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-black">
                  <img
                    src={`/assets/meet-my-mom-reel-${index + 1}.png`}
                    alt={[
                      "Dr. Varner's mother's profile following facial rejuvenation",
                      "Before and after comparison at 5.5 weeks following surgery",
                      "Before and after comparison of the lower face and neck"
                    ][index]}
                    width="1080"
                    height="1350"
                    loading="lazy"
                    className="h-full w-full object-contain transition duration-300 group-hover:scale-[1.02]"
                  />
                  <span aria-hidden="true" className="absolute bottom-4 right-4 grid h-12 w-12 place-items-center rounded-full border border-white/50 bg-black/70 text-white shadow-lg">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z" /></svg>
                  </span>
                </div>
                <span className="flex min-h-14 items-center justify-center border-t border-line px-4 py-4">Watch on Instagram</span>
              </a>
            </article>
          ))}
        </div>
        <img
          src="/assets/meet-my-mom-billboard.png"
          alt="Meet my Mom: side-by-side before and after profile photographs from Dr. Varner's mother's face and neck lift. Varner Facial Plastics & Jaw Surgery."
          width="1500"
          height="416"
          loading="lazy"
          className="mt-10 h-auto w-full rounded-xl border border-line"
        />
        {expanded && (
          <div className="mx-auto mt-12 max-w-2xl text-center">
            <h2 className="font-serif text-4xl">Start your own conversation</h2>
            <p className="mt-5 text-lg leading-8 text-ivory/75">Meet with Dr. Varner to discuss your goals, questions, and a personalized approach to facial rejuvenation.</p>
            <ExternalConsultationLink className="btn btn-outline-light mt-7 justify-center">Request a complimentary consultation</ExternalConsultationLink>
            <p className="mt-6"><a href="/" className="text-taupe underline underline-offset-4 hover:text-ivory">Return to the homepage</a></p>
          </div>
        )}
      </div>
    </section>
  );
}

function ExternalConsultationLink({ className, children, onClick }) {
  return (
    <a className={className} href={consultationUrl} target="_blank" rel="noreferrer" onClick={onClick}>
      {children}
    </a>
  );
}

function UtilityBar() {
  return (
    <div className="bg-charcoal text-xs uppercase tracking-[0.22em] text-taupe">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between lg:px-8">
        <div className="flex flex-wrap items-center gap-x-8 gap-y-2">
          <a className="utility-link" href={`tel:${phone.replaceAll("-", "")}`}>
            <Phone size={14} />
            {phone}
          </a>
          <span className="flex items-center gap-2">
            <MapPin size={14} />
            Spanish Fork · American Fork, UTAH
          </span>
        </div>
      </div>
    </div>
  );
}

function LogoMark() {
  return (
    <span className="grid h-16 w-[300px] max-w-[62vw] shrink-0 place-items-center overflow-hidden bg-ivory text-charcoal sm:w-[420px] xl:w-[360px]">
      <img src="/assets/logo-horizontal.png" alt="" className="h-full w-full object-contain object-left" />
    </span>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-charcoal">
      <div className="hero-backdrop" />
      <div className="mx-auto grid min-h-[760px] max-w-7xl lg:grid-cols-[1.02fr_0.98fr]">
        <div className="flex flex-col justify-center px-5 py-16 sm:py-20 lg:px-8 lg:py-24">
          <p className="eyebrow">Board-Certified · Fellowship-Trained · Utah County</p>
          <h1 className="mt-8 font-serif text-6xl font-medium leading-[0.9] tracking-normal sm:text-7xl lg:text-8xl">
            Precision
            <br />
            Surgery.
            <br />
            <em className="text-taupe">Natural Results.</em>
          </h1>
          <p className="mt-7 text-sm uppercase tracking-[0.28em] text-mist">Dr. John Varner · MD, DDS</p>
          <p className="mt-8 max-w-2xl text-lg leading-8 text-ivory/75 sm:text-xl">
            Whether you are seeking a subtle cosmetic enhancement or a complex facial rejuvenation,
            our mission is to provide surgical excellence. My team and I are dedicated to your
            safety, your recovery, and helping you look and feel your absolute best.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <ExternalConsultationLink className="btn btn-outline-light">
              Schedule a consultation
              <ArrowRight size={18} />
            </ExternalConsultationLink>
            <a className="btn btn-dark" href="#procedures">
              View procedures
            </a>
          </div>
          <p className="mt-8 text-sm uppercase tracking-[0.28em] text-mist">
            Spanish Fork · American Fork · Utah County
          </p>
        </div>

        <div className="relative min-h-[560px] overflow-hidden bg-[#191919] lg:min-h-full">
          <ImageFallback
            src="/assets/dr-varner-scrubs.jpg"
            alt="Dr. John Varner in surgical scrubs"
            className="absolute inset-0 h-full w-full object-cover object-[50%_16%]"
            fallbackClassName="hero-portrait"
            label="Professional portrait"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/35 via-transparent to-charcoal/10" />
        </div>
      </div>
    </section>
  );
}

function ImageFallback({ src, alt, className, fallbackClassName, label }) {
  const [failed, setFailed] = useState(false);

  if (!failed) {
    return <img src={src} alt={alt} className={className} onError={() => setFailed(true)} />;
  }

  return (
    <div className={`${className} ${fallbackClassName}`} aria-label={alt} role="img">
      <span>{label}</span>
    </div>
  );
}

function TrustBar() {
  return (
    <section className="bg-charcoal px-3 pb-12 text-ivory sm:px-5">
      <div className="trust-grid mx-auto -mt-8 grid max-w-7xl overflow-hidden rounded-2xl border border-ivory/10 bg-[#2b2926] px-5 py-8 shadow-glow sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {credentials.map(([title, subtitle]) => (
          <div key={title} className="trust-cell flex min-h-[190px] flex-col items-center justify-center px-0 py-5 text-center sm:px-7 lg:min-h-[210px] lg:px-9">
            <p className="font-serif text-3xl leading-tight text-ivory lg:text-4xl">{title}</p>
            {subtitle && (
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-taupe">{subtitle}</p>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="section bg-charcoal">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.92fr_1.08fr] lg:gap-16 lg:px-8">
        <div className="relative min-h-[620px] overflow-hidden rounded-2xl bg-[#171717]">
          <ImageFallback
            src="/assets/dr-varner-suit.jpg"
            alt="Dr. John Varner in a professional suit"
            className="absolute inset-0 h-full w-full object-cover object-[50%_18%]"
            fallbackClassName="scrub-portrait"
            label="Surgical portrait"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-charcoal/45 via-transparent to-transparent" />
        </div>
        <div className="self-center">
          <p className="eyebrow">Training & Background</p>
          <h2 className="mt-5 whitespace-nowrap font-serif text-[3.25rem] font-medium leading-none tracking-normal sm:text-6xl lg:text-[4.5rem]">
            John Varner, MD, DDS
          </h2>
          <p className="mt-5 text-xl leading-8 text-ivory/58">
            Board-Certified Maxillofacial Surgeon
            <br />
            Fellowship-Trained · Facial Plastic & Reconstructive Surgery
          </p>
          <div className="mt-10 space-y-6 text-lg leading-8 text-ivory/70">
            <p>
              As a Salt Lake City native, Dr. Varner's journey began at Brigham Young University,
              where he graduated Magna Cum Laude. He then graduated number one in his class at the
              University of Utah School of Dentistry and was inducted into the prestigious Omicron
              Kappa Upsilon National Dental Honor Society.
            </p>
            <p>
              Dr. Varner then earned his Doctor of Medicine (MD) from the University of Nebraska,
              along with a rigorous six-year residency in Oral and Maxillofacial Surgery. During
              this time, he completed a General Surgery internship and received extensive experience
              in Plastic, Oculoplastic, Craniofacial, and Head and Neck surgery. Driven by a passion
              for facial aesthetics, he completed an intensive year-long fellowship in Facial Plastic
              and Reconstructive Surgery in Melbourne, Florida, alongside Dr. Ross Clevens & Dr.
              Phillip Barbee. There, he refined his expertise in advanced aesthetic surgery and
              complex skin cancer reconstruction.
            </p>
            <p>
              With Dr. Varner's extensive training background, he brings a meticulous,
              patient-centered approach to surgical excellence. He believes that facial surgery
              requires a perfect balance of surgical precision and aesthetic artistry.
            </p>
          </div>
          <div className="mt-10 rounded-2xl bg-ivory p-5 text-charcoal sm:p-6">
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-taupe">
              Core Values & Vision
            </p>
            <div className="mt-4 grid gap-px overflow-hidden rounded-xl border border-charcoal/10 bg-charcoal/10 sm:grid-cols-2">
              {coreValues.map((value, index) => (
                <div key={value} className="bg-ivory p-4">
                  <span className="text-sm font-semibold text-taupe">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-2 text-[0.95rem] font-medium leading-6 text-charcoal/72">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Procedures() {
  const [activeProcedure, setActiveProcedure] = useState(null);
  const selectedProcedure = activeProcedure === null ? null : procedures[activeProcedure];

  return (
    <section id="procedures" className="bg-charcoal px-3 py-3 text-charcoal sm:px-5">
      <div className="mx-auto max-w-7xl rounded-2xl bg-ivory px-5 py-20 sm:py-24 lg:px-20 lg:py-28">
        <div className="max-w-3xl">
          <p className="eyebrow text-charcoal/45">Signature Procedures</p>
          <h2 className="heading-dark mt-5">Facial expertise, all under one roof.</h2>
        </div>
        <div className="mt-12 grid overflow-hidden rounded-2xl border border-charcoal/10 sm:grid-cols-2 lg:grid-cols-4">
          {procedures.map((procedure, index) => {
            const cardContent = (
              <>
                <span className="text-sm text-taupe">{String(index + 1).padStart(2, "0")}</span>
                <span className="mt-6 block text-2xl font-semibold leading-tight">{procedure.title}</span>
                <span className="mt-8 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/45">
                  Learn more
                  <ArrowRight className={activeProcedure === index ? "rotate-90 text-taupe transition" : "text-taupe transition"} size={17} />
                </span>
              </>
            );

            if (procedure.pagePath) {
              return (
                <a
                  key={procedure.title}
                  id={procedureId(procedure.title)}
                  className="procedure-card text-left"
                  href={procedure.pagePath}
                >
                  {cardContent}
                </a>
              );
            }

            return (
              <button
                key={procedure.title}
                id={procedureId(procedure.title)}
                className="procedure-card text-left"
                type="button"
                aria-expanded={activeProcedure === index}
                onClick={() => setActiveProcedure(activeProcedure === index ? null : index)}
              >
                {cardContent}
              </button>
            );
          })}
        </div>
        <div className="sr-only" aria-label="Procedure descriptions">
          {procedures.map((procedure) => (
            <article key={`${procedure.title}-description`}>
              <h3>{procedure.title}</h3>
              <p>{procedure.description}</p>
            </article>
          ))}
        </div>
      </div>
      {selectedProcedure?.description && (
        <ProcedureModal procedure={selectedProcedure} onClose={() => setActiveProcedure(null)} />
      )}
    </section>
  );
}

function ProcedurePage({ page }) {
  return (
    <>
      <section className="relative overflow-hidden bg-charcoal">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:py-24 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-28">
          <div className="relative min-h-[420px] overflow-hidden rounded-2xl bg-[#191919] lg:min-h-full">
            <ImageFallback
              src={page.image ?? "/assets/dr-varner-scrubs.jpg"}
              alt={page.imageAlt ?? "Dr. John Varner in surgical scrubs"}
              className="absolute inset-0 h-full w-full object-cover object-[50%_16%]"
              fallbackClassName="hero-portrait"
              label="Professional portrait"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/55 via-charcoal/10 to-transparent" />
          </div>
          <div className="self-center">
            <p className="eyebrow">{page.eyebrow}</p>
            <h1 className="mt-6 font-serif text-5xl font-medium leading-[0.95] tracking-normal sm:text-6xl lg:text-7xl">
              {page.h1}
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-ivory/68">
              {page.metaDescription}
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <ExternalConsultationLink className="btn btn-outline-light justify-center">
                Schedule Consultation
                <ArrowRight size={18} />
              </ExternalConsultationLink>
              <a className="btn btn-dark justify-center" href="/#procedures">
                All Procedures
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-ivory px-3 py-3 text-charcoal sm:px-5">
        <div className="mx-auto max-w-7xl rounded-2xl bg-white px-5 py-16 sm:px-8 sm:py-20 lg:px-16">
          <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
            <aside className="lg:sticky lg:top-32 lg:self-start">
              <p className="eyebrow text-charcoal/45">Procedure Overview</p>
              <h2 className="mt-5 font-serif text-4xl font-medium leading-none sm:text-5xl">
                {page.introHeading}
              </h2>
              <div className="mt-8 grid gap-3">
                {page.highlights.map(([highlight, target]) => (
                  <a
                    key={highlight}
                    className="border-t border-charcoal/10 pt-3 text-sm font-semibold uppercase tracking-[0.14em] text-charcoal/52 transition hover:text-taupe focus:outline-none focus:text-taupe"
                    href={`#${target}`}
                  >
                    {highlight}
                  </a>
                ))}
                {page.faqs?.length > 0 && (
                  <a
                    className="border-t border-charcoal/10 pt-3 text-sm font-semibold uppercase tracking-[0.14em] text-charcoal/52 transition hover:text-taupe focus:outline-none focus:text-taupe"
                    href="#faqs"
                  >
                    Frequently Asked Questions
                  </a>
                )}
              </div>
            </aside>

            <div className="space-y-14">
              <div id="procedure-overview" className="scroll-mt-32 space-y-6 text-lg leading-8 text-charcoal/72">
                {page.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              {page.anatomy?.length > 0 && (
                <ProcedureSection id={page.anatomyId ?? "anatomy"} title={page.anatomyTitle}>
                  {page.anatomyIntro && (
                    <p className="text-lg leading-8 text-charcoal/72">{page.anatomyIntro}</p>
                  )}
                  <div className="mt-7 grid gap-px overflow-hidden rounded-xl border border-charcoal/10 bg-charcoal/10">
                    {page.anatomy.map(([title, copy], index) => (
                      <div key={title} className="grid gap-3 bg-ivory p-5 sm:grid-cols-[4rem_1fr]">
                        <span className="text-sm text-taupe">{String(index + 1).padStart(2, "0")}</span>
                        <div>
                          <h3 className="font-semibold text-charcoal">{title}</h3>
                          <p className="mt-2 leading-7 text-charcoal/65">{copy}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ProcedureSection>
              )}

              {page.comparison?.length > 0 && (
              <ProcedureSection id={page.comparisonId ?? "comparison"} title={page.comparisonTitle}>
                <div className="grid gap-px overflow-hidden rounded-xl border border-charcoal/10 bg-charcoal/10">
                  <div className="grid min-h-16 items-center gap-4 bg-charcoal p-5 text-sm font-semibold uppercase tracking-[0.16em] text-[#F5F3EF] md:grid-cols-[0.7fr_1fr_1fr]">
                    {(page.comparisonHeaders ?? ["Feature", "Traditional Approach", page.title]).map((heading, index) => (
                      <span key={heading} className={index === 2 ? "text-taupe" : undefined}>{heading}</span>
                    ))}
                  </div>
                  {page.comparison.map(([feature, traditional, deepPlane]) => (
                    <div key={feature} className="grid gap-4 bg-ivory p-5 md:grid-cols-[0.7fr_1fr_1fr]">
                      <h3 className="font-semibold text-charcoal">{feature}</h3>
                      <p className="leading-7 text-charcoal/60">{traditional}</p>
                      <p className="leading-7 text-charcoal/78">{deepPlane}</p>
                    </div>
                  ))}
                </div>
              </ProcedureSection>
              )}

              <ProcedureSection id="candidates" title={page.candidatesTitle ?? `Ideal Candidates for ${page.title}`}>
                <ProcedureList items={page.candidates} />
                {page.candidateNote && (
                  <p className="mt-6 text-lg leading-8 text-charcoal/72">{page.candidateNote}</p>
                )}
              </ProcedureSection>

              <ProcedureSection id="surgical-technique" title={page.stepsTitle ?? "Step-by-Step Surgical Execution"}>
                {page.stepsIntro && (
                  <p className="mb-7 text-lg leading-8 text-charcoal/72">{page.stepsIntro}</p>
                )}
                <div className="space-y-5">
                  {page.steps.map(([title, copy], index) => (
                    <article key={title} className="border-l border-taupe/60 pl-5">
                      <span className="text-sm text-taupe">{String(index + 1).padStart(2, "0")}</span>
                      <h3 className="mt-2 text-xl font-semibold text-charcoal">{title}</h3>
                      <p className="mt-2 leading-7 text-charcoal/68">{copy}</p>
                    </article>
                  ))}
                </div>
              </ProcedureSection>

              <ProcedureSection id="recovery" title={page.recoveryTitle ?? "Recovery Timeline & Aftercare Protocol"}>
                <div className="grid gap-4 sm:grid-cols-2">
                  {page.recovery.map(([title, copy]) => (
                    <article key={title} className="rounded-xl border border-charcoal/10 bg-[#f7f6f3] p-5">
                      <h3 className="font-serif text-3xl text-charcoal">{title}</h3>
                      <p className="mt-3 leading-7 text-charcoal/68">{copy}</p>
                    </article>
                  ))}
                </div>
              </ProcedureSection>

              {page.combinations?.length > 0 && (
                <ProcedureSection id="combining-procedures" title={page.combinationsTitle ?? "Combining Procedures for Complete Facial Harmony"}>
                  <ProcedureList items={page.combinations} />
                </ProcedureSection>
              )}

              {page.investment?.length > 0 && (
                <ProcedureSection id="investment-longevity" title={page.investmentTitle ?? "Investment, Longevity & Value"}>
                  <div className="space-y-6 text-lg leading-8 text-charcoal/72">
                    {page.investment.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </ProcedureSection>
              )}

              <ProcedureSection id="faqs" title="Frequently Asked Questions">
                <div className="divide-y divide-charcoal/10 rounded-xl border border-charcoal/10">
                  {page.faqs.map(([question, answer]) => (
                    <details key={question} className="group p-5">
                      <summary className="cursor-pointer list-none font-semibold text-charcoal">
                        {question}
                      </summary>
                      <p className="mt-3 leading-7 text-charcoal/68">{answer}</p>
                    </details>
                  ))}
                </div>
              </ProcedureSection>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-charcoal px-3 pb-3 text-ivory sm:px-5">
        <div className="mx-auto max-w-7xl rounded-2xl bg-[#080808] px-5 py-16 text-center shadow-glow sm:py-20 lg:px-16">
          <p className="eyebrow text-mist">Private Consultation</p>
          <h2 className="mx-auto mt-6 max-w-4xl font-serif text-5xl font-medium leading-[0.95] sm:text-6xl">
            {page.ctaHeading ?? `Explore whether ${page.title.toLowerCase()} is right for you.`}
          </h2>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-ivory/58">
            {page.ctaCopy ?? "Meet with Dr. Varner in Utah County to discuss your anatomy, goals, recovery plan, and personalized treatment options."}
          </p>
          <ExternalConsultationLink className="btn btn-outline-light mt-9 justify-center">
            Schedule Consultation
            <ArrowRight size={18} />
          </ExternalConsultationLink>
        </div>
      </section>
    </>
  );
}

function ProcedureSection({ id, title, children }) {
  return (
    <section id={id} className="scroll-mt-32">
      <h2 className="font-serif text-4xl font-medium leading-tight text-charcoal sm:text-5xl">{title}</h2>
      <div className="mt-7">{children}</div>
    </section>
  );
}

function ProcedureList({ items }) {
  return (
    <ul className="grid gap-3 text-lg leading-8 text-charcoal/72">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-3 h-px w-6 shrink-0 bg-taupe" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProcedureModal({ procedure, onClose }) {
  return (
    <div className="fixed inset-0 z-[80] grid place-items-center bg-charcoal/75 px-4 py-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="procedure-title">
      <div className="relative max-h-[calc(100vh-3rem)] w-full max-w-3xl overflow-auto rounded-2xl border border-charcoal/10 bg-ivory p-7 text-charcoal shadow-glow sm:p-10">
        <button
          type="button"
          className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-charcoal/10 text-charcoal/60 transition hover:border-taupe hover:text-charcoal"
          aria-label="Close procedure details"
          onClick={onClose}
        >
          <X size={20} />
        </button>
        <p className="pr-12 text-xs font-semibold uppercase tracking-[0.24em] text-taupe">Procedure Detail</p>
        <h3 id="procedure-title" className="mt-5 pr-12 font-serif text-4xl leading-tight sm:text-5xl">
          {procedure.title}
        </h3>
        <p className="mt-7 text-lg leading-8 text-charcoal/68">{procedure.description}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ExternalConsultationLink className="btn btn-solid justify-center">
            Schedule a consultation
            <ArrowRight size={18} />
          </ExternalConsultationLink>
          <button type="button" className="btn border-charcoal/15 text-charcoal hover:border-taupe hover:text-charcoal justify-center" onClick={onClose}>
            Back to procedures
          </button>
        </div>
      </div>
    </div>
  );
}

function LegalModal({ document, onClose }) {
  return (
    <div className="fixed inset-0 z-[90] grid place-items-center bg-charcoal/75 px-4 py-6 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="legal-title">
      <div className="relative max-h-[calc(100vh-3rem)] w-full max-w-4xl overflow-auto rounded-2xl border border-charcoal/10 bg-ivory p-7 text-charcoal shadow-glow sm:p-10">
        <button
          type="button"
          className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full border border-charcoal/10 text-charcoal/60 transition hover:border-taupe hover:text-charcoal"
          aria-label={`Close ${document.title}`}
          onClick={onClose}
        >
          <X size={20} />
        </button>
        <h2 id="legal-title" className="pr-12 font-serif text-4xl leading-tight sm:text-5xl">
          {document.title}
        </h2>
        <div className="mt-8 whitespace-pre-line text-base leading-8 text-charcoal/72">
          {document.content}
        </div>
      </div>
    </div>
  );
}

function Gallery() {
  const [activeGalleryItem, setActiveGalleryItem] = useState(null);

  return (
    <section id="gallery" className="section border-y border-line bg-[#12110f]">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-center lg:px-8">
        <div>
          <p className="eyebrow">Before & After Gallery</p>
          <h2 className="heading mt-5">Results that look natural, not operated.</h2>
          <a className="btn btn-outline-light mt-9" href={instagramUrl} target="_blank" rel="noreferrer">
            View Instagram Gallery
            <ArrowRight size={18} />
          </a>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {galleryItems.map((item, index) => (
            <div key={`${item.title}-${index}`} className="gallery-card">
              {item.image ? (
                <button
                  type="button"
                  className="group block h-full w-full overflow-hidden rounded-xl border border-line bg-charcoal text-left transition duration-300 hover:border-taupe/70 focus:outline-none focus:ring-2 focus:ring-taupe focus:ring-offset-2 focus:ring-offset-charcoal"
                  onClick={() => setActiveGalleryItem(item)}
                >
                  <div className="border-b border-line bg-[#0d0d0d] px-4 py-3">
                    <span className="block min-h-[3.25rem] font-serif text-[1.7rem] leading-none text-ivory sm:text-2xl">{item.title}</span>
                  </div>
                  <div className="aspect-[4/5] bg-black">
                    <img
                      src={item.image}
                      alt={`${item.title} before and after result`}
                      className="h-full w-full object-contain"
                      loading="lazy"
                      width="1080"
                      height="1350"
                    />
                  </div>
                </button>
              ) : (
                <div className="h-full rounded-xl border border-line bg-gradient-to-br from-ivory/10 to-taupe/10 p-5">
                  <span className="block text-xs uppercase tracking-[0.24em] text-mist">{item.title}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      {activeGalleryItem && (
        <GalleryModal item={activeGalleryItem} onClose={() => setActiveGalleryItem(null)} />
      )}
    </section>
  );
}

function GalleryModal({ item, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[90] grid place-items-center bg-charcoal/85 px-4 py-6 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gallery-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[calc(100vh-3rem)] w-full max-w-5xl overflow-hidden rounded-2xl border border-line bg-[#090909] shadow-glow"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-ivory/20 bg-charcoal/80 text-ivory/75 transition hover:border-taupe hover:text-ivory"
          aria-label="Close gallery image"
          onClick={onClose}
        >
          <X size={20} />
        </button>
        <div className="border-b border-line px-5 py-4 sm:px-7">
          <h3 id="gallery-title" className="pr-14 font-serif text-3xl leading-tight text-ivory sm:text-4xl">
            {item.title}
          </h3>
        </div>
        <div className="max-h-[calc(100vh-9.5rem)] overflow-auto bg-black p-2 sm:p-4">
          <img
            src={item.fullImage ?? item.image}
            alt={`${item.title} before and after result enlarged`}
            className="mx-auto max-h-[calc(100vh-12rem)] w-auto max-w-full object-contain"
            width="1080"
            height="1350"
          />
        </div>
      </div>
    </div>
  );
}

function ConsultationProcess() {
  return (
    <section className="section bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="max-w-2xl">
          <p className="eyebrow">Consultation Process</p>
          <h2 className="heading mt-5">Clear steps, thoughtful guidance.</h2>
        </div>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {process.map(([title, copy], index) => (
            <article key={title} className="bg-[#111] p-7">
              <span className="text-sm text-taupe">{String(index + 1).padStart(2, "0")}</span>
              <h3 className="mt-10 font-serif text-4xl">{title}</h3>
              <p className="mt-5 leading-7 text-ivory/60">{copy}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Locations() {
  return (
    <section id="contact" className="section bg-charcoal">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div>
            <p className="eyebrow">Locations</p>
            <h2 className="heading mt-5">Serving Utah County.</h2>
            <div className="mt-8 space-y-3 text-lg text-ivory/75">
              <a className="flex items-center gap-3 transition hover:text-taupe" href={`tel:${phone.replaceAll("-", "")}`}>
                <Phone size={18} />
                {phone}
              </a>
              <a className="flex items-center gap-3 transition hover:text-taupe" href={`mailto:${email}`}>
                <CalendarDays size={18} />
                {email}
              </a>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {practiceLocations.map((location) => (
              <article key={location.city} className="dark-card overflow-hidden p-0">
                <div className="p-7 sm:p-8">
                  <MapPin className="text-taupe" size={24} />
                  <h3 className="mt-8 font-serif text-4xl">{location.city}</h3>
                  <p className="mt-3 leading-7 text-ivory/62">{location.address}</p>
                  <a
                    className="mt-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-taupe transition hover:text-ivory"
                    href={location.mapUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View location
                    <ArrowRight size={16} />
                  </a>
                </div>
                <iframe
                  title={`${location.city} map`}
                  src={location.embedUrl}
                  className="h-56 w-full border-0 grayscale"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function FinalCta() {
  return (
    <section className="bg-charcoal px-3 pb-3 text-ivory sm:px-5">
      <div className="mx-auto max-w-7xl rounded-2xl bg-[#080808] px-5 py-20 text-center shadow-glow sm:py-24 lg:px-16">
        <p className="eyebrow text-mist">Varner Facial Plastics & Jaw Surgery</p>
        <h2 className="mx-auto mt-7 max-w-5xl font-serif text-5xl font-medium leading-[0.95] sm:text-6xl lg:text-7xl">
          Ready to take the <em className="text-taupe">next step?</em>
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-ivory/55">
          Schedule a private consultation with Dr. Varner in Spanish Fork or American Fork.
        </p>
        <a className="mt-7 inline-flex items-center gap-3 font-serif text-5xl text-taupe" href={`tel:${phone.replaceAll("-", "")}`}>
          {phone}
        </a>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <ExternalConsultationLink className="btn btn-outline-light justify-center">
            Book a consultation
          </ExternalConsultationLink>
          <a href="#contact" className="btn btn-dark justify-center">
            Spanish Fork · American Fork
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer({ onLegalClick, homePrefix = "" }) {
  return (
    <footer className="bg-charcoal px-3 pb-3 text-ivory sm:px-5">
      <div className="mx-auto max-w-7xl rounded-2xl bg-[#070707] px-5 py-14 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-[1.25fr_0.8fr_0.8fr_0.8fr_0.6fr]">
          <div>
            <p className="font-serif text-3xl">Varner Facial Plastics & Jaw Surgery</p>
            <div className="mt-5 space-y-2 text-sm leading-6 text-ivory/50">
              <p>Board-Certified Maxillofacial Surgery</p>
              <p>Fellowship-Trained Facial Plastic & Reconstructive Surgery</p>
              <p className="pt-4 text-xl text-taupe">{phone}</p>
            </div>
          </div>
          <FooterColumn
            title="Procedures"
            items={[
              { label: "Deep Plane Facelift", href: "/deep-plane-facelift-utah-county" },
              { label: "Neck Lift", href: "/deep-necklift-utah-county" },
              { label: "Blepharoplasty", href: "/blepharoplasty-utah-county" },
              { label: "Brow Lift", href: "/brow-lift-utah-county" },
              { label: "Rhinoplasty", href: "/rhinoplasty-utah-county" },
              { label: "Jaw Surgery", href: "/orthognathic-jaw-surgery-utah-county" }
            ]}
          />
          <FooterColumn
            title="Practice"
            items={[
              { label: "About Dr. Varner", href: `${homePrefix}#about` },
              { label: "Before & After", href: instagramUrl },
              { label: "Contact", href: `${homePrefix}#contact` }
            ]}
          />
          <FooterColumn
            title="Locations"
            items={[
              { label: "Spanish Fork, UT", href: `${homePrefix}#contact` },
              { label: "American Fork, UT", href: `${homePrefix}#contact` }
            ]}
          />
          <FooterColumn title="Follow" items={[{ label: "Instagram", href: instagramUrl }]} />
        </div>
        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-8 text-sm text-ivory/35 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span>2026 © Varner Facial Plastics & Jaw Surgery</span>
            <span aria-hidden="true">·</span>
            <a href="#privacy-policy" className="transition hover:text-taupe" onClick={() => onLegalClick("privacy")}>
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a href="#terms-of-use" className="transition hover:text-taupe" onClick={() => onLegalClick("terms")}>
              Terms of Use
            </a>
          </div>
          <p>Spanish Fork & American Fork, Utah</p>
        </div>
      </div>
    </footer>
  );
}

function FooterColumn({ title, items }) {
  return (
    <div>
      <h3 className="text-xs uppercase tracking-[0.24em] text-mist">{title}</h3>
      <ul className="mt-5 space-y-3 text-sm text-ivory/45">
        {items.map((item) => {
          const label = typeof item === "string" ? item : item.label;
          const isExternal = typeof item !== "string" && item.href.startsWith("http");
          return (
            <li key={label}>
              {typeof item === "string" ? (
                label
              ) : (
                <a
                  className="transition hover:text-taupe"
                  href={item.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noreferrer" : undefined}
                >
                  {label}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<App />);
