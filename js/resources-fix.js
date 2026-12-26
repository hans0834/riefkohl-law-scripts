
(function(){
/* EDITOR GUARD: never run inside the Squarespace editor (same-origin frame under /config). Fails open. */
try { if (window.self !== window.top && window.top.location.pathname.indexOf('/config') === 0) return; } catch (e) {}
'use strict';
var path = window.location.pathname.replace(/\/$/,'');

/* Act 153-2026 cornerstone pages — FLIP TO true once
   /resources/revocable-trusts-puerto-rico and
   /resources/fideicomisos-revocables-puerto-rico exist in Squarespace.
   Same flag lives in js/legal-content-fixes.js — flip both together. */
var ACT153_PAGES_LIVE = true;

/* Skip inside the Squarespace editor/admin preview (page is rendered in an
   iframe and/or served from the *.squarespace.com admin domain) so the real,
   native page content is editable. The live site (riefkohllaw.com, top-level
   window) is unaffected — this only changes the editing experience. This lets
   us migrate a page's content to a native Code block, after which the existing
   `.rl-sub` guard in injectSubpage() keeps the live script from re-injecting. */
if (window.self !== window.top || location.hostname.indexOf('squarespace.com') !== -1) return;

/* ============================================
   RESOURCE SUBPAGE CONTENT INJECTION
   ============================================ */
var PAGES = {

'/resources-faq': {
  title: 'Estate Planning FAQ',
  subtitle: 'Answers to the most common questions about estate planning in Puerto Rico.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What is estate planning, and why is it important in Puerto Rico?</button>'
  +'<div class="rl-faq-a"><p>Estate planning is the process of arranging for the management and distribution of your assets during your lifetime and after death. In Puerto Rico, it is especially important because the jurisdiction follows a civil law system derived from Spanish law, which includes forced heirship rules that may limit how you distribute your estate. Proper planning ensures your wishes are honored while complying with local law.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What is the difference between a will and a trust under Puerto Rico law?</button>'
  +'<div class="rl-faq-a"><p>A will (<em>testamento</em>) is a document that takes effect only upon your death and must go through the probate process. A trust (<em>fideicomiso</em>) can take effect during your lifetime and operates outside of probate, potentially allowing faster and more private asset distribution. Puerto Rico trusts are governed by the Puerto Rico Trust Act (Ley 219-2012), which offers significant planning flexibility.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What is forced heirship (leg\u00edtima)?</button>'
  +'<div class="rl-faq-a"><p>Under Puerto Rico\u2019s Civil Code, a portion of your estate is reserved by law for certain heirs, known as <em>legitimarios</em> (forced heirs). Under the 2020 Civil Code (Ley 55-2020), the legitimate portion (<em>leg\u00edtima</em>) is one-half of the estate, reserved for descendants. The remaining half is freely disposable. This system restricts your ability to disinherit children but provides more flexibility than the prior three-thirds rule.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">Do I need to go through probate in Puerto Rico?</button>'
  +'<div class="rl-faq-a"><p>If you hold assets solely in your name at the time of death, your heirs generally must obtain a <em>declaratoria de herederos</em> (judicial declaration of heirship) to establish who the legal heirs are and in what proportion they inherit. Additional steps are then required to collect, administer, and partition the estate\u2019s assets. Assets held in trust, joint accounts, or with designated beneficiaries can bypass this process entirely. Proper estate planning can significantly reduce or eliminate the need for court proceedings.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What happens if I die without a will in Puerto Rico?</button>'
  +'<div class="rl-faq-a"><p>If you die intestate (without a valid will), Puerto Rico\u2019s Civil Code determines how your assets are distributed. Generally, your estate passes to your descendants first, then to your surviving spouse, parents, and other relatives in a statutory order of succession. The court will appoint an administrator, and the process can be significantly longer and more expensive than with a proper estate plan in place.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">Can I create an irrevocable trust in Puerto Rico?</button>'
  +'<div class="rl-faq-a"><p>Yes. Until January 30, 2027, Puerto Rico trusts are irrevocable unless the settlor holds an Act 60 Individual Resident Investor decree. From that date you will have to say so expressly: Act 153-2026 amends the Trust Act (Ley 219-2012) to recognize the revocable trust and reverse the old presumption, so a deed that is silent on revocability will be presumed <em>revocable</em>. Irrevocability is what delivers creditor protection, because assets that remain subject to a retained power to revoke or withdraw can be reached by the settlor’s creditors as if the trust did not exist. An irrevocable trust can still be <em>modified</em> in significant ways under §3352h—changing beneficiaries, trustees, and distribution standards—providing flexibility without sacrificing that protection.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">How does Act 60 affect my estate planning?</button>'
  +'<div class="rl-faq-a"><p>Act 60 (formerly Acts 20 and 22) provides significant tax incentives for individuals and businesses that relocate to Puerto Rico. However, these incentives apply primarily to income and capital gains earned after becoming a <em>bona fide</em> resident. Estate planning for Act 60 decree holders often involves coordinating federal estate tax obligations, structuring trusts to protect incentivized assets, and considering dual-will architecture for assets in multiple jurisdictions.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What types of powers of attorney should I have?</button>'
  +'<div class="rl-faq-a"><p>In Puerto Rico, it is advisable to have both a general durable power of attorney (<em>poder general duradero</em>) for financial matters and a healthcare directive or power of attorney for medical decisions. These documents ensure that trusted individuals can manage your affairs if you become incapacitated, without requiring court intervention.</p></div></div>'

  +'<div class="rl-sub-cta"><p><strong>Have more questions?</strong></p><p>Schedule a consultation to discuss your estate planning needs.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-wills-vs-trusts': {
  title: 'Wills vs. Trusts in Puerto Rico',
  subtitle: 'Understanding which estate planning tool is right for your situation.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>Overview</h2>'
  +'<p>Both wills and trusts are essential estate planning tools in Puerto Rico, but they serve different purposes and operate under distinct legal frameworks. Understanding their differences is key to building an effective estate plan.</p>'

  +'<h2>Wills (Testamento)</h2>'
  +'<p>A will is a legal document in which you declare how your assets should be distributed after death. In Puerto Rico, wills must comply with the Civil Code\u2019s formalities, including being executed before a notary public. Under the 2020 Civil Code (Art. 1644), witnesses are no longer mandatory for open wills unless requested by the testator or the notary.</p>'
  +'<h3>Types of Wills in Puerto Rico</h3>'
  +'<ul><li><strong>Open will (<em>testamento abierto</em>):</strong> Executed before a notary public; the most common and standard form under the current Civil Code. Under Art. 1644 of Ley 55-2020, witnesses are no longer mandatory unless requested by the testator or notary.</li>'
  +'<li><strong>Holographic will (<em>testamento ol\u00f3grafo</em>):</strong> Written entirely in the testator\u2019s handwriting; requires judicial validation after death.</li></ul>'
  +'<p><em>Note: Under the prior Civil Code, Puerto Rico also recognized closed wills (<em>testamento cerrado</em>). The 2020 Civil Code (Ley 55-2020) eliminated this form. Legacy closed wills executed before November 28, 2020 may still be valid under transitional rules.</em></p>'
  +'<h3>Advantages of a Will</h3>'
  +'<ul><li>Relatively simple and inexpensive to create</li><li>Can appoint guardians for minor children</li><li>Can be updated or revoked at any time during your lifetime</li><li>Familiar and widely understood legal instrument</li></ul>'
  +'<h3>Limitations</h3>'
  +'<ul><li>Requires a court-supervised succession process (<em>declaratoria de herederos</em>) to identify heirs and authorize asset transfers</li><li>Becomes public record after death</li><li>Does not provide asset protection during your lifetime</li><li>Subject to forced heirship restrictions</li></ul>'

  +'<h2>Trusts (Fideicomiso)</h2>'
  +'<p>Puerto Rico trusts are governed by the Puerto Rico Trust Act (Ley 219-2012), which provides a flexible and powerful planning tool. A trust is a legal arrangement where a grantor (fideicomitente) transfers assets to a trustee (fiduciario) for the benefit of beneficiaries (fideicomisarios).</p>'
  +'<h3>Types of Trusts</h3>'
  +'<ul><li><strong>Irrevocable trust:</strong> Until January 30, 2027, Puerto Rico trusts are irrevocable unless the settlor holds an Act 60 Individual Resident Investor decree; once Act 153-2026 takes effect on that date, irrevocability must be stated expressly in the deed. The grantor cannot revoke the trust, but may reserve broad modification rights under §3352h (amend terms, change beneficiaries, substitute trustees), providing flexibility with strong asset protection.</li>'
  +'<li><strong>Revocable trust:</strong> From January 30, 2027, when Act 153-2026 takes effect, any settlor may establish one; until then the option belongs only to Act 60 Individual Resident Investor decree holders (13 LPRA §45147(b)). The grantor retains the right to modify or revoke during their lifetime, but the trust does not protect assets from creditors while that power survives.</li>'
  +'<li><strong>Asset protection trust:</strong> Designed to shield assets from creditors while allowing beneficiaries to benefit from the trust.</li></ul>'
  +'<h3>Advantages of a Trust</h3>'
  +'<ul><li>Avoids probate entirely</li><li>Maintains privacy (not a public record)</li><li>Can provide asset protection from creditors</li><li>Effective for managing assets across multiple jurisdictions</li><li>Provides for incapacity planning</li></ul>'
  +'<h3>Limitations</h3>'
  +'<ul><li>More complex and costly to establish than a will</li><li>Requires proper funding (assets must be titled in the trust)</li><li>Ongoing administration and fiduciary responsibilities</li></ul>'

  +'<h2>Which Is Right for You?</h2>'
  +'<p>Most comprehensive estate plans in Puerto Rico include both a will and a trust. The will serves as a safety net for assets not held in trust, while the trust handles the bulk of the estate planning objectives\u2014privacy, probate avoidance, and asset protection. The right combination depends on your family structure, assets, and goals.</p>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0 0 8px;font-size:.88rem;"><strong>Related articles from our Trust Law Series:</strong></p><ul style="margin:0;padding:0 0 0 18px;font-size:.85rem;"><li><a href="/resources/trust-vs-will-puerto-rico" style="color:#a68c42;">Trust vs. Will: Which Do You Need?</a> \u2014 Side-by-side comparison under PR law</li><li><a href="/resources/modifying-irrevocable-trusts" style="color:#a68c42;">Modifying &amp; Decanting Irrevocable Trusts</a> \u2014 When and how changes are possible</li><li><a href="/resources/family-trust-pitfalls" style="color:#a68c42;">Common Family Trust Mistakes</a> \u2014 Pitfalls to avoid in trust planning</li></ul></div>'
  +'<div class="rl-sub-cta"><p><strong>Need help deciding?</strong></p><p>Our attorneys can evaluate your situation and recommend the best approach.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-forced-heirship': {
  title: 'Forced Heirship (Leg\u00edtima)',
  subtitle: 'How Puerto Rico\u2019s forced heirship rules affect your estate plan.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>What Is Forced Heirship?</h2>'
  +'<p>Forced heirship is a legal principle in civil law jurisdictions, including Puerto Rico, that reserves a mandatory portion of a deceased person\u2019s estate for certain close relatives\u2014descendants and, under the 2020 Civil Code, the surviving spouse. This means you cannot freely dispose of your entire estate; a portion must pass to your forced heirs (<em>herederos forzosos</em> or <em>legitimarios</em>).</p>'

  +'<h2>The 2020 Civil Code (Ley 55-2020)</h2>'
  +'<p>Puerto Rico\u2019s new Civil Code, enacted as Ley 55-2020 and effective November 28, 2020, significantly reformed the forced heirship system. Under the previous code, the estate was divided into thirds: one-third as the <em>leg\u00edtima estricta</em>, one-third as the <em>mejora</em> (improvement third), and one-third as free disposition. The new code simplifies this to a two-part system.</p>'

  +'<h3>Current Structure</h3>'
  +'<ul><li><strong>Leg\u00edtima (one-half):</strong> Reserved for forced heirs (children, their descendants by representation, and the surviving spouse). This half must be distributed equally among all forced heirs.</li>'
  +'<li><strong>Free disposition (one-half):</strong> The testator may distribute this portion to anyone, including a favored child, a spouse, a charity, or any third party.</li></ul>'

  +'<h3>Who Are Forced Heirs?</h3>'
  +'<ul><li><strong>Descendants:</strong> Children are the primary forced heirs. If a child predeceases the testator, that child\u2019s descendants inherit by right of representation.</li>'
  +'<li><strong>Surviving spouse:</strong> Under the 2020 Civil Code, the surviving spouse is a forced heir in the first order of succession, sharing the leg\u00edtima equally with the children.</li>'
  +'<li><strong>Ascending heirs:</strong> If there are no descendants, parents may have limited forced heirship rights depending on the circumstances.</li></ul>'

  +'<h2>Key Changes from the Prior Code</h2>'
  +'<ul><li>The <em>mejora</em> (improvement third) has been eliminated</li>'
  +'<li>The forced portion was reduced from two-thirds to one-half</li>'
  +'<li>Greater testamentary freedom to dispose of assets</li>'
  +'<li>The right of representation for grandchildren was preserved</li></ul>'

  +'<h2>Planning Around Forced Heirship</h2>'
  +'<p>While forced heirship cannot be avoided entirely for Puerto Rico assets, there are legitimate strategies to plan around its impact:</p>'
  +'<ul><li><strong>Trust planning:</strong> Properly structured trusts can provide flexibility within forced heirship constraints.</li>'
  +'<li><strong>Lifetime gifts:</strong> Gifts made during your lifetime may reduce the estate subject to forced heirship, though collation rules may apply.</li>'
  +'<li><strong>Multi-jurisdictional planning:</strong> Assets located outside Puerto Rico may be governed by different succession laws.</li>'
  +'<li><strong>Insurance and beneficiary designations:</strong> Life insurance proceeds payable to named beneficiaries generally fall outside the estate for forced heirship purposes.</li></ul>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>Want the deep dive?</strong> Read our comprehensive analysis: <a href="/resources/avoiding-probate-legitima" style="color:#a68c42;font-weight:600;">Avoiding Probate in Puerto Rico: Trusts and the Leg\u00edtima \u2192</a></p></div>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0 0 8px;font-size:.88rem;"><strong>Related articles:</strong></p><ul style="margin:0;padding:0 0 0 18px;font-size:.85rem;"><li><a href="/resources/forced-heirship-estate-plan" style="color:#a68c42;">How Forced Heirship Affects Your Estate Plan</a> \u2014 Strategies that work within the leg\u00edtima</li><li><a href="/resources/special-needs-trusts-medicaid" style="color:#a68c42;">Special Needs Trusts &amp; Medicaid Planning</a> \u2014 Protecting beneficiaries with disabilities</li><li><a href="/resources/ilits-and-slats" style="color:#a68c42;">ILITs and SLATs</a> \u2014 Advanced insurance and spousal trust strategies</li></ul></div>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-fiduciary-duties': {
  title: 'Fiduciary Duties',
  subtitle: 'Understanding the responsibilities of trustees and executors in Puerto Rico.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>What Is a Fiduciary?</h2>'
  +'<p>A fiduciary is a person or entity entrusted with the legal responsibility to manage assets or affairs on behalf of another. In Puerto Rico estate planning, the most common fiduciary roles are trustees (<em>fiduciarios</em>) of trusts and executors (<em>albaceas</em>) of estates.</p>'

  +'<h2>Core Fiduciary Duties</h2>'
  +'<h3>Duty of Loyalty</h3>'
  +'<p>The fiduciary must act solely in the interest of the beneficiaries, not for personal gain. This means avoiding conflicts of interest and never engaging in self-dealing transactions unless expressly authorized by the trust instrument or applicable law.</p>'
  +'<h3>Duty of Care (Prudence)</h3>'
  +'<p>A fiduciary must manage trust or estate assets with the skill and diligence that a reasonably prudent person would exercise. For investment decisions, this generally means diversifying assets, considering the beneficiaries\u2019 needs, and following a rational investment strategy.</p>'
  +'<h3>Duty of Impartiality</h3>'
  +'<p>When there are multiple beneficiaries, the fiduciary must balance the interests of all parties fairly. This is particularly important when a trust has both income beneficiaries and remainder beneficiaries with potentially competing interests.</p>'
  +'<h3>Duty to Inform and Account</h3>'
  +'<p>Fiduciaries must keep accurate records and provide regular accountings to beneficiaries. Under Puerto Rico\u2019s Trust Act, the trustee has an affirmative obligation to provide information about the trust\u2019s administration to qualified beneficiaries.</p>'
  +'<h3>Duty Not to Delegate Improperly</h3>'
  +'<p>While a fiduciary may hire professionals (accountants, attorneys, investment advisors), they cannot abdicate their core decision-making responsibilities. Delegation must be prudent and properly supervised.</p>'

  +'<h2>Trustee vs. Executor Responsibilities</h2>'
  +'<h3>Trustee Responsibilities</h3>'
  +'<ul><li>Managing and investing trust assets according to the trust document</li>'
  +'<li>Making distributions to beneficiaries as directed by the trust terms</li>'
  +'<li>Filing trust tax returns and paying applicable taxes</li>'
  +'<li>Providing annual accountings to beneficiaries</li>'
  +'<li>Maintaining trust records and documentation</li></ul>'

  +'<h3>Executor Responsibilities</h3>'
  +'<ul><li>Locating and securing the decedent\u2019s assets</li>'
  +'<li>Paying debts, taxes, and expenses of the estate</li>'
  +'<li>Filing the will for probate and obtaining court authority</li>'
  +'<li>Distributing assets according to the will\u2019s terms</li>'
  +'<li>Providing a final accounting to the court and beneficiaries</li></ul>'

  +'<h2>Liability and Protection</h2>'
  +'<p>Fiduciaries who breach their duties can be held personally liable for losses. However, many trust instruments include exculpation clauses that limit liability for good-faith decisions. Fiduciaries should maintain detailed records, seek professional advice when needed, and consider fiduciary liability insurance for larger estates.</p>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>Want the deep dive?</strong> Read our comprehensive analysis: <a href="/resources/fiduciary-duties-trustees" style="color:#a68c42;font-weight:600;">Fiduciary Duties Under Puerto Rico Trust Law \u2192</a></p></div>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>See also:</strong> <a href="/resources/family-trust-pitfalls" style="color:#a68c42;font-weight:600;">Common Family Trust Mistakes \u2192</a> \u2014 Pitfalls trustees and families should avoid</p></div>'

  +'<div class="rl-sub-cta"><p><strong>Serving as a trustee or executor?</strong></p><p>We can guide you through your fiduciary obligations and help you fulfill them properly.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-act60': {
  title: 'Estate Planning for Act 60 Decree Holders',
  subtitle: 'Essential strategies for protecting your tax incentives through proper planning.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>Understanding Act 60 and Estate Planning</h2>'
  +'<p>Act 60 (the Puerto Rico Incentives Code, consolidating former Acts 20, 22, and others) provides significant tax benefits to individuals and businesses that establish bona fide residency in Puerto Rico. While Act 60 primarily addresses income and capital gains taxation, its benefits create unique estate planning considerations that require careful coordination.</p>'

  +'<h2>Key Considerations</h2>'
  +'<h3>Federal Estate Tax Exposure</h3>'
  +'<p>Puerto Rico residents remain subject to the federal estate tax. While Act 60 may reduce income tax obligations, your estate may still face federal estate tax if it exceeds the applicable exclusion amount. Proper planning can minimize or eliminate this exposure through trusts, gifting strategies, and other techniques.</p>'

  +'<h3>Dual-Will Architecture</h3>'
  +'<p>Many Act 60 decree holders maintain assets in both Puerto Rico and U.S. states. A dual-will strategy uses separate wills for each jurisdiction\u2014a Puerto Rico will for local assets governed by civil law, and a stateside will for common-law assets. This approach avoids conflicts between jurisdictions and ensures each set of assets is administered under the appropriate legal framework.</p>'

  +'<h3>Trust Structures for Act 60 Holders</h3>'
  +'<p>Puerto Rico trusts can be powerful tools for Act 60 decree holders. Key structures include:</p>'
  +'<ul><li><strong>Puerto Rico irrevocable trusts:</strong> Can hold assets outside the grantor\u2019s estate while potentially benefiting from Puerto Rico\u2019s trust-friendly laws.</li>'
  +'<li><strong>Asset protection trusts:</strong> Protect incentivized assets from potential creditor claims.</li>'
  +'<li><strong>Multi-generational trusts:</strong> Allow multi-generational wealth transfer while maintaining trust benefits across generations.</li></ul>'

  +'<h3>Residency and Domicile Planning</h3>'
  +'<p>Maintaining bona fide Puerto Rico residency is critical for Act 60 benefits. Your estate plan should be consistent with your residency position. Key documentation includes Puerto Rico-situs bank accounts, local property ownership, voter registration, and driver\u2019s license\u2014all of which support your domicile claim for both tax and estate planning purposes.</p>'

  +'<h3>Coordination with Pre-Move Assets</h3>'
  +'<p>Assets acquired before relocating to Puerto Rico may have different tax treatment than those acquired after establishing residency. Your estate plan should clearly identify and separate pre-move and post-move assets, as this distinction affects capital gains treatment and, in turn, estate valuation.</p>'

  +'<h2>Common Pitfalls</h2>'
  +'<ul><li>Failing to update an existing estate plan after relocating to Puerto Rico</li>'
  +'<li>Using only a mainland U.S. will, which may conflict with Puerto Rico\u2019s civil law system</li>'
  +'<li>Overlooking forced heirship rules when structuring asset distribution</li>'
  +'<li>Neglecting to coordinate federal estate tax planning with Act 60 income tax benefits</li>'
  +'<li>Inconsistent residency documentation that undermines domicile claims</li></ul>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0 0 8px;font-size:.88rem;"><strong>Related articles for Act 60 decree holders:</strong></p><ul style="margin:0;padding:0 0 0 18px;font-size:.85rem;"><li><a href="/resources/trust-taxation-act-60" style="color:#a68c42;">Trust Taxation &amp; Act 60 Benefits</a> \u2014 How trusts interact with Act 60 tax incentives</li><li><a href="/resources/foreign-trust-trap" style="color:#a68c42;">The Foreign Trust Trap</a> \u2014 Classification risks for mainland-created trusts</li><li><a href="/resources/mainland-trust-to-puerto-rico" style="color:#a68c42;">Migrating a Mainland Trust to Puerto Rico</a> \u2014 Steps and considerations for redomiciling</li></ul></div>'
  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-cases': {
  title: 'Case Highlights',
  subtitle: 'Key judicial decisions that shape Puerto Rico trust and estate law.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p>Puerto Rico\u2019s trust and estate law is shaped by judicial decisions from the Puerto Rico Supreme Court, the U.S. District Court for the District of Puerto Rico, and the U.S. Court of Appeals for the First Circuit. Below are key areas where case law has provided important guidance for estate planners and fiduciaries.</p>'

  +'<div class="rl-case-card"><h3>Forced Heirship Challenges</h3>'
  +'<p>Puerto Rico courts have consistently upheld the forced heirship system, rejecting attempts to bypass the <em>leg\u00edtima</em> through inter vivos transfers that are found to be simulated or made in fraud of heirs\u2019 rights. Courts apply a collation analysis (<em>colaci\u00f3n</em>) to bring certain lifetime gifts back into the estate for distribution purposes. Recent decisions under the 2020 Civil Code are beginning to clarify the application of the new one-half <em>leg\u00edtima</em> rule.</p></div>'

  +'<div class="rl-case-card"><h3>Trust Validity and Formation</h3>'
  +'<p>Since the enactment of the Puerto Rico Trust Act in 2012, courts have addressed questions regarding proper trust formation, the scope of irrevocability and modification rights, and the enforceability of trust provisions that conflict with public policy. Key rulings have reinforced the Act\u2019s intent to create a modern, flexible trust framework while respecting Puerto Rico\u2019s civil law traditions.</p></div>'

  +'<div class="rl-case-card"><h3>Fiduciary Breach and Liability</h3>'
  +'<p>Puerto Rico courts have addressed trustee liability for breach of fiduciary duty, including cases involving self-dealing, imprudent investments, and failure to provide accountings. These decisions establish that fiduciaries must act with the care and diligence of a prudent person and can face personal liability, including damages and removal, for violations of their duties.</p></div>'

  +'<div class="rl-case-card"><h3>Domicile and Residency Disputes</h3>'
  +'<p>With the growth of Act 60 relocations, courts have been asked to determine an individual\u2019s domicile for tax and estate purposes. Decisions focus on objective factors\u2014where the individual maintains a home, conducts business, votes, and has social and family ties. These cases are critical for estate planning because domicile determines which jurisdiction\u2019s succession laws apply.</p></div>'

  +'<div class="rl-case-card"><h3>Will Contest and Testamentary Capacity</h3>'
  +'<p>Will contests in Puerto Rico often involve claims of lack of testamentary capacity, undue influence, or failure to comply with formal requirements. Courts apply a presumption of testamentary capacity and require clear evidence to invalidate a will. Notarized open wills (<em>testamento abierto</em>) receive the strongest presumption of validity.</p></div>'

  +'<div class="rl-case-card"><h3>Government Contract and Procurement Disputes</h3>'
  +'<p>Our practice also addresses significant government contracting cases, including bid protests, contract interpretation disputes, and procurement compliance challenges. Key decisions from Puerto Rico courts and federal tribunals have established important precedents regarding standing in bid protests, the scope of government immunity in contract disputes, and the application of federal procurement regulations in Puerto Rico.</p></div>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>Want the full case-by-case analysis?</strong> Read our in-depth article: <a href="/resources/landmark-trust-cases" style="color:#a68c42;font-weight:600;">Landmark Puerto Rico Trust Cases You Should Know \u2192</a></p></div>'

  +'<p style="font-size:.85rem;color:#a8a298;font-style:italic;margin-top:24px;">This page provides general educational information about areas of law addressed in Puerto Rico case decisions. For analysis of specific cases and their impact, visit our <a href="/blog" style="color:#a68c42;">Blog</a>.</p>'

  +'<div class="rl-sub-cta"><p><strong>Need case-specific guidance?</strong></p><p>Our attorneys can analyze how relevant decisions affect your legal situation.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-glossary': {
  title: 'Bilingual Glossary',
  subtitle: 'Essential estate planning terms in English and Spanish.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p>Puerto Rico\u2019s legal system operates in both English and Spanish. Understanding key estate planning terms in both languages is essential for effective communication with attorneys, courts, and family members.</p>'
  +'<table class="rl-glossary-table"><thead><tr><th>English</th><th>Espa\u00f1ol</th><th>Definition</th></tr></thead><tbody>'
  +'<tr><td>Beneficiary</td><td>Beneficiario</td><td>A person or entity designated to receive assets from a trust, will, or insurance policy.</td></tr>'
  +'<tr><td>Trust</td><td>Fideicomiso</td><td>A legal arrangement where assets are held by a trustee for the benefit of beneficiaries.</td></tr>'
  +'<tr><td>Trustee</td><td>Fiduciario</td><td>The person or entity responsible for managing trust assets according to the trust terms.</td></tr>'
  +'<tr><td>Grantor / Settlor</td><td>Fideicomitente</td><td>The person who creates and funds a trust.</td></tr>'
  +'<tr><td>Will / Testament</td><td>Testamento</td><td>A legal document declaring how a person\u2019s assets should be distributed after death.</td></tr>'
  +'<tr><td>Testator</td><td>Testador(a)</td><td>The person who makes a will.</td></tr>'
  +'<tr><td>Executor</td><td>Albacea</td><td>The person appointed to carry out the terms of a will and administer the estate.</td></tr>'
  +'<tr><td>Forced Heirship</td><td>Leg\u00edtima</td><td>The portion of an estate reserved by law for certain heirs (descendants and surviving spouse under the 2020 Civil Code).</td></tr>'
  +'<tr><td>Forced Heir</td><td>Heredero Forzoso / Legitimario</td><td>A person entitled by law to a share of the estate: descendants, and the surviving spouse under the 2020 Civil Code.</td></tr>'
  +'<tr><td>Declaratoria de Herederos</td><td>Declaratoria de Herederos</td><td>A judicial proceeding to identify legal heirs, establish inheritance shares, and authorize the transfer of assets. Required whether or not a will exists; additional steps follow for asset collection, administration, and partition.</td></tr>'
  +'<tr><td>Power of Attorney</td><td>Poder</td><td>A legal document authorizing someone to act on your behalf in legal or financial matters.</td></tr>'
  +'<tr><td>Intestate</td><td>Intestado(a) / Ab Intestato</td><td>Dying without a valid will; the estate is distributed according to statutory rules.</td></tr>'
  +'<tr><td>Irrevocable Trust</td><td>Fideicomiso Irrevocable</td><td>A trust that cannot be revoked by the grantor after its creation. From January 30, 2027, when Act 153-2026 takes effect, a Puerto Rico trust will be presumed revocable unless the deed declares it irrevocable — the reverse of the current rule. The grantor may reserve modification rights under §3352h to amend terms, change beneficiaries, and substitute trustees.</td></tr>'
  +'<tr><td>Asset Protection</td><td>Protecci\u00f3n de Activos</td><td>Legal strategies to shield assets from creditors, lawsuits, and judgments.</td></tr>'
  +'<tr><td>Notary Public</td><td>Notario(a)</td><td>In Puerto Rico, an attorney authorized to authenticate legal documents, including wills.</td></tr>'
  +'<tr><td>Succession</td><td>Sucesi\u00f3n</td><td>The process by which a deceased person\u2019s rights and obligations pass to their heirs.</td></tr>'
  +'<tr><td>Collation</td><td>Colaci\u00f3n</td><td>The process of adding the value of lifetime gifts back to the estate for distribution calculations.</td></tr>'
  +'<tr><td>Deed of Gift</td><td>Escritura de Donaci\u00f3n</td><td>A legal document transferring ownership of property as a gift during the donor\u2019s lifetime.</td></tr>'
  +'<tr><td>Civil Code</td><td>C\u00f3digo Civil</td><td>The primary body of law governing private legal matters in Puerto Rico, including succession.</td></tr>'
  +'<tr><td>Will Contest</td><td>Impugnaci\u00f3n de Testamento</td><td>A legal challenge to the validity of a will, typically based on capacity, undue influence, or formality defects.</td></tr>'
  +'</tbody></table>'

  +'<div class="rl-sub-cta"><p><strong>Need bilingual legal counsel?</strong></p><p>Our team is fully bilingual and serves clients in both English and Spanish.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources-process': {
  title: 'What to Expect',
  subtitle: 'A step-by-step guide to the estate planning process at Riefkohl Law.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p>Estate planning is a collaborative process. Here is what you can expect when you work with our team, from the first conversation to the execution of your documents.</p>'

  +'<div class="rl-timeline">'
  +'<div class="rl-step"><div class="rl-step-title">Step 1: Free Initial Consultation</div><div class="rl-step-desc">We begin with a free 30-minute initial consultation to understand your goals, family situation, and assets. This call helps us determine the scope of your estate plan and provide an initial assessment.</div><div class="rl-step-time">Duration: 30\u201345 minutes</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Step 2: Information Gathering</div><div class="rl-step-desc">After the initial consultation, we provide a questionnaire and checklist of documents we need\u2014asset inventories, existing estate documents, insurance policies, and family information. This stage ensures we have a complete picture of your situation.</div><div class="rl-step-time">Duration: 1\u20132 weeks (client-dependent)</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Step 3: Plan Design</div><div class="rl-step-desc">Our attorneys analyze your information and design a customized estate plan. We consider Puerto Rico\u2019s forced heirship rules, tax implications, asset protection strategies, and your specific goals. We then present our recommendations in a clear, detailed proposal.</div><div class="rl-step-time">Duration: 1\u20132 weeks</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Step 4: Review Meeting</div><div class="rl-step-desc">We meet with you to walk through the proposed plan, explain each document\u2019s purpose, and answer your questions. This is a collaborative session where we refine the plan based on your feedback and ensure you are fully comfortable with every provision.</div><div class="rl-step-time">Duration: 60\u201390 minutes</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Step 5: Document Drafting</div><div class="rl-step-desc">Our team drafts all estate planning documents, which may include wills, trusts, powers of attorney, healthcare directives, and trust funding instructions. Each document is reviewed for accuracy and compliance with Puerto Rico law.</div><div class="rl-step-time">Duration: 1\u20132 weeks</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Step 6: Execution and Signing</div><div class="rl-step-desc">We schedule a signing session, typically at our office in San Juan or via a convenient arrangement. For wills, a Puerto Rico notary public officiates the execution (witnesses are no longer mandatory under Art. 1644 of the 2020 Civil Code unless requested). Trust documents and powers of attorney are also formally executed.</div><div class="rl-step-time">Duration: 1\u20132 hours</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Step 7: Trust Funding and Implementation</div><div class="rl-step-desc">After signing, we assist with funding your trust\u2014transferring titles, updating beneficiary designations, and retitling accounts. We provide a detailed checklist and can coordinate directly with your financial institutions.</div><div class="rl-step-time">Duration: 2\u20134 weeks</div></div>'

  +'<div class="rl-step"><div class="rl-step-title">Ongoing: Periodic Review</div><div class="rl-step-desc">Life changes\u2014marriage, children, significant asset changes, new legislation\u2014may require updates to your plan. We recommend reviewing your estate plan every 3\u20135 years or whenever major life events occur.</div><div class="rl-step-time">Ongoing relationship</div></div>'
  +'</div>'

  +'<div class="rl-sub-cta"><p><strong>Ready to get started?</strong></p><p>Begin with a free 30-minute initial consultation to discuss your estate planning needs.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
}

,

'/resources/act-60-estate-planning-mistakes': {
  title: '5 Critical Mistakes Act 60 Holders Make with Estate Planning',
  subtitle: 'How to protect your tax benefits through proper planning under Puerto Rico law.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026. This page is for informational purposes only and does not constitute legal advice or create an attorney-client relationship. Consult qualified counsel before acting.</p>'

  +'<h2>Mistake 1: Not Updating Your Will After Relocating</h2>'
  +'<p>Puerto Rico is a civil law jurisdiction. The estate and succession rules are fundamentally different from common law states. Under the Civil Code (Ley 55-2020), a portion of your estate\u2014the <em>leg\u00edtima</em>\u2014is reserved by law for your children. If your mainland will attempts to leave everything to a spouse or trust without accounting for the <em>leg\u00edtima</em>, a Puerto Rico court can invalidate those provisions.</p>'
  +'<p><strong>What to do:</strong> Have a Puerto Rico-licensed attorney review your existing will. Consider a dual-will architecture\u2014one for Puerto Rico assets and one for assets elsewhere.</p>'
  +'<h2>Mistake 2: Ignoring Forced Heirship Rules</h2>'
  +'<p>Under the Civil Code (Ley 55-2020), one-half of your estate is reserved for your forced heirs\u2014your children and surviving spouse, who share the <em>leg\u00edtima</em> equally. The remaining one-half can go to anyone you choose.</p>'
  +'<p><strong>What to do:</strong> Work with an attorney who understands both civil law forced heirship and the trust structures available under <a href="/puerto-rico-trusts">Puerto Rico Law 219-2012</a>.</p>'
  +'<h2>Mistake 3: Using Only a Mainland Trust</h2>'
  +'<p>Mainland revocable living trusts were not designed with Puerto Rico\u2019s legal framework in mind. Trust recognition, governing law conflicts, and forced heirship interaction all create issues. A mainland trust does not override Puerto Rico\u2019s forced heirship rules.</p>'
  +'<p><strong>What to do:</strong> Have your existing trust reviewed by a Puerto Rico attorney who understands Law 219-2012. Create a new Puerto Rico trust that works alongside your existing structures.</p>'
  +'<h2>Mistake 4: Not Coordinating Federal and PR Estate Tax</h2>'
  +'<p>U.S. citizens in Puerto Rico are subject to federal estate tax on worldwide assets. Act 60 income tax exemptions do <strong>not</strong> extend to estate and gift taxes. While Puerto Rico abolished its local estate tax through Act 76-2017, federal estate tax still applies, and residency issues can trigger state-level estate taxes in your prior domicile. Without proper planning, your estate may face unexpected tax exposure.</p>'
  +'<p><strong>What to do:</strong> Engage an attorney and tax advisor who can model your estate tax exposure under both federal and Puerto Rico law. Consider lifetime gifting, ILITs, and charitable planning while the federal exemption is still high.</p>'
  +'<h2>Mistake 5: Failing to Maintain Residency Documentation</h2>'
  +'<p>If your residency is challenged posthumously, your estate could be treated as domiciled in your prior state, triggering state estate tax. Your Puerto Rico trust structures may be recharacterized, and Act 60 income tax benefits could be clawed back.</p>'
  +'<p><strong>What to do:</strong> Maintain meticulous records of your presence in Puerto Rico: flight records, credit card statements, doctor visits, voter registration, community involvement. Instruct your estate planning attorney on where these records are stored.</p>'
  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0 0 8px;font-size:.88rem;"><strong>Related articles:</strong></p><ul style="margin:0;padding:0 0 0 18px;font-size:.85rem;"><li><a href="/resources/trust-taxation-act-60" style="color:#a68c42;">Trust Taxation &amp; Act 60 Benefits</a> \u2014 How trusts interact with Act 60 tax incentives</li><li><a href="/resources/mainland-trust-to-puerto-rico" style="color:#a68c42;">Migrating a Mainland Trust to Puerto Rico</a> \u2014 Steps for redomiciling your trust</li><li><a href="/resources/foreign-trust-trap" style="color:#a68c42;">The Foreign Trust Trap</a> \u2014 Classification risks for mainland-created trusts</li></ul></div>'
  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/trust-vs-will-puerto-rico': {
  title: 'Puerto Rico Trust vs. Will: Which Do You Need?',
  subtitle: 'How each tool works under Puerto Rico law, and when you need both.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>How Wills Work in Puerto Rico</h2>'
  +'<p>A will (<em>testamento</em>) directs how your assets are distributed after death. Under the current Civil Code (Ley 55-2020), Puerto Rico recognizes two forms: open wills (before a notary) and holographic wills (handwritten). Wills are subject to forced heirship\u2014one-half of your estate is reserved for your forced heirs (children and surviving spouse). Wills also do not avoid the court-supervised succession process, which can take months to over a year.</p>'
  +'<h2>How Trusts Work in Puerto Rico</h2>'
  +'<p>Trusts (<em>fideicomiso</em>) are governed by <a href="/puerto-rico-trusts">Law 219-2012</a>, as amended by Act 153-2026. From January 30, 2027, a trust will be presumed <strong>revocable</strong> unless the deed declares otherwise, and any settlor may create one — an option limited until then to Act 60 IRI decree holders (13 LPRA §45147(b)). A revocable trust avoids probate and provides incapacity planning, but does not protect assets from creditors while the power to revoke survives. <strong>Irrevocable trusts</strong>, which from that date must be declared expressly, provide asset protection, estate tax reduction, and multi-generational planning, and the grantor may still reserve broad modification rights under §3352h. Under Law 219-2012 (Art. 6), a trust may last up to 75 years from its creation — or 90 years or the beneficiary’s lifetime, whichever is longer, for a trust benefiting an incapacitated person.</p>'
  +'<h2>Key Differences</h2>'
  +'<ul><li><strong>Probate avoidance:</strong> Will\u2014No. Trust\u2014Yes.</li>'
  +'<li><strong>Asset protection:</strong> Will\u2014No. Trust (irrevocable)\u2014Yes.</li>'
  +'<li><strong>Incapacity planning:</strong> Will\u2014No. Trust\u2014Yes.</li>'
  +'<li><strong>Privacy:</strong> Will\u2014Public (probate). Trust\u2014Private.</li>'
  +'<li><strong>Cost:</strong> Will\u2014$1,500\u2013$3,000. Revocable trust\u2014$7,500\u2013$15,000. Irrevocable trust\u2014$15,000\u2013$50,000+.</li></ul>'
  +'<h2>Trusts and Forced Heirship</h2>'
  +'<p>A trust does not automatically override forced heirship. However, a well-structured trust can work within the framework\u2014providing income to a spouse while preserving principal for children, and using the <em>libre disposici\u00f3n</em> half to benefit non-heirs or to provide additional flexibility in how assets are distributed.</p>'
  +'<h2>When You Need Both</h2>'
  +'<p>A trust only controls assets transferred into it. A \u201cpour-over will\u201d acts as a safety net, directing any remaining assets into the trust at death. You also need a will to name guardians for minor children and designate an executor.</p>'
  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>See also:</strong> <a href="/resources-wills-vs-trusts" style="color:#a68c42;font-weight:600;">Wills vs. Trusts in Puerto Rico \u2192</a> \u2014 Our resource guide with side-by-side overview</p></div>'
  +'<div class="rl-sub-cta"><p><strong>Not sure which approach is right?</strong></p><p>We\u2019ll review your situation and recommend a plan that fits your assets and goals under Puerto Rico law.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/forced-heirship-estate-plan': {
  title: 'How Forced Heirship Affects Your Estate Plan',
  subtitle: 'Understanding Puerto Rico\u2019s leg\u00edtima and planning strategies that work within it.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>What Is the Leg\u00edtima?</h2>'
  +'<p>The <em>leg\u00edtima</em> is the portion of your estate that Puerto Rico law reserves for forced heirs (<em>herederos forzosos</em>). Under the Civil Code (Ley 55-2020), your estate is divided into two parts:</p>'
  +'<ul><li><strong>Leg\u00edtima (1/2):</strong> Divided equally among all forced heirs (children and surviving spouse). No discretion.</li>'
  +'<li><strong>Libre disposici\u00f3n (1/2):</strong> Can go to anyone you choose.</li></ul>'
  +'<h2>Who Are Forced Heirs?</h2>'
  +'<p>Children and the surviving spouse are forced heirs under the 2020 Civil Code. If a child predeceases you, grandchildren step in by right of representation. Parents become forced heirs only if you have no descendants. The 2020 Code elevated the surviving spouse from usufruct-only rights to full forced heir status, sharing the <em>leg\u00edtima</em> equally with children.</p>'
  +'<h2>Common Conflicts for Mainland Transplants</h2>'
  +'<ul><li><strong>\u201cEverything to my spouse\u201d plans</strong> \u2014 Children are entitled to their <em>leg\u00edtima</em> at your death, not after the surviving spouse dies.</li>'
  +'<li><strong>Disinheritance</strong> \u2014 Only permitted for specific, enumerated grounds (e.g., attempted murder of the parent).</li>'
  +'<li><strong>Unequal distributions</strong> \u2014 The <em>leg\u00edtima</em> must be divided equally among all forced heirs.</li>'
  +'<li><strong>Trust-based plans</strong> \u2014 A trust does not override the <em>leg\u00edtima</em>.</li></ul>'
  +'<h2>Planning Strategies</h2>'
  +'<ul><li><strong>Use the libre disposici\u00f3n strategically</strong> to favor one heir (e.g., a child in the family business or a surviving spouse).</li>'
  +'<li><strong>Lifetime giving</strong> can reduce the estate, but collation rules may apply.</li>'
  +'<li><strong>Irrevocable trusts</strong> under <a href="/puerto-rico-trusts">Law 219-2012</a> can provide income to a spouse while preserving forced heirs\u2019 rights.</li>'
  +'<li><strong>Dual-will architecture</strong> separates Puerto Rico assets from non-PR assets.</li>'
  +'<li><strong>Life insurance</strong> proceeds are generally not part of the <em>leg\u00edtima</em> calculation.</li></ul>'
  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>See also:</strong> <a href="/resources-forced-heirship" style="color:#a68c42;font-weight:600;">Forced Heirship (Leg\u00edtima) Resource Guide \u2192</a> \u2014 Overview with planning strategies and key changes under Ley 55-2020</p></div>'
  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/asset-protection-irrevocable-trusts': {
  title: 'Puerto Rico Asset Protection with Irrevocable Trusts',
  subtitle: 'How Law 219-2012 shields your wealth from creditors, lawsuits, and divorce.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>Why Puerto Rico for Asset Protection?</h2>'
  +'<p>Law 219-2012 provides a modern trust statute with strong creditor protections based on the autonomous estate doctrine, and long trust duration. Puerto Rico\u2019s civil law system means certain doctrines creditors use on the mainland may not apply here. Note: Puerto Rico does not have an explicit self-settled asset protection trust (DAPT) statute; creditor protection depends on proper trust structuring, irrevocability, and independent trusteeship.</p>'
  +'<h2>How Irrevocable Trusts Protect Assets</h2>'
  +'<p>Assets you no longer own cannot be seized by your creditors. When you transfer assets into an irrevocable trust, the trustee holds legal title. Three key requirements:</p>'
  +'<ul><li><strong>Irrevocability</strong> \u2014 The transfer must be permanent.</li>'
  +'<li><strong>Independent trustee</strong> \u2014 Not the settlor or spouse. A professional trustee provides the strongest protection.</li>'
  +'<li><strong>Completed transfer</strong> \u2014 Assets must actually be retitled in the trust\u2019s name.</li></ul>'
  +'<h2>What It Protects Against</h2>'
  +'<ul><li>Tort judgments (car accidents, malpractice)</li><li>Business liabilities (even if the corporate veil is pierced)</li><li>Divorce (if established before marriage or proceedings)</li><li>Professional liability</li><li>Creditor claims against beneficiaries (spendthrift provisions)</li></ul>'
  +'<h2>What It Cannot Protect Against</h2>'
  +'<ul><li><strong>Fraudulent transfers</strong> \u2014 Transfers made to defraud existing creditors can be voided.</li><li><strong>Federal tax liens</strong> \u2014 IRS collection powers can reach trust assets in certain cases.</li><li><strong>Pre-existing obligations</strong> \u2014 Child support, alimony, and prior court orders.</li></ul>'
  +'<h2>Timing Is Everything</h2>'
  +'<p>The most important variable is timing. Establish your trust <strong>before</strong> any claim arises. Transferring assets after a lawsuit is filed is almost certainly a fraudulent transfer. The lesson: establish your asset protection trust while the sun is shining.</p>'
  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0;font-size:.88rem;"><strong>Want the deep dive?</strong> Read our comprehensive analysis: <a href="/resources/asset-protection-trusts-pr" style="color:#a68c42;font-weight:600;">Asset Protection Trusts Under the PR Trust Act \u2192</a></p></div>'
  +'<div class="rl-sub-cta"><p><strong>Ready to protect your assets?</strong></p><p>We design irrevocable trusts under Law 219-2012 tailored to your risk profile and goals.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/complete-guide-puerto-rico-trusts': {
  title: 'The Complete Guide to Puerto Rico Trusts',
  subtitle: 'Everything you need to know about trusts under Law 219-2012.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<h2>What Is a Trust in Puerto Rico?</h2>'
  +'<p>A trust (<em>fideicomiso</em>) is a legal arrangement where a settlor (<em>fideicomitente</em>) transfers assets to a trustee (<em>fiduciario</em>) for the benefit of beneficiaries (<em>fideicomisarios</em>). Law 219-2012 created a modern, flexible trust statute tailored to Puerto Rico\u2019s civil law system.</p>'
  +'<div class="rl-sub-cta" style="margin:32px 0;">'
  +'<p><strong>Have questions about Puerto Rico trust planning?</strong></p>'
  +'<p>Schedule a free 30-minute initial consultation to discuss your situation.</p>'
  +'<a href="/calendly">Book a Free Initial Consultation</a>'
  +'</div>'
  +'<h2>Types of Trusts</h2>'
  +'<h3>Irrevocable Trusts</h3>'
  +'<p>Once Act 153-2026 takes effect on January 30, 2027, irrevocability must be declared expressly in the deed — a silent deed will be presumed revocable. The grantor cannot revoke an irrevocable trust, but may reserve broad modification rights under §3352h—including amending trust terms, substituting trustees, and adding or removing beneficiaries. Provides strong asset protection, estate tax reduction, and multi-generational planning. Must be structured to respect <a href="/resources/forced-heirship-estate-plan">forced heirship rules</a>.</p>'
  +'<h3>Revocable Trusts</h3>'
  +'<p>From January 30, 2027, any settlor may establish a revocable trust; until then the option belongs only to Act 60 Individual Resident Investor decree holders (13 LPRA §45147(b)). Can be modified or revoked at any time by public deed. Provides probate avoidance and incapacity planning, but no asset protection while the power to revoke survives. All income is reported on the settlor’s personal tax return.</p>'
  +'<h3>Multi-Generational Trusts</h3>'
  +'<p>Designed to last multiple generations (up to 75 years from its creation under Law 219-2012, Art. 6). Assets pass without probate or estate tax at each generation.</p>'
  +'<h3>Special Purpose Trusts</h3>'
  +'<p>Charitable trusts, special needs trusts, life insurance trusts (ILITs), and business succession trusts.</p>'
  +'<h2>Creating a Trust: 5 Steps</h2>'
  +'<ol><li><strong>Define objectives</strong> \u2014 Probate avoidance? Asset protection? Estate tax reduction?</li>'
  +'<li><strong>Select the trustee</strong> \u2014 Individual, professional, or co-trustees. Independent trustees are essential for asset protection.</li>'
  +'<li><strong>Draft the trust instrument</strong> \u2014 Must address distribution standards, trustee powers, spendthrift provisions, forced heirship compliance, and governing law.</li>'
  +'<li><strong>Fund the trust</strong> \u2014 Transfer assets by deed, account retitling, or assignment. An unfunded trust provides no protection.</li>'
  +'<li><strong>Ongoing administration</strong> \u2014 Investment management, recordkeeping, tax filing, distributions, and accounting.</li></ol>'
  +'<h2>Tax Considerations</h2>'
  +'<ul><li>Federal income tax: grantor trusts (taxed to settlor) vs. non-grantor trusts (taxed to trust)</li>'
  +'<li>Puerto Rico income tax depends on trust situs, residency, and income source</li>'
  +'<li>Irrevocable trust assets generally removed from federal taxable estate</li>'
  +'<li>Federal estate tax exemption of $15M per individual (made permanent by the One Big Beautiful Bill Act with inflation indexing)</li></ul>'
  +'<div class="rl-sub-cta" style="margin:36px 0 !important;"><p><strong>Ready to start planning your Puerto Rico trust?</strong></p><p>A free 30-minute initial consultation will help you understand which trust type fits your situation. Flat-fee pricing.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  +'<h2>Common Mistakes</h2>'
  +'<ul><li>Failing to fund the trust after creation</li><li>Choosing the wrong trustee</li><li>Ignoring forced heirship</li><li>Retaining too much control (undermines asset protection)</li><li>Not updating the trust after life changes</li><li>Using a mainland trust without Puerto Rico review</li></ul>'
  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:16px 20px;margin:24px 0;border-radius:0 8px 8px 0;"><p style="margin:0 0 8px;font-size:.88rem;"><strong>Go deeper with our Trust Law Series:</strong></p><ul style="margin:0;padding:0 0 0 18px;font-size:.85rem;"><li><a href="/resources/what-is-puerto-rico-trust" style="color:#a68c42;">What Is a Puerto Rico Trust?</a> \u2014 The autonomous estate concept</li><li><a href="/resources/act-60-trust-planning" style="color:#a68c42;">Trust Planning for Act 60 Investors</a> \u2014 Mainland vs. PR trust decision</li><li><a href="/resources/trust-costs-puerto-rico" style="color:#a68c42;">Trust Costs</a> \u2014 Transparent pricing breakdown</li><li><a href="/resources/modifying-irrevocable-trusts" style="color:#a68c42;">Modifying &amp; Decanting Irrevocable Trusts</a> \u2014 When and how changes are possible</li><li><a href="/resources/special-needs-trusts-medicaid" style="color:#a68c42;">Special Needs Trusts &amp; Medicaid</a> \u2014 Protecting beneficiaries with disabilities</li><li><a href="/resources/ilits-and-slats" style="color:#a68c42;">ILITs and SLATs</a> \u2014 Advanced insurance and spousal trust strategies</li></ul></div>'
  +'<div class="rl-sub-cta"><p><strong>Ready to explore trust planning?</strong></p><p>We create trusts under Law 219-2012 tailored to your assets, family, and goals.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/fideicomiso-irrevocable-puerto-rico': {
  title: 'Fideicomiso Irrevocable en Puerto Rico',
  subtitle: 'Gu\u00eda completa bajo la Ley 219-2012: protecci\u00f3n de activos, beneficios contributivos y planificaci\u00f3n sucesoral.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Volver a Recursos</a>'
  +'<h2>\u00bfQu\u00e9 es un fideicomiso irrevocable?</h2>'
  +'<p>Un fideicomiso irrevocable es un acuerdo legal donde el fideicomitente transfiere activos a un fiduciario, quien los administra en beneficio de los fideicomisarios. Una vez creado, <strong>no puede modificarse ni revocarse unilateralmente</strong>. Esta cesi\u00f3n de control es lo que le da su poder: protecci\u00f3n de activos, beneficios contributivos y planificaci\u00f3n sucesoral.</p>'
  +'<h2>La Ley 219-2012</h2>'
  +'<p>Antes de 2012, Puerto Rico carec\u00eda de un estatuto integral de fideicomisos. La Ley 219-2012 cre\u00f3 un marco legal moderno con reconocimiento pleno ante los tribunales, flexibilidad en la estructura, separaci\u00f3n patrimonial y compatibilidad con el derecho civil.</p>'
  +'<h2>Beneficios contributivos</h2>'
  +'<ul><li><strong>Reducci\u00f3n del patrimonio imponible:</strong> Los activos en el fideicomiso se excluyen del caudal relicto.</li>'
  +'<li><strong>Planificaci\u00f3n con la contribuci\u00f3n sobre ingresos:</strong> Los ingresos pueden tributar al fideicomiso como entidad separada.</li>'
  +'<li><strong>Para titulares de Ley 60:</strong> Los beneficios del fideicomiso se suman a las exenciones del decreto, pero las exenciones de Ley 60 <strong>no aplican</strong> al impuesto sobre caudal relicto.</li></ul>'
  +'<h2>Protecci\u00f3n de activos</h2>'
  +'<p>Los activos transferidos constituyen un patrimonio separado. Los acreedores personales no pueden reclamar los activos del fideicomiso, con la excepci\u00f3n de transferencias fraudulentas\u2014transferencias realizadas cuando ya era insolvente o con intenci\u00f3n de defraudar acreedores.</p>'
  +'<h2>Fideicomiso irrevocable y la leg\u00edtima</h2>'
  +'<p>Un fideicomiso <strong>no puede eludir la leg\u00edtima</strong>. Sin embargo, puede proporcionar flexibilidad: proveer para el c\u00f3nyuge mientras preserva los derechos de los hijos, utilizar la mitad de libre disposici\u00f3n, y estructurar distribuciones para proteger a herederos j\u00f3venes.</p>'
  +'<h2>C\u00f3mo crear un fideicomiso irrevocable</h2>'
  +'<ol><li>Defina sus objetivos</li><li>Seleccione al fiduciario</li><li>Identifique los activos</li><li>Redacte el instrumento con un abogado de Puerto Rico</li><li>Transfiera los activos</li><li>Administraci\u00f3n continua</li></ol>'
  +'<div class="rl-sub-cta"><p><strong>\u00bfListo para explorar si un fideicomiso irrevocable es adecuado?</strong></p><p>Agende una consulta gratuita para discutir c\u00f3mo la Ley 219-2012 puede beneficiar su planificaci\u00f3n patrimonial.</p><a href="/calendly">Agendar Consulta Gratuita</a></div>'
  }
},

'/resources/planificacion-sucesoral-puerto-rico': {
  title: 'Planificaci\u00f3n Sucesoral en Puerto Rico',
  subtitle: 'Lo que todo residente debe saber: leg\u00edtima, testamentos, fideicomisos y m\u00e1s.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Volver a Recursos</a>'
  +'<h2>Componentes esenciales</h2>'
  +'<h3>1. El testamento</h3>'
  +'<p>Bajo el C\u00f3digo Civil actual (Ley 55-2020), Puerto Rico reconoce dos tipos de testamento: el <strong>testamento abierto</strong> (ante notario\u2014ya no requiere testigos obligatoriamente bajo el Art. 1644, salvo que lo solicite el testador o el notario) y el <strong>testamento ol\u00f3grafo</strong> (escrito a mano, m\u00e1s vulnerable a impugnaci\u00f3n). <em>Nota: El testamento cerrado fue eliminado por la Ley 55-2020.</em></p>'
  +'<h3>2. La leg\u00edtima</h3>'
  +'<p>Bajo el C\u00f3digo Civil (Ley 55-2020), la mitad de su patrimonio est\u00e1 reservada para sus herederos forzosos\u2014sus hijos y c\u00f3nyuge sobreviviente, quienes comparten la <em>leg\u00edtima</em> en partes iguales. No puede desheredar a un hijo excepto en circunstancias muy limitadas.</p>'
  +'<h3>3. Fideicomisos</h3>'
  +'<p>Los <a href="/puerto-rico-trusts">fideicomisos bajo la Ley 219-2012</a> evitan la declaratoria de herederos, proporcionan planificaci\u00f3n de incapacidad, protegen activos y mantienen privacidad.</p>'
  +'<h3>4. Poderes legales</h3>'
  +'<p>Un <strong>poder general duradero</strong> autoriza a alguien a manejar sus asuntos financieros si queda incapacitado. Sin este documento, su familia necesitar\u00eda solicitar tutela judicial.</p>'
  +'<h3>5. Directiva anticipada de salud</h3>'
  +'<p>Establece sus deseos sobre tratamiento m\u00e9dico y designa un agente de salud para tomar decisiones en su nombre.</p>'
  +'<h2>Errores comunes</h2>'
  +'<ul><li>No tener plan alguno</li><li>Usar un testamento de otro estado sin revisi\u00f3n</li><li>No actualizar despu\u00e9s de cambios de vida</li><li>Ignorar la coordinaci\u00f3n entre jurisdicciones</li><li>No considerar la contribuci\u00f3n federal sobre caudal relicto</li></ul>'
  +'<div class="rl-sub-cta"><p><strong>\u00bfNecesita crear o actualizar su plan sucesoral?</strong></p><p>Evaluaremos su situaci\u00f3n y le recomendaremos la estructura que mejor proteja a su familia.</p><a href="/calendly">Agendar Consulta Gratuita</a></div>'
  }
},

'/resources/ley-60-guia-inversionistas': {
  title: 'Ley 60: Gu\u00eda para Inversionistas',
  subtitle: 'Requisitos de residencia, beneficios contributivos, proceso de solicitud y errores comunes.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Volver a Recursos</a>'
  +'<h2>Beneficios contributivos clave</h2>'
  +'<p><em>Los beneficios espec\u00edficos dependen de los t\u00e9rminos del decreto, la fecha de solicitud y la legislaci\u00f3n vigente. Las condiciones est\u00e1n sujetas a cambios legislativos; consulte con un abogado antes de tomar decisiones.</em></p>'
  +'<ul><li><strong>Exenci\u00f3n sobre ganancias de capital</strong> acumuladas despu\u00e9s de establecer residencia (el porcentaje depende del decreto otorgado)</li>'
  +'<li><strong>Exenci\u00f3n sobre intereses y dividendos</strong> de fuentes dentro de Puerto Rico (seg\u00fan t\u00e9rminos del decreto)</li>'
  +'<li><strong>4% sobre servicios de exportaci\u00f3n</strong> (Cap\u00edtulo 3)</li>'
  +'<li><strong>Exenci\u00f3n de contribuciones federales</strong> sobre ingreso de fuente puertorrique\u00f1a (IRC \u00a7933)</li></ul>'
  +'<p><strong>No est\u00e1 exento:</strong> Ingresos de fuente estadounidense, ganancias pre-mudanza, impuesto sobre caudal relicto, ni contribuciones sobre n\u00f3mina.</p>'
  +'<h2>Requisitos de residencia (IRC \u00a7937)</h2>'
  +'<p>Debe cumplir <strong>las tres pruebas</strong> simult\u00e1neamente para cualificar como residente bona fide:</p>'
  +'<ul><li><strong>Prueba de presencia f\u00edsica:</strong> Al menos 183 d\u00edas en Puerto Rico durante el a\u00f1o contributivo</li>'
  +'<li><strong>Prueba de hogar contributivo (<em>Tax Home Test</em>):</strong> Su lugar principal de actividad econ\u00f3mica debe estar en PR</li>'
  +'<li><strong>Prueba de conexi\u00f3n m\u00e1s estrecha (<em>Closer Connection Test</em>):</strong> Residencia principal, registro de votante, licencia de conducir, cuentas bancarias, m\u00e9dico y participaci\u00f3n comunitaria en PR</li></ul>'
  +'<p><em>Nota: Los 183 d\u00edas por s\u00ed solos no son suficientes. El incumplimiento de cualquiera de las tres pruebas puede resultar en la descalificaci\u00f3n de su residencia.</em></p>'
  +'<h2>Proceso de solicitud (general)</h2>'
  +'<ol><li>Establezca residencia bona fide en Puerto Rico (propiedad, licencia, registro de votante, cuentas bancarias)</li>'
  +'<li>Prepare y presente solicitud ante el DDEC</li>'
  +'<li>Revisi\u00f3n y aprobaci\u00f3n (puede tomar varios meses)</li>'
  +'<li>Cumplimiento continuo con las obligaciones t\u00edpicas del decreto (informes anuales, donaci\u00f3n caritativa, compra de propiedad residencial dentro del plazo establecido)</li></ol>'
  +'<p><em>Las obligaciones espec\u00edficas del decreto pueden variar seg\u00fan la fecha de solicitud y enmiendas legislativas. Verifique los requisitos vigentes antes de solicitar.</em></p>'
  +'<h2>Ley 60 y planificaci\u00f3n sucesoral</h2>'
  +'<p>Los beneficios de Ley 60 <strong>no se extienden al impuesto sobre caudal relicto</strong>. Su patrimonio sigue sujeto al impuesto federal. Puerto Rico tiene reglas de herencia forzosa que no existen en estados continentales. Un <a href="/resources/fideicomiso-irrevocable-puerto-rico">fideicomiso irrevocable</a> puede reducir su patrimonio imponible.</p>'
  +'<h2>Errores comunes</h2>'
  +'<ul><li>Asumir que comprar una casa es suficiente para residencia</li><li>No mantener registros de presencia</li><li>Ignorar las reglas de fuente de ingresos</li><li>No cumplir con los requisitos del decreto</li><li>No planificar la sucesi\u00f3n\u2014los beneficios mueren con usted</li></ul>'
  +'<div class="rl-sub-cta"><p><strong>\u00bfConsiderando mudarse bajo Ley 60?</strong></p><p>Asesoramos en todas las etapas\u2014desde planificaci\u00f3n pre-mudanza hasta cumplimiento y planificaci\u00f3n sucesoral.</p><a href="/calendly">Agendar Consulta</a></div>'
  }
},

'/resources/declaratoria-de-herederos-puerto-rico': {
  title: 'Proceso de Declaratoria de Herederos',
  subtitle: 'Gu\u00eda del proceso sucesorio en Puerto Rico: requisitos, plazos, costos y c\u00f3mo evitarlo.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Volver a Recursos</a>'
  +'<h2>\u00bfQu\u00e9 es la declaratoria de herederos?</h2>'
  +'<p>Es un procedimiento judicial mediante el cual un tribunal identifica a los herederos legales, establece la proporci\u00f3n en que heredan y autoriza la transferencia de bienes. Sin esta resoluci\u00f3n, las instituciones financieras no liberar\u00e1n cuentas y el Registro de la Propiedad no inscribir\u00e1 transferencias.</p>'
  +'<h2>El proceso paso a paso</h2>'
  +'<div class="rl-timeline">'
  +'<div class="rl-step"><div class="rl-step-title">Paso 1: Certificado de defunci\u00f3n</div><div class="rl-step-desc">Obtener copia certificada del Registro Demogr\u00e1fico.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 2: Localizar el testamento</div><div class="rl-step-desc">Consultar el \u00edndice del Colegio de Notarios. Testamentos ol\u00f3grafos requieren adveraci\u00f3n judicial.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 3: Contratar abogado</div><div class="rl-step-desc">La complejidad del procedimiento hace la representaci\u00f3n legal pr\u00e1cticamente indispensable.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 4: Presentar demanda</div><div class="rl-step-desc">Ante el Tribunal de Primera Instancia con certificado de defunci\u00f3n, testamento, inventario de bienes y certificaciones de CRIM y Hacienda.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 5: Publicaci\u00f3n de edictos</div><div class="rl-step-desc">Avisos legales en peri\u00f3dico para notificar a herederos desconocidos y acreedores.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 6: Periodo de espera</div><div class="rl-step-desc">30 a 60 d\u00edas para que acreedores y herederos presenten reclamaciones.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 7: Resoluci\u00f3n judicial</div><div class="rl-step-desc">El tribunal declara qui\u00e9nes son los herederos y en qu\u00e9 proporci\u00f3n.</div></div>'
  +'<div class="rl-step"><div class="rl-step-title">Paso 8: Transferencia</div><div class="rl-step-desc">Con la resoluci\u00f3n, los herederos pueden transferir bienes inmuebles, acceder a cuentas y completar la distribuci\u00f3n.</div></div>'
  +'</div>'
  +'<h2>Plazos t\u00edpicos</h2>'
  +'<ul><li><strong>Caso simple:</strong> 6\u201312 meses</li><li><strong>Caso moderado:</strong> 12\u201318 meses</li><li><strong>Caso complejo:</strong> 18 meses a varios a\u00f1os</li></ul>'
  +'<h2>C\u00f3mo evitar la declaratoria</h2>'
  +'<ul><li><strong>Fideicomisos:</strong> Los activos pasan directamente a los beneficiarios en semanas, no meses.</li>'
  +'<li><strong>Beneficiarios designados:</strong> P\u00f3lizas de seguro, cuentas de retiro (IRA, 401k), cuentas POD/TOD.</li>'
  +'<li><strong>Planificaci\u00f3n integral:</strong> Fideicomiso + designaciones de beneficiario + testamento como red de seguridad.</li></ul>'
  +'<div class="rl-sub-cta"><p><strong>\u00bfNecesita ayuda con una declaratoria o quiere evitarla?</strong></p><p>Le ayudaremos a navegar el proceso o a crear un plan que proteja a su familia.</p><a href="/calendly">Agendar Consulta Gratuita</a></div>'
  }
},

'/resources/bona-fide-residency-puerto-rico': {
  title: 'Puerto Rico Bona Fide Residency & the Source-of-Income Rules',
  subtitle: 'A plain-English guide to the three residency tests under IRC \xa7937 and how income sourcing determines what an Act 60 decree actually saves you.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'

  +'<p style="font-size:.85rem;color:#706b62;">General informational introduction, current as of June 2026. For educational purposes only \u2014 not legal or tax advice, and not a substitute for advice from qualified counsel about your specific facts.</p>'

  +'<p>If you are considering relocating to Puerto Rico to take advantage of Act 60, there is a threshold question that matters more than the decree itself: <strong>are you a \u201cbona fide resident\u201d of Puerto Rico for federal tax purposes?</strong> The Act 60 decree is a Puerto Rico instrument that fixes your <em>Commonwealth</em> tax treatment. The far larger federal benefit \u2014 excluding Puerto Rico-source income from your U.S. return \u2014 comes from a separate set of Internal Revenue Code provisions and depends entirely on qualifying as a bona fide resident under <strong>IRC \xa7937</strong>. Get residency wrong and the federal exclusion disappears, no matter what your decree says.</p>'

  +'<p>This guide explains the two-layer framework, the three residency tests every applicant must satisfy, and the source-of-income rules that decide how much of your income the exclusion actually reaches. It is written for prospective Act 60 applicants and the advisors who serve them.</p>'

  +'<div style="background:#f8f6f0;border-left:4px solid #bfa35d;padding:18px 22px;margin:26px 0;border-radius:0 8px 8px 0;"><p style="margin:0 0 8px;font-weight:700;color:#1a2033;">The short version</p><ul style="margin:0;padding:0 0 0 18px;font-size:.9rem;"><li><strong>Residency is the gateway.</strong> Without bona fide residency, the federal \xa7933 exclusion does not apply at all.</li><li><strong>Three tests, every year.</strong> You must pass the presence test, the tax home test, and the closer connection test \u2014 all of them, for the same taxable year.</li><li><strong>Sourcing decides the payoff.</strong> U.S.-corporate dividends and U.S.-payor interest stay U.S.-source and remain federally taxable even after a perfect move.</li><li><strong>Document everything.</strong> Keep a contemporaneous day count and connection records, and file Form 8898 when you begin or end residency.</li></ul></div>'

  +'<h2>1. Why Bona Fide Residency Matters: A Two-Layer Framework</h2>'
  +'<p>A United States citizen is taxed on worldwide income regardless of where they live. Moving to a U.S. territory does not, by itself, change that. The federal benefit comes from a narrow set of Code provisions \u2014 IRC \xa7\xa7931\u2013937, and, for Puerto Rico, the income exclusion of <strong>IRC \xa7933</strong> \u2014 that remove certain territory-source income from federal gross income, but <em>only</em> for an individual who qualifies as a bona fide resident of the territory.</p>'
  +'<p>Bona fide residency is therefore the gateway. Without it, the federal exclusion does not apply at all, and a Puerto Rico Act 60 decree confers only Commonwealth-level benefits. The provisions reach five territories: American Samoa, Guam, the Northern Mariana Islands, Puerto Rico, and the U.S. Virgin Islands (Treas. Reg. \xa71.937-1(a)(2)(i)).</p>'
  +'<p>Two structural features matter throughout. <strong>First, residency is tested year by year.</strong> Qualifying one year does not lock in any other. <strong>Second, it is essentially binary</strong> \u2014 a taxpayer either is or is not a bona fide resident for the taxable year (subject to a limited year-of-move rule, discussed below). Only natural persons can qualify; corporations, partnerships, trusts, and estates cannot (Treas. Reg. \xa71.937-1(b)(3)).</p>'

  +'<h2>2. The Three Tests at a Glance</h2>'
  +'<p>IRC \xa7937(a) and Treas. Reg. \xa71.937-1 impose three requirements, <strong>all of which must be satisfied for the same taxable year</strong>: (1) the presence test, (2) the tax home test, and (3) the closer connection test. The presence test is mechanical day-counting; the tax home and closer connection tests are qualitative and overlap heavily with one another. Failing any single test means the individual is not a bona fide resident for that year \u2014 and forfeits the federal exclusion for that year.</p>'

  +'<h2>3. The Presence Test (Treas. Reg. \xa71.937-1(c))</h2>'
  +'<p>A U.S. citizen or resident alien satisfies the presence test for a year by meeting <strong>any one of five alternatives</strong>:</p>'
  +'<ol><li>Present in Puerto Rico for at least <strong>183 days</strong> during the taxable year (the standard test, and the cleanest profile).</li>'
  +'<li>Present in the territory at least <strong>549 days over the three-year period</strong> of the current and two preceding years, with at least 60 days in the territory in each of those three years.</li>'
  +'<li>Present in the United States <strong>no more than 90 days</strong> during the taxable year.</li>'
  +'<li>Had no more than <strong>$3,000 of U.S. earned income</strong> (the figure in \xa7861(a)(3)(B); \u201cearned income\u201d per \xa71.911-3(b)) and spent more days in the territory than in the United States.</li>'
  +'<li>Had <strong>no \u201csignificant connection\u201d</strong> to the United States during the taxable year.</li></ol>'

  +'<h3>How days are counted</h3>'
  +'<p>You are present in Puerto Rico on any day you are physically there at any time, and present in the U.S. on any day you are physically in the U.S. at any time. A day spent in <em>both</em> the U.S. and Puerto Rico counts as a <strong>territory day</strong>. Several U.S. days do not count against you \u2014 days as a student, qualifying medical-treatment days, transit days of under 24 hours between two foreign points, days competing as a professional athlete in a charitable event, and days serving as an elected or appointed territorial official. Conversely, days spent outside Puerto Rico to receive (or to accompany a parent, spouse, or child receiving) qualifying medical treatment, and days lost to a federally declared major disaster or mandatory evacuation, are counted as <strong>territory presence</strong> \u2014 subject to specific documentation requirements (Treas. Reg. \xa71.937-1(c)(3)\u2013(4)).</p>'

  +'<h3>What counts as a \u201csignificant connection\u201d (alternative 5)</h3>'
  +'<p>A taxpayer has a significant connection to the U.S. if they have (a) a permanent home in the U.S., (b) current U.S. voter registration, or (c) a spouse or minor child (under 18) whose principal place of abode is in the U.S. (with narrow custody and student exceptions). A property rented out to others is generally <em>not</em> a \u201cpermanent home\u201d unless the taxpayer also uses it as a residence (Treas. Reg. \xa71.937-1(c)(5)). Nonresident aliens use a different rule, substituting substantial-presence principles applied to the territory (\xa71.937-1(c)(2)).</p>'

  +'<h3>What compliance looks like</h3>'
  +'<p>Keep a <strong>contemporaneous travel log and day count</strong>; retain boarding passes, calendars, and travel records. If you rely on medical or disaster days, assemble the physician certification and supporting records the regulation requires and be prepared to produce them within 30 days of an IRS request.</p>'

  +'<h2>4. The Tax Home Test (Treas. Reg. \xa71.937-1(d))</h2>'
  +'<p>You must <strong>not have a tax home outside Puerto Rico during any part of the taxable year</strong>. \u201cTax home\u201d uses the principles of \xa7911(d)(3): it is your regular or principal place of business. If there is no such place \u2014 because of the nature of the business, or because you are not carrying on a trade or business \u2014 the tax home is your regular place of abode in a real and substantial sense. In practice, a worker or business owner generally needs their principal place of business in Puerto Rico, while a retiree or passive investor needs their main home there.</p>'
  +'<p>Note the <strong>\u201cany part of the year\u201d standard</strong> \u2014 this is stricter than the presence test, which is measured over the whole year. Limited exceptions exist for seafarers and for disregarded student/government-official days, and the year-of-move rule relaxes the full-year requirement for the transition year. Compliance means genuinely locating the principal place of business in Puerto Rico (office, clients, where the work is actually performed) or, for non-business individuals, making the island the true center of home life.</p>'

  +'<h2>5. The Closer Connection Test (Treas. Reg. \xa71.937-1(e))</h2>'
  +'<p>You must <strong>not have a closer connection to the United States or a foreign country than to Puerto Rico during any part of the year</strong>. This applies the factors of \xa77701(b)(3)(B)(ii) and Treas. Reg. \xa7301.7701(b)-2(d): the location of your permanent home; the location of your family; the location of personal belongings such as cars and furniture; social, political, cultural, and religious affiliations; business activities (other than those constituting the tax home); the jurisdiction that issued your driver\u2019s license; where you are registered to vote; and the jurisdiction listed as your residence on official forms.</p>'
  +'<p>The comparison is Puerto Rico against the <em>aggregate</em> of your U.S. and foreign connections, and it is a <strong>totality-of-the-circumstances test</strong> \u2014 no single factor controls. The regulation\u2019s own Example 7 (a taxpayer who relocates but keeps his family, home, driver\u2019s license, voter registration, and banking on the mainland) shows how readily this test fails even when the person spends real time on the island. Compliance means moving the indicia of life to Puerto Rico: driver\u2019s license, voter registration, family, vehicles and belongings, bank and professional and religious affiliations, and mailing address.</p>'

  +'<h2>6. How the Presence-Test Alternatives Affect the Other Two Tests</h2>'
  +'<p>This is the central planning point, and where most prospective applicants are misled. Because there are five ways to clear the presence test, a taxpayer can technically satisfy presence while spending <strong>fewer than 183 days</strong> in Puerto Rico \u2014 even substantial time off-island. But the tax home and closer connection tests must <em>still</em> be met for the entire year, and the very facts that let someone use a non-183-day alternative frequently create tax-home and closer-connection problems:</p>'
  +'<ul><li><strong>Alternative 3 (\u226490 U.S. days)</strong> leaves room for large amounts of time in foreign countries or in the territory. That is fine for presence, but if the off-island time reflects a business or a home elsewhere, the tax home or closer connection test can fail.</li>'
  +'<li><strong>Alternative 4 (&lt;$3,000 U.S. earned income + more territory days than U.S. days)</strong> is illustrated by the regulation\u2019s Example 2: a retiree with only 175 territory days, a U.S. vacation home, and more than 90 U.S. days flunks the 183-day count yet meets presence under alternative 4. She must still independently clear tax home and closer connection \u2014 and that U.S. vacation home is exactly the kind of fact that threatens the closer connection test.</li>'
  +'<li><strong>Alternative 5 (no significant connection)</strong> is defeated by a U.S. permanent home, U.S. voter registration, or a minor child living stateside. Those same facts are also strong evidence of a closer U.S. connection \u2014 so a single fact can sink two tests at once.</li>'
  +'<li><strong>Alternative 2 (549 days over three years)</strong> can let a low-presence year (as few as 60 territory days) qualify on presence, but a 60-day year is very hard to reconcile with having one\u2019s tax home and closest connections in Puerto Rico.</li></ul>'
  +'<p><strong>Bottom line:</strong> the presence test is the floor, not the finish line. Whichever alternative you use, you must independently satisfy the tax home and closer connection tests for the whole year, and choosing an alternative that tolerates more time or more ties off-island raises your risk under the other two tests. The cleanest profile remains <strong>183-plus territory days with home, business, family, and personal indicia all genuinely relocated.</strong></p>'

  +'<h2>7. The Year of the Move (Treas. Reg. \xa71.937-1(f))</h2>'
  +'<p>A special transition rule can treat a person as a bona fide resident for the part of the year following a move (Puerto Rico has its own variant for the year of departure). It generally requires that the individual was not a resident in the three preceding years, satisfied the tax home and closer connection tests for the last 183 days of the move year, and is a resident for the three following years. The rule should never be assumed \u2014 it must be checked against your actual move timeline.</p>'

  +'<h2>8. The General Source-of-Income Rules</h2>'
  +'<p>Once residency is established, the next question is which income is <strong>territory-source</strong> (eligible for the exclusion or the Act 60 rate) and which remains <strong>U.S.-source</strong> (still federally taxable). IRC \xa7937(b) and Treas. Reg. \xa71.937-2 apply the ordinary U.S. source rules of \xa7\xa7861\u2013865 to Puerto Rico, generally by substituting the territory for \u201cthe United States.\u201d Two overlays are critical: (i) the <strong>U.S.-income rule</strong> \u2014 income that is U.S.-source or U.S.-effectively-connected under \xa7\xa7861\u2013865 can never be territory-source (\xa7937(b)(2); Treas. Reg. \xa71.937-2(c)); and (ii) an <strong>anti-conduit rule</strong> plus a cap that prevents a resident from generating more territory-source income than a similarly situated nonresident would have U.S.-source income.</p>'
  +'<p>The principal categories:</p>'
  +'<ul><li><strong>Capital gains \u2014 residence of the seller.</strong> Gain on the sale of personal property, including securities, is sourced to the seller\u2019s residence (\xa7865(a)). A bona fide Puerto Rico resident\u2019s gains are therefore generally territory-source. <em>Caveat:</em> appreciation that built up <em>before</em> the move, on assets held before the move, is generally treated as U.S.-source if sold within 10 years of the move, unless you elect under Treas. Reg. \xa71.937-2(f)(1) to treat only the pre-move portion that way (Treas. Reg. \xa71.937-2(f) \u2014 the \u201c10-year lookback\u201d).</li>'
  +'<li><strong>Interest \u2014 residence of the payor.</strong> Interest is sourced to the residence of the obligor that pays it, not the recipient (\xa7861(a)(1)). Interest paid by a U.S. person or U.S. corporation is generally U.S.-source regardless of where the recipient lives.</li>'
  +'<li><strong>Dividends \u2014 where the paying entity is organized.</strong> Dividends are sourced to the place of incorporation of the paying corporation (\xa7861(a)(2)). A dividend from a U.S. (e.g., Delaware) corporation is U.S.-source no matter where the shareholder resides; relocating does not convert U.S. corporate dividends into territory income. <strong>This is the single most common point of client confusion.</strong></li>'
  +'<li><strong>Real property \u2014 where it is located.</strong> Income from real property \u2014 both rents and gain on sale \u2014 is sourced to where the property is located (\xa7861(a)(4)\u2013(5)). Puerto Rico real estate produces territory income; mainland real estate produces U.S. income.</li>'
  +'<li><strong>Personal services \u2014 where performed.</strong> Compensation is sourced to where the services are physically performed (\xa7861(a)(3)). Work done in Puerto Rico is territory-source; work done on the mainland is U.S.-source \u2014 which is why mainland working days matter.</li></ul>'
  +'<p><strong>Practical upshot:</strong> a portfolio of U.S.-corporate dividends and U.S.-issuer interest generally remains U.S.-source and federally taxable even after a successful move. The exclusion and the Act 60 rate bite hardest on territory-source capital gains (on assets acquired <em>after</em> the move), territory-source services, and territory-source business income.</p>'

  +'<h2>9. Practical Takeaways</h2>'
  +'<ul><li>All three tests must be met <strong>every year</strong>; the cleanest facts are 183-plus territory days plus genuine relocation of home, business, family, and personal indicia.</li>'
  +'<li>The presence test is mechanical; the <strong>tax home and closer connection tests are where most disputes and audit risk arise.</strong></li>'
  +'<li>Source rules \u2014 not residency alone \u2014 determine how much income actually benefits. U.S.-corporate dividends and U.S.-payor interest stay U.S.-source.</li>'
  +'<li>File <strong>Form 8898</strong> to notify the IRS when beginning or ending bona fide residency (\xa7937(c)), and maintain day-count and connection records contemporaneously.</li></ul>'

  +'<h2>Frequently Asked Questions</h2>'
  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What is a bona fide resident of Puerto Rico for federal tax purposes?</button>'
  +'<div class="rl-faq-a"><p>A bona fide resident is an individual who satisfies all three tests of IRC \xa7937 for the taxable year: the presence test, the tax home test, and the closer connection test. Only natural persons can qualify \u2014 corporations, partnerships, trusts, and estates cannot. Bona fide residency is the gateway to the federal income exclusion under IRC \xa7933.</p></div></div>'
  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">Do I have to spend 183 days a year in Puerto Rico to qualify for Act 60?</button>'
  +'<div class="rl-faq-a"><p>Not strictly for the presence test \u2014 it has five alternatives, and some allow fewer than 183 territory days. But you must still independently satisfy the tax home and closer connection tests for the entire year, and spending substantial time off-island makes those harder to meet. The cleanest profile remains 183-plus days in Puerto Rico with your home, business, and family genuinely relocated.</p></div></div>'
  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">Does Act 60 make my U.S. dividends and interest tax-free?</button>'
  +'<div class="rl-faq-a"><p>Generally no. Dividends are sourced to where the paying corporation is incorporated, so a dividend from a U.S. (e.g., Delaware) corporation stays U.S.-source and federally taxable no matter where you live. Interest is sourced to the residence of the payor, so interest from a U.S. issuer also stays U.S.-source. The exclusion and the Act 60 rate apply mainly to Puerto Rico-source capital gains on post-move assets, Puerto Rico-source services, and Puerto Rico-source business income.</p></div></div>'
  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What happens to capital gains on assets I owned before moving to Puerto Rico?</button>'
  +'<div class="rl-faq-a"><p>Appreciation that accrued before you became a bona fide resident is generally treated as U.S.-source and remains subject to federal capital gains tax even if you sell after the move \u2014 the \u201c10-year lookback\u201d under Treas. Reg. \xa71.937-2(f). Only post-move appreciation is generally territory-source. An election under Treas. Reg. \xa71.937-2(f)(1) can limit U.S. tax to the pre-move portion; plan it before you sell.</p></div></div>'
  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What records do I need to prove bona fide residency?</button>'
  +'<div class="rl-faq-a"><p>Keep a contemporaneous travel log and day count, plus boarding passes, calendars, and travel records. Move the indicia of your life to Puerto Rico \u2014 driver\u2019s license, voter registration, family, vehicles, bank and professional affiliations, and mailing address. File Form 8898 when you begin or end residency. If you rely on medical or disaster days, keep the physician certification and supporting records the regulation requires.</p></div></div>'

  +'<h2>Related Resources</h2>'
  +'<ul><li><a href="/resources/act-38-2026-hb-505">Act 38-2026 (HB 505): What Changed for Act 60 Investors</a> \u2014 the new 4% rate, grandfathering, and the federal 10-year lookback.</li>'
  +'<li><a href="/resources/irs-enforcement-act-60">IRS Enforcement of Act 60</a> \u2014 how residency and sourcing claims are audited and prosecuted.</li>'
  +'<li><a href="/resources/federal-reporting-act-60">Federal Reporting: FBAR, FATCA &amp; Form 8898</a> \u2014 the filings that survive your move.</li>'
  +'<li><a href="/resources-act60">Estate Planning for Act 60 Decree Holders</a> \u2014 coordinating residency with your estate plan.</li></ul>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},


'/resources/act-38-2026-hb-505': {
  title: 'Act 38-2026 (HB 505): What Changed for Act 60 Investors',
  subtitle: 'The most significant changes to Act 60 since the program\u2019s creation.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'

  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026. Tax law is subject to change. This page is for informational purposes only and does not constitute legal advice or create an attorney-client relationship. Consult qualified counsel before acting.</p>'

  +'<h2>Overview</h2>'
  +'<p>In March 2026, Puerto Rico enacted Act 38-2026 (originally House Bill 505), the most significant amendment to the Act 60 Individual Resident Investor (IRI) program since its creation as Act 22-2012. The law changes the preferential tax rate for new applicants, extends the program\u2019s lifespan, and introduces new requirements\u2014while grandfathering existing decree holders.</p>'

  +'<h2>Key Changes</h2>'
  +'<h3>New 4% Tax Rate for Post-2026 Applicants</h3>'
  +'<p>Applications filed on or after <strong>January 1, 2027</strong> will be subject to a <strong>4% preferential tax rate</strong> on post-residency capital gains, interest, and dividends. The 0% rate is available only for applications submitted on or before December 31, 2026.</p>'
  +'<p><strong>Important:</strong> The decree guarantees the Puerto Rico tax treatment for its duration. However, the separate federal tax exclusion under IRC \u00a7933 depends on maintaining bona fide resident (BFR) status under IRC \u00a7937 and proper income sourcing. Federal tax treatment is not guaranteed by the decree and remains subject to IRS examination and potential legislative change.</p>'

  +'<h3>Grandfathering of Existing Decree Holders</h3>'
  +'<p>Existing decree holders are <strong>fully grandfathered</strong> under their current terms and retain the 0% rate for the duration of their decree, through tax year 2035. Applications filed by December 31, 2026, including those still pending, also qualify for the grandfathered 0% rate.</p>'

  +'<h3>Program Extension to 2055</h3>'
  +'<p>Act 38-2026 extends the IRI program through <strong>December 31, 2055</strong>, from the prior 2035 sunset date. The extension applies to decrees under the new 4% regime; decrees from applications filed by December 31, 2026 keep the 0% rate through tax year 2035.</p>'

  +'<h3>Federal 10-Year Lookback Rule</h3>'
  +'<p><strong>Critical federal limitation:</strong> Capital gains on investment property owned before establishing bona fide PR residency are subject to the federal 10-year lookback rule under <strong>Treas. Reg. \u00a71.937-2(f)</strong>. Under this rule, gains on pre-move assets are not treated as Puerto Rico-source income for federal tax purposes and remain subject to U.S. federal capital gains tax. Taxpayers may elect to split-source gains using the possession holding period method. See IRS AM 2024-005 (Dec. 2024); CCM 202538025.</p>'

  +'<h3>Annual Charitable Donation Requirement</h3>'
  +'<p>All decree holders must make a <strong>$10,000 annual charitable donation</strong>\u2014at least $5,000 to organizations focused on eradicating child poverty as listed by the CECFL (Comisi\u00f3n Especial Conjunta de Fondos Legislativos para Impacto Comunitario), $2,500 to other qualifying Puerto Rico nonprofits under PR IRC \u00a71101.01, and $2,500 to the Fondo Especial para la Igualdad Social (Act 32-2024; DDEC requires proof of the Fund contribution starting in 2026).</p>'
  +'<p>In addition, decree holders pay a <strong>$5,000 annual report fee</strong>, bringing the total annual obligation to $15,000.</p>'
  +'<p><strong>Important:</strong> Qualifying nonprofit organizations cannot be controlled by the decree holder or their family members. Donations must be made annually as a condition of maintaining the decree.</p>'

  +'<h3>Employment Requirement</h3>'
  +'<p>New applicants with annual revenue exceeding $3 million must create or maintain at least <strong>one full-time employee</strong> (other than the owner) in Puerto Rico within two years. Businesses below this threshold are not subject to the employee requirement. This reinforces the program\u2019s economic development purpose.</p>'

  +'<h3>Six-Year Non-Residency Requirement</h3>'
  +'<p>Under Act 38-2026, new applicants must demonstrate that they have <strong>not been bona fide residents of Puerto Rico</strong> during the six years before the date they move to Puerto Rico (applications filed on or after January 1, 2027); every applicant must also not have been a Puerto Rico resident between January 17, 2006 and January 17, 2012.</p>'

  +'<h2>What This Means for Current Decree Holders</h2>'
  +'<ul><li><strong>No change to your 0% rate</strong>\u2014existing decrees are grandfathered</li>'
  +'<li><strong>No change to your $10,000 donation obligation or $5,000 annual report fee</strong></li>'
  +'<li><strong>Program extended to 2055</strong>\u2014for decrees under the new 4% regime; your 0% decree runs through tax year 2035</li>'
  +'<li><strong>Compliance obligations unchanged</strong>\u2014continue meeting residency, reporting, and Act 52 certification requirements</li></ul>'

  +'<h2>What This Means for Prospective Applicants</h2>'
  +'<ul><li><strong>Applications filed from January 1, 2027:</strong> the 4% rate still represents a significant tax benefit compared to mainland capital gains rates of 20\u201323.8%</li>'
  +'<li><strong>Plan for the $10,000 donation, $5,000 annual report fee, and employment requirements</strong> when budgeting your relocation</li>'
  +'<li><strong>Note the donation allocation:</strong> $5,000 to CECFL-listed organizations + $2,500 to qualifying PR nonprofits (not controlled by you or your family) + $2,500 to the Fondo Especial para la Igualdad Social</li></ul>'

  +'<h2>Frequently Asked Questions</h2>'
  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What is the new tax rate under Act 38-2026?</button>'
  +'<div class="rl-faq-a"><p>Applications filed on or after January 1, 2027 will be subject to a 4% preferential tax rate on post-residency capital gains, interest, and dividends. The 0% rate is available only for applications submitted on or before December 31, 2026.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">Are existing Act 60 decree holders affected?</button>'
  +'<div class="rl-faq-a"><p>No. Existing decree holders are grandfathered under their current terms and retain the 0% rate (through tax year 2035) and the $10,000 donation requirement. Applications filed by December 31, 2026 also qualify for the grandfathered terms.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">How long is the Act 60 program extended?</button>'
  +'<div class="rl-faq-a"><p>Act 38-2026 extends the Individual Resident Investor program through December 31, 2055, from the prior 2035 sunset date. The 2055 horizon applies to decrees under the new 4% regime; decrees from applications filed by December 31, 2026 keep the 0% rate through tax year 2035.</p></div></div>'

  +'<div class="rl-faq"><button class="rl-faq-q" aria-expanded="false">What are the DDEC application and filing fees?</button>'
  +'<div class="rl-faq-a"><p>The DDEC charges: (1) a <strong>$5,005 application fee</strong> at the time of filing; (2) a <strong>$105 acceptance fee</strong> upon decree grant; and (3) an <strong>annual compliance filing fee of $5,000+</strong> thereafter. These are material costs that should be factored into your relocation budget in addition to legal and CPA fees.</p></div></div>'

  +'<h2>Related Resources</h2>'
  +'<ul><li><a href="/resources/act-60-decree-comparison">Decree Comparison Table</a> \u2014 side-by-side comparison of pre-2020, 2020\u20132025, and post-2026 decree requirements</li>'
  +'<li><a href="/resources/annual-compliance-calendar">Annual Compliance Calendar & Deadlines</a> \u2014 DDEC fees, filing deadlines, and donation requirements</li>'
  +'<li><a href="/resources/irs-enforcement-act-60">IRS Enforcement of Act 60</a> \u2014 criminal prosecutions and why attorney privilege matters</li>'
  +'<li><a href="/resources/federal-reporting-act-60">Federal Reporting: FBAR, FATCA, CFC/PFIC</a> \u2014 your federal obligations as a decree holder</li></ul>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/irs-enforcement-act-60': {
  title: 'IRS Enforcement of Act 60: Audits, Prosecutions and Recent Developments',
  subtitle: 'What decree holders must know about federal enforcement in Puerto Rico.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'

  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026. This page is for informational purposes only and does not constitute legal advice or create an attorney-client relationship. Consult qualified counsel before acting.</p>'

  +'<h2>The IRS Has Full Jurisdiction in Puerto Rico</h2>'
  +'<p>A common misconception among Act 60 decree holders is that relocating to Puerto Rico means "freedom from the IRS." This is legally wrong and dangerously misleading. The IRS has <strong>full enforcement jurisdiction</strong> in Puerto Rico. The operative federal exclusion is provided by <strong>IRC \u00a7933</strong>, which excludes Puerto Rico-source income from federal gross income for bona fide Puerto Rico residents. The BFR test under IRC \u00a7937 must be satisfied for the entire taxable year, with a limited exception under the year-of-move safe harbor (Treas. Reg. \u00a71.937-1(f)). IRC \u00a7933 does not exclude U.S.-source income, does not eliminate the federal filing requirement, and does not limit IRS authority in any way.</p>'
  +'<p>Act 60 decree holders must file <strong>Form 1040</strong> annually with the IRS, comply with <strong>FBAR</strong> (FinCEN Form 114) and <strong>FATCA</strong> (Form 8938) requirements, and accurately report worldwide income with proper sourcing.</p>'

  +'<h2>The IRS Act 22/Act 60 Campaign</h2>'
  +'<p>In 2021, the IRS Large Business & International Division launched its Puerto Rico Act 22 compliance campaign, aimed at individuals claiming Act 22 and Act 60 benefits. Its examinations focus on:</p>'
  +'<ul><li><strong>Bona fide residency compliance</strong>\u2014whether the taxpayer actually meets the IRC \u00a7937 three-part test</li>'
  +'<li><strong>Income sourcing</strong>\u2014whether income claimed as PR-source was properly allocated under IRC \u00a7\u00a7861\u2013865</li>'
  +'<li><strong>Pre-move capital gains</strong>\u2014whether appreciation accrued before establishing PR residency is properly taxed at federal rates</li>'
  +'<li><strong>Entity structuring</strong>\u2014whether export services companies meet Chapter 3 substance requirements</li></ul>'

  +'<h2>Criminal Prosecutions</h2>'
  +'<p>The IRS has moved beyond civil audits. Several Act 60 decree holders have faced <strong>criminal prosecution</strong> for:</p>'
  +'<ul><li><strong>Fraudulent residency claims</strong>\u2014claiming bona fide residency while spending most of the year on the mainland</li>'
  +'<li><strong>Income sourcing manipulation</strong>\u2014mischaracterizing mainland-source income as Puerto Rico-source to qualify for the exclusion</li>'
  +'<li><strong>Failure to report pre-move gains</strong>\u2014treating appreciation that accrued before the relocation as exempt Puerto Rico income</li></ul>'
  +'<p>Convictions have resulted in prison sentences, substantial fines, and full back-tax liability plus penalties and interest. The <strong>Gajwani prosecution (2025)</strong> is a notable recent case that underscores the IRS\u2019s willingness to pursue criminal charges against decree holders who fail to comply with residency and sourcing requirements.</p>'

  +'<h2>Scale of Enforcement</h2>'
  +'<p>Approximately <strong>1,800 decree holder audits</strong> were underway or completed in 2025. The DDEC and IRS exchange information about decree holders\u2014a DDEC compliance finding or revocation can trigger an IRS examination, and vice versa. This coordinated enforcement posture shows no sign of slowing.</p>'

  +'<h2>GAO Reports & Congressional Scrutiny</h2>'
  +'<p>The U.S. Government Accountability Office (GAO) has published multiple reports examining the Act 60 program, raising concerns about revenue loss and compliance gaps. These reports have led to increased Congressional scrutiny and calls for enhanced IRS enforcement\u2014a trend that shows no sign of slowing.</p>'

  +'<h2>Why Attorney-Client Privilege Matters</h2>'
  +'<p>If the IRS audits your Act 60 compliance, communications with your <strong>CPA are not privileged</strong>. The IRS can subpoena your accountant\u2019s workpapers, emails, and notes. In contrast, communications with your <strong>attorney are protected by attorney-client privilege</strong>\u2014they cannot be compelled in an audit or criminal investigation.</p>'
  +'<p>This distinction is critical for Act 60 decree holders making decisions about residency compliance, income sourcing, and entity structuring that carry criminal exposure.</p>'

  +'<h2>How to Protect Yourself</h2>'
  +'<ul><li><strong>Maintain meticulous records</strong> of your physical presence in Puerto Rico (travel logs, flight records, gym check-ins, medical appointments)</li>'
  +'<li><strong>Ensure proper income sourcing</strong> under IRC \u00a7\u00a7861\u2013865, especially for service income and intangible property</li>'
  +'<li><strong>Work with legal counsel</strong>\u2014not just a CPA\u2014for compliance decisions that carry criminal exposure</li>'
  +'<li><strong>Complete Act 52 biennial certification</strong> on time (see <a href="/resources/compliance-certificate-act-52">Compliance Certificates & AUP</a>)</li>'
  +'<li><strong>File all required federal returns</strong> including Forms 1040, 8898, 8938, and FinCEN 114</li></ul>'

  +'<h2>Related Resources</h2>'
  +'<ul><li><a href="/resources/federal-reporting-act-60">Federal Reporting: FBAR, FATCA, CFC/PFIC</a> \u2014 your federal filing obligations don\u2019t disappear</li>'
  +'<li><a href="/resources/ddec-revocation-procedures">DDEC Revocation Procedures</a> \u2014 how decrees get revoked and the tax reversion consequences</li>'
  +'<li><a href="/resources/compliance-certificate-act-52">Compliance Certificates & AUP</a> \u2014 biennial certification requirements</li>'
  +'<li><a href="/resources/act-60-decree-comparison">Decree Comparison Table</a> \u2014 requirements by decree era</li></ul>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/why-law-firm-act-60': {
  title: 'Why Hire a Law Firm for Act 60 Planning?',
  subtitle: 'What attorneys provide that CPAs cannot\u2014and why the distinction matters.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'

  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026. This page is for informational purposes only and does not constitute legal advice or create an attorney-client relationship. Consult qualified counsel before acting.</p>'

  +'<h2>Act 60 Planning Is Not Just Tax Preparation</h2>'
  +'<p>Many Act 60 applicants approach the process as a tax matter and hire only a CPA. While CPAs play an important role in tax compliance, Act 60 planning involves <strong>legal decisions</strong> that require attorney expertise\u2014and attorney-client privilege.</p>'

  +'<h2>Attorney-Client Privilege</h2>'
  +'<p>This is the single most important reason to involve a law firm. When the IRS audits your Act 60 compliance\u2014and <a href="/resources/irs-enforcement-act-60">the IRS campaign aimed at decree holders makes this increasingly likely</a>\u2014there is a critical difference:</p>'
  +'<ul><li><strong>CPA communications have only limited protection.</strong> The federal tax practitioner privilege (IRC \u00a77525) does not apply in criminal matters. The IRS can subpoena your accountant\u2019s workpapers, emails, notes, and internal memos.</li>'
  +'<li><strong>Attorney communications are privileged.</strong> Legal advice about residency compliance, income sourcing, and entity structuring is protected from disclosure.</li></ul>'
  +'<p>For decisions that carry potential criminal exposure\u2014like whether a particular income stream is properly sourced to Puerto Rico\u2014the privilege distinction is not academic. It is the difference between protected counsel and discoverable evidence.</p>'

  +'<h2>Entity Structuring</h2>'
  +'<p>Most Act 60 strategies require proper entity formation:</p>'
  +'<ul><li><strong>Export Services (Chapter 3) companies</strong> must meet substance requirements, have genuine PR operations, and maintain compliant intercompany agreements</li>'
  +'<li><strong>Holding companies</strong> for investment assets require careful structuring to avoid IRS recharacterization</li>'
  +'<li><strong>Trust planning</strong> under Puerto Rico\u2019s Trust Act (Ley 219-2012) involves revocable or irrevocable trust formation, trustee selection, and coordination with the Act 60 decree</li></ul>'
  +'<p>Entity formation and governance are fundamentally legal activities\u2014they require legal opinions, operating agreements, and corporate resolutions that CPAs are not licensed to prepare.</p>'

  +'<h2>Decree Application & Negotiation</h2>'
  +'<p>The Act 60 decree is a <strong>contract with the Government of Puerto Rico</strong>. Its terms can be negotiated, and the application process involves legal representations. An attorney can:</p>'
  +'<ul><li>Negotiate decree terms, including the effective date, specific carve-outs, and conditions</li>'
  +'<li>Ensure the application accurately reflects your income sources and business activities</li>'
  +'<li>Identify potential issues before DDEC (the Department of Economic Development and Commerce) reviews your file</li></ul>'

  +'<h2>Tax Court Representation</h2>'
  +'<p>If a dispute with the IRS escalates, only attorneys (and a limited number of non-attorney practitioners who pass the Tax Court exam) can represent you in <strong>U.S. Tax Court</strong>. CPAs cannot. If your Act 60 compliance is challenged, you need counsel who can both advise you and advocate for you in court.</p>'

  +'<h2>What CPAs Do Best</h2>'
  +'<p>CPAs are essential for Act 60 compliance\u2014specifically for:</p>'
  +'<ul><li>Annual tax return preparation (Federal Form 1040 and Puerto Rico Form 482)</li>'
  +'<li>Agreed-upon procedures (AUP) for <a href="/resources/compliance-certificate-act-52">Act 52 biennial certification</a></li>'
  +'<li>Bookkeeping and financial reporting for Chapter 3 export services companies</li>'
  +'<li>FBAR and FATCA compliance filings</li></ul>'
  +'<p>The ideal approach is a <strong>coordinated team</strong>: legal counsel for structuring, privilege-protected advice, and decree negotiation, plus a CPA for return preparation and financial compliance.</p>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/compliance-certificate-act-52': {
  title: 'Compliance Certificates & Agreed-Upon Procedures Under Act 52-2022',
  subtitle: 'What decree holders must know about biennial certification.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'

  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026. This page is for informational purposes only and does not constitute legal advice or create an attorney-client relationship. Consult qualified counsel before acting.</p>'

  +'<h2>What Is Act 52-2022?</h2>'
  +'<p>Act 52-2022 introduced a <strong>biennial compliance certification requirement</strong> for all Act 60 decree holders (and holders of legacy Acts 20 and 22 decrees). Every two years, decree holders must demonstrate that they are meeting the terms of their decree through a formal certification process.</p>'

  +'<h2>Who Must Comply?</h2>'
  +'<ul><li>All <strong>Individual Resident Investor (IRI)</strong> decree holders (Chapter 2/former Act 22)</li>'
  +'<li>All <strong>Export Services</strong> decree holders (Chapter 3/former Act 20)</li>'
  +'<li>Holders of other Act 60 incentive decrees, as specified by DDEC</li></ul>'
  +'<p>There are no exemptions based on decree age or grandfathering\u2014if you hold a decree, you must comply.</p>'

  +'<h2>CPA / Compliance Professional Requirement</h2>'
  +'<p>Under Act 52-2022, annual compliance reports must be certified by a qualified <strong>Compliance Professional</strong>\u2014a CPA or attorney licensed in Puerto Rico. This is a critical DDEC regulatory mechanism: decree holders cannot self-certify compliance. The DDEC\u2019s Economic Incentives Review Committee (CRIE) oversees enforcement of this requirement.</p>'
  +'<p><strong>Act 188-2024</strong> introduced an alternative AUP Report option for qualifying decree holders. Consult counsel to determine whether the standard biennial certificate or the Act 188-2024 alternative applies to your situation.</p>'

  +'<h2>What Is an Agreed-Upon Procedures (AUP) Engagement?</h2>'
  +'<p>The certification requires an <strong>agreed-upon procedures (AUP) engagement</strong> performed by a licensed CPA or qualified Compliance Professional in Puerto Rico. The professional does not issue an opinion or audit your finances\u2014instead, they perform specific procedures defined by the Department of Economic Development and Commerce (DDEC) and report the factual findings.</p>'
  +'<h3>Typical AUP procedures include verification of:</h3>'
  +'<ul><li><strong>Physical presence in Puerto Rico</strong>\u2014travel records, utility bills, lease or mortgage documents</li>'
  +'<li><strong>Tax filing compliance</strong>\u2014timely filing of Puerto Rico and federal returns</li>'
  +'<li><strong>Donation requirements</strong>\u2014proof of qualifying donations to Puerto Rico nonprofits, properly allocated between CECFL-listed organizations and other qualifying nonprofits (see <a href="/resources/annual-compliance-calendar">Annual Compliance Calendar</a> for amounts by decree era)</li>'
  +'<li><strong>Employment requirements</strong>\u2014for applicable decrees, proof of job creation or maintenance</li>'
  +'<li><strong>Annual report filing</strong>\u2014confirmation of timely annual report submission (to DDEC through tax year 2025; to Hacienda with the income tax return from tax year 2026)</li></ul>'

  +'<h2>Timeline & Deadlines</h2>'
  +'<ul><li>Compliance certificates are due <strong>every two years</strong> from the date specified in your decree or as established by DDEC</li>'
  +'<li>DDEC issues specific filing windows\u2014monitor their communications for your cohort\u2019s deadline</li>'
  +'<li>Extensions may be available but should not be relied upon\u2014late filing can trigger adverse consequences</li></ul>'

  +'<h2>What Happens If You Don\u2019t Comply?</h2>'
  +'<p>Failure to complete the biennial certification can result in:</p>'
  +'<ul><li><strong>Decree revocation</strong>\u2014DDEC may revoke your Act 60 decree, retroactively eliminating your tax benefits</li>'
  +'<li><strong>Back taxes</strong>\u2014revocation means you owe Puerto Rico taxes at standard rates for the entire period</li>'
  +'<li><strong>Federal implications</strong>\u2014if your decree is revoked, the IRS may also reassess your federal returns for those years</li>'
  +'<li><strong>Inability to renew</strong>\u2014non-compliance blocks future decree renewals or modifications</li></ul>'

  +'<h2>How to Prepare</h2>'
  +'<ul><li><strong>Maintain organized records year-round</strong>\u2014don\u2019t wait until the certification is due to gather documentation</li>'
  +'<li><strong>Track your physical presence</strong> with a contemporaneous log (travel records, flight itineraries, credit card statements showing PR purchases)</li>'
  +'<li><strong>Keep donation receipts</strong> from qualifying Puerto Rico nonprofits</li>'
  +'<li><strong>File all tax returns on time</strong>\u2014both Puerto Rico and federal</li>'
  +'<li><strong>Engage a Puerto Rico CPA early</strong> to perform the AUP engagement before the deadline</li>'
  +'<li><strong>Consult legal counsel</strong> if you have any gaps in compliance\u2014it is better to address issues proactively than to have them surface in the certification</li></ul>'

  +'<h2>DDEC Circular Letters</h2>'
  +'<p>The granular implementation of Act 60 compliance requirements\u2014including eligible activity definitions, rate applications, and administrative procedures\u2014is governed by <strong>DDEC Circular Letters</strong>, not the broad statutory text alone. Decree holders and their advisors should review the applicable Circular Letters for their specific decree type and era. These Circular Letters are the authoritative source for how DDEC interprets and enforces the statute.</p>'

  +'<h2>Related Resources</h2>'
  +'<ul><li><a href="/resources/act-60-decree-comparison">Decree Comparison: Pre-2020 vs. 2020\u20132025 vs. Post-2026</a> \u2014 requirements differ by decree era</li>'
  +'<li><a href="/resources/annual-compliance-calendar">Annual Compliance Calendar & Deadlines</a> \u2014 every fee, filing, and deadline</li>'
  +'<li><a href="/resources/federal-reporting-act-60">Federal Reporting: FBAR, FATCA, CFC/PFIC</a> \u2014 your federal obligations don\u2019t disappear</li>'
  +'<li><a href="/resources/ddec-revocation-procedures">DDEC Revocation Procedures</a> \u2014 what happens if you don\u2019t comply</li></ul>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/act-60-decree-comparison': {
  title: 'Act 60 Decree Comparison: Pre-2020 vs. 2020\u20132025 vs. Post-2026',
  subtitle: 'Requirements differ by when your decree was granted. Know which rules apply to you.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026.</p>'

  +'<h2>Why Decree Grant Date Matters</h2>'
  +'<p>Act 60 is not a monolithic framework. The requirements, tax rates, charitable obligations, and compliance mechanisms differ significantly depending on when your decree was granted. The firm identifies three distinct eras:</p>'

  +'<h2>Comparison Table</h2>'
  +'<div style="overflow-x:auto;">'
  +'<table class="rl-comparison-table" style="width:100%;border-collapse:collapse;font-size:.88rem;margin:20px 0;">'
  +'<thead><tr style="background:#1a2033;color:#fff;">'
  +'<th style="padding:12px 16px;text-align:left;border:1px solid #2a3043;">Requirement</th>'
  +'<th style="padding:12px 16px;text-align:left;border:1px solid #2a3043;">Pre-2020 (Act 22 Legacy)</th>'
  +'<th style="padding:12px 16px;text-align:left;border:1px solid #2a3043;">2020\u20132025 (Act 60 + Act 52-2022)</th>'
  +'<th style="padding:12px 16px;text-align:left;border:1px solid #2a3043;">Post-Dec 31, 2026 (Act 38-2026)</th>'
  +'</tr></thead>'
  +'<tbody>'
  +'<tr><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Capital Gains Rate</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">0%</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">0%</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">4%</td></tr>'
  +'<tr style="background:#f8f6f0;"><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Annual Charitable Donation</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">$10,000</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">$10,000 ($5K CECFL + $5K qualifying nonprofits through 2025; from 2026, $5K CECFL + $2.5K qualifying nonprofit + $2.5K Fondo Especial para la Igualdad Social)</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">$10,000 ($5K CECFL + $2.5K qualifying nonprofit + $2.5K Fondo Especial para la Igualdad Social)</td></tr>'
  +'<tr><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Property Purchase</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Within 2 years of decree</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Within 2 years of decree</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Within 2 years; must register in PR Property Registry</td></tr>'
  +'<tr style="background:#f8f6f0;"><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Employment Requirement</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">None</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">None</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">None (Act 60 §1030.01(b)(3))</td></tr>'
  +'<tr><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Biennial Compliance Certificate</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Required (Act 52-2022 applies retroactively)</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Required under Act 52-2022</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Required under Act 52-2022</td></tr>'
  +'<tr style="background:#f8f6f0;"><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">CPA/Compliance Professional</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Required for AUP certification</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Required for AUP certification</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Required for AUP certification</td></tr>'
  +'<tr><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Prior Non-Residency</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Not required</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Not required</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">6 years of non-PR residency required</td></tr>'
  +'<tr style="background:#f8f6f0;"><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">Decree Duration</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Through Dec. 31, 2035 (election to extend to 2055 at 4%)</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Through Dec. 31, 2035 (election to extend to 2055 at 4%)</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Through Dec. 31, 2055</td></tr>'
  +'<tr><td style="padding:10px 16px;border:1px solid #e8e9ee;font-weight:600;">DDEC Circular Letters</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Applicable for eligible activities and rate definitions</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Applicable; governs granular implementation</td><td style="padding:10px 16px;border:1px solid #e8e9ee;">Applicable; new Circular Letters expected</td></tr>'
  +'</tbody></table></div>'

  +'<h2>Key Takeaways</h2>'
  +'<ul><li><strong>Existing decree holders are grandfathered</strong> under their original terms\u2014your rate and donation obligations do not change under Act 38-2026</li>'
  +'<li><strong>Act 52-2022 compliance applies to all decree holders</strong> regardless of when the decree was granted\u2014biennial certification is mandatory</li>'
  +'<li><strong>The federal 10-year lookback rule applies to all decree holders</strong>\u2014pre-move capital gains are federally taxable regardless of your decree era</li>'
  +'<li><strong>DDEC Circular Letters</strong>\u2014not the broad statutory text alone\u2014govern the practical application of Act 60 benefits, including eligible activity definitions and administrative procedures</li></ul>'

  +'<p><strong>Note:</strong> This table reflects general requirements. Individual decree terms may vary. Consult qualified Puerto Rico tax counsel to confirm the specific terms applicable to your decree.</p>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/annual-compliance-calendar': {
  title: 'Act 60 Annual Compliance Calendar & Filing Deadlines',
  subtitle: 'Every fee, filing, and deadline decree holders must track.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026. Verify deadlines against the most current DDEC publications. Reflects Act 65-2025 streamlined filing deadlines where applicable.</p>'

  +'<h2>DDEC Fees & Costs</h2>'
  +'<ul><li><strong>Application fee:</strong> $5,005 (paid at time of filing)</li>'
  +'<li><strong>Acceptance fee:</strong> $105 (paid upon decree grant)</li>'
  +'<li><strong>Annual compliance filing fee:</strong> $5,000+ (paid with annual report)</li></ul>'

  +'<h2>Annual Filing Obligations</h2>'
  +'<ul><li><strong>DDEC Annual Report</strong>\u2014due annually as specified by your decree or DDEC directive. Includes compliance attestation and payment of the annual filing fee. Act 65-2025 introduced streamlined filing deadlines; verify your cohort\u2019s specific date with DDEC.</li>'
  +'<li><strong>Puerto Rico Tax Return (Form 482)</strong>\u2014due April 15 (extensions available). Must report all PR-source income.</li>'
  +'<li><strong>Federal Tax Return (Form 1040)</strong>\u2014due April 15 (extensions available). BFRs must file and report worldwide income with proper sourcing.</li>'
  +'<li><strong>Form 8898 (Statement for Individuals Who Begin or End Bona Fide Residence in a U.S. Possession)</strong>\u2014due with your federal return for the year you establish or terminate PR residency, if your worldwide gross income that year is more than $75,000. <strong>Penalty: $1,000 for failure to file.</strong></li>'
  +'<li><strong>FBAR (FinCEN Form 114)</strong>\u2014due April 15 (auto-extension to October 15) if aggregate foreign financial accounts exceed $10,000 at any point during the year. PR BFRs remain U.S. persons for reporting purposes.</li>'
  +'<li><strong>FATCA (Form 8938)</strong>\u2014due with your federal return if specified foreign financial asset thresholds are met.</li></ul>'

  +'<h2>Biennial Obligations</h2>'
  +'<ul><li><strong>Act 52-2022 Compliance Certificate</strong>\u2014due every two years. Requires an agreed-upon procedures (AUP) engagement performed by a licensed Puerto Rico CPA or qualified Compliance Professional. See <a href="/resources/compliance-certificate-act-52">Compliance Certificates & AUP</a> for details.</li>'
  +'<li><strong>Act 188-2024 AUP Report</strong>\u2014an alternative to the standard biennial compliance certificate for qualifying decree holders. Consult counsel to determine eligibility.</li></ul>'

  +'<h2>Annual Charitable Donation</h2>'
  +'<ul><li><strong>All decree holders:</strong> $10,000/year ($5K CECFL + $2.5K qualifying nonprofit + $2.5K Fondo Especial para la Igualdad Social, under Act 32-2024; DDEC requires proof of the Fund contribution starting in 2026). The donation requirement is unchanged by Act 38-2026; it is separate from the $5,000 annual report fee.</li>'
  +'<li>Organizations cannot be controlled by the decree holder or family members</li>'
  +'<li>Retain all donation receipts for AUP verification</li></ul>'

  +'<h2>Late Filing Consequences</h2>'
  +'<ul><li><strong>DDEC deficiency notices</strong> with fines up to $10,000 per violation</li>'
  +'<li><strong>Automatic fines</strong> starting at $1,000 for failure to file annual reports (effective January 15, 2026)</li>'
  +'<li><strong>Decree revocation</strong>\u2014persistent non-compliance can result in DDEC revoking your decree, with retroactive tax liability at standard PR rates</li>'
  +'<li><strong>Form 8898 penalty:</strong> $1,000 for failure to file</li></ul>'

  +'<h2>Self-Employment Tax</h2>'
  +'<p>Self-employment tax obligations (Social Security and Medicare) apply to Act 60 decree holders who are self-employed or operate as sole proprietors, regardless of decree status. This is a federal obligation that the Act 60 decree does not affect.</p>'

  +'<div class="rl-sub-cta"><p><strong>Need help staying on top of your compliance obligations?</strong></p><p>We provide annual compliance reviews and coordinate with your CPA to ensure all deadlines are met.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/federal-reporting-act-60': {
  title: 'Federal Reporting Obligations for Act 60 Decree Holders',
  subtitle: 'FBAR, FATCA, CFC/PFIC, and why your federal filing obligations don\u2019t disappear.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026.</p>'

  +'<h2>You Are Still a U.S. Person</h2>'
  +'<p>Puerto Rico bona fide residents remain <strong>U.S. persons</strong> for virtually all federal reporting purposes. Your Act 60 decree provides Puerto Rico tax benefits\u2014it does not exempt you from federal information reporting, anti-deferral regimes, or financial account disclosure requirements.</p>'

  +'<h2>FBAR (FinCEN Form 114)</h2>'
  +'<p>If you have a financial interest in, or signature authority over, foreign financial accounts with an aggregate value exceeding $10,000 at any time during the calendar year, you must file an FBAR. This applies regardless of your Act 60 status. Filing is due April 15 with an automatic extension to October 15. Willful violations carry penalties up to the greater of $100,000 or 50% of the account balance per violation.</p>'

  +'<h2>FATCA (Form 8938)</h2>'
  +'<p>If your specified foreign financial assets exceed the applicable reporting threshold, you must file Form 8938 with your federal return. The thresholds vary based on filing status and whether you reside in the U.S. or abroad. Puerto Rico BFRs use the domestic thresholds.</p>'

  +'<h2>CFC & Subpart F Income (IRC \u00a7\u00a7951\u2013965)</h2>'
  +'<p>If you are a U.S. shareholder of a controlled foreign corporation (CFC), Subpart F income is taxable to you currently regardless of whether it is distributed. <strong>Act 60 decree benefits do not override federal anti-deferral regimes.</strong> Business owners with foreign entities must carefully analyze whether their structures create CFC exposure.</p>'

  +'<h2>PFIC Rules (IRC \u00a71297)</h2>'
  +'<p>Investments in passive foreign investment companies (PFICs) are subject to punitive federal tax treatment unless a qualifying fund election (QEF) or mark-to-market election is made. Act 60 decree holders with foreign mutual funds, hedge funds, or investment entities must evaluate PFIC classification carefully.</p>'

  +'<h2>Form 8898</h2>'
  +'<p>Individuals who begin or end bona fide residence in Puerto Rico must file Form 8898 with their federal return for the year of the change if their worldwide gross income for that year is more than $75,000. <strong>Failure to file carries a $1,000 penalty.</strong></p>'

  +'<h2>Key Takeaway</h2>'
  +'<p>Act 60 reduces your Puerto Rico tax burden on qualifying income. It does not reduce your federal reporting obligations. Failure to comply with FBAR, FATCA, CFC/PFIC, or Form 8898 requirements can result in severe penalties\u2014even criminal prosecution\u2014independent of your decree status.</p>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
},

'/resources/ddec-revocation-procedures': {
  title: 'DDEC Decree Revocation: Procedures, Consequences & Tax Reversion',
  subtitle: 'What happens when a decree is revoked\u2014and how to prevent it.',
  content: function(){return ''
  +'<a href="/resources" class="rl-back">&larr; Back to Resources</a>'
  +'<p style="font-size:.85rem;color:#706b62;">Content current as of April 2026.</p>'

  +'<h2>DDEC Administrative Revocation</h2>'
  +'<p>The Department of Economic Development and Commerce (DDEC) has the authority to revoke Act 60 decrees through an administrative process. Under Act 52-2022, the <strong>Economic Incentives Review Committee (CRIE)</strong> oversees enforcement and can initiate revocation proceedings for decree holders who fail to comply with their obligations.</p>'

  +'<h2>Grounds for Revocation</h2>'
  +'<ul><li><strong>Failure to file annual reports</strong> or pay the annual compliance fee</li>'
  +'<li><strong>Failure to complete biennial compliance certification</strong> (Act 52-2022 AUP)</li>'
  +'<li><strong>Non-compliance with decree terms</strong>\u2014including residency, donation, employment, or property requirements</li>'
  +'<li><strong>Material misrepresentation</strong> in the application or annual filings</li>'
  +'<li><strong>Fines exceeding $10,000</strong> per violation for specific deficiencies</li>'
  +'<li><strong>Automatic fines</strong> starting at $1,000 for failure to file (effective January 15, 2026)</li></ul>'

  +'<h2>Revocation Procedure</h2>'
  +'<ul><li>DDEC issues a <strong>deficiency notice</strong> identifying the compliance failure</li>'
  +'<li>The decree holder is given an opportunity to <strong>cure the deficiency</strong> within a specified period</li>'
  +'<li>If the deficiency is not cured, DDEC may issue a <strong>formal revocation order</strong></li>'
  +'<li>The decree holder may <strong>appeal</strong> the revocation through administrative channels</li></ul>'

  +'<h2>Tax Reversion After Revocation</h2>'
  +'<p>When a decree is revoked, the tax benefits are <strong>retroactively eliminated</strong>. This means:</p>'
  +'<ul><li><strong>Puerto Rico taxes at standard rates</strong> apply for the entire period the decree was in effect\u2014including the standard corporate tax structure (18.5% normal tax plus graduated surtax, combined maximum 37.5%) for Chapter 3 holders</li>'
  +'<li><strong>Interest and penalties</strong> accrue on the unpaid tax differential</li>'
  +'<li><strong>Federal reassessment</strong>\u2014the IRS may also reexamine your federal returns if your decree status changes</li></ul>'

  +'<h2>Tax Reversion After Decree Expiration</h2>'
  +'<p>When a decree expires (and is not renewed), income earned after expiration reverts to standard Puerto Rico tax rates. The local tax rates that apply after expiration depend on the type of income and the current Puerto Rico tax code. Decree holders should plan for this transition well in advance of expiration.</p>'

  +'<h2>DDEC-IRS Information Exchange</h2>'
  +'<p>DDEC and the IRS exchange information about decree holders. A DDEC revocation or compliance finding can trigger an IRS examination. Approximately <strong>1,800 decree holder audits</strong> were underway or completed in 2025, reflecting the coordinated enforcement posture between the agencies.</p>'

  +'<h2>How to Prevent Revocation</h2>'
  +'<ul><li><strong>Maintain compliance year-round</strong>\u2014don\u2019t wait for a deficiency notice</li>'
  +'<li><strong>Engage a CPA and attorney</strong> to ensure all filings, certifications, and donations are timely</li>'
  +'<li><strong>Respond immediately</strong> to any DDEC communication or deficiency notice</li>'
  +'<li><strong>Document everything</strong>\u2014residency records, donation receipts, employment records, and annual report submissions</li></ul>'

  +'<div class="rl-sub-cta"><p><strong>Have questions about your situation?</strong></p><p>Start with a free 30-minute initial consultation. We will listen, answer your questions, and explain your options.</p><a href="/calendly">Book a Free Initial Consultation</a></div>'
  }
}

}; /* end PAGES */

/* ============================================
   RESOURCE CARDS INJECTION FOR MAIN /resources PAGE
   Adds card sections for migrated blog content
   ============================================ */
function injectResourceCards() {
  if (path !== '/resources') return;

  /* Find the rl-rc container (the main resources wrapper) */
  var rc = document.querySelector('.rl-rc');
  if (!rc) return;

  /* Don't double-inject */
  if (document.querySelector('.rl-extra-cards')) return;

  /* Find the CTA section at the bottom to insert before it */
  var cta = rc.querySelector('.rl-cta');

  var sections = [
    {
      heading: 'Trusts & Asset Protection',
      icon: '\uD83D\uDEE1\uFE0F',
      cards: [
        /* Act 153-2026 cornerstone. Gated on ACT153_PAGES_LIVE (top of file) so the
           hub never links at a 404 before the Squarespace page exists. */
        { title: 'Complete Guide to Puerto Rico Trusts', desc: 'Everything you need to know about trusts under the Puerto Rico Trust Act (Ley 219-2012) \u2014 types, benefits, and how they work within the civil law system.', url: '/resources/complete-guide-puerto-rico-trusts' },
        { title: 'Trust vs. Will in Puerto Rico', desc: 'A side-by-side comparison of wills and trusts under Puerto Rico law, including costs, probate, privacy, and which is right for your situation.', url: '/resources/trust-vs-will-puerto-rico' },
        { title: 'Asset Protection Trusts', desc: 'How Puerto Rico’s autonomous-estate doctrine shields assets from creditors, lawsuits, and judgments under the PR Trust Act (Ley 219-2012) — the protective structure, its limits, and the case law.', url: '/resources/asset-protection-trusts-pr' }
      ]
    },
    {
      heading: 'Estate Planning',
      icon: '\uD83D\uDCCB',
      cards: [
        { title: 'Forced Heirship & Your Estate Plan', desc: 'How Puerto Rico\u2019s forced heirship rules (leg\u00EDtima) affect your estate plan and strategies to work within the system.', url: '/resources/forced-heirship-estate-plan' },
        { title: 'Act 60 & Estate Planning Mistakes', desc: 'Five critical mistakes Act 60 decree holders make with estate planning \u2014 and how to avoid them.', url: '/resources/act-60-estate-planning-mistakes' }
      ]
    },
    {
      heading: 'Act 60 Tax Incentives',
      icon: '\u2600\uFE0F',
      cards: [
        { title: 'Bona Fide Residency & Source-of-Income Rules', desc: 'The foundation of every Act 60 plan: the three residency tests under IRC \xa7937 (presence, tax home, closer connection) and how income sourcing decides what the exclusion actually saves you.', url: '/resources/bona-fide-residency-puerto-rico', featured: true },
        { title: 'Act 38-2026 (HB 505): What Changed', desc: 'The most significant changes to Act 60 since the program\u2019s creation \u2014 new 4% rate, grandfathering, $5K annual report fee, 2055 extension.', url: '/resources/act-38-2026-hb-505', featured: true },
        { title: 'Does Act 60 Eliminate GILTI & Subpart F?', desc: 'No \u2014 a bona fide PR resident is still a U.S. shareholder. Why \xa7933 doesn\u2019t shelter CFC inclusions, and what business owners must plan for.', url: '/resources/act-60-gilti-subpart-f-cfc-business-owners' },
        { title: 'Leaving California for Puerto Rico', desc: 'Surviving an FTB residency audit: trailing RSU/option income, the 546-day safe-harbor limits, and what to raise with your California tax advisor.', url: '/resources/leaving-california-for-puerto-rico' },
        { title: 'Leaving New York for Puerto Rico', desc: 'The 183-day statutory-residency trap, the permanent-place-of-abode rule, and why the 548-day safe harbor likely will not rescue a PR move.', url: '/resources/leaving-new-york-for-puerto-rico' },
        { title: 'Act 60 Eligibility Quiz', desc: 'A 2-minute self-check on whether Puerto Rico’s tax decree fits your move and income. Educational only — not an eligibility determination.', url: '/resources/act-60-eligibility-quiz', featured: true },
        { title: 'Who Should NOT Move to PR for Act 60', desc: 'Seven red flags that mean Act 60 may be expensive, audit-prone, and disappointing — and how to tell before you relocate.', url: '/resources/act-60-who-should-not-apply' },
        { title: 'What Act 60 Really Costs — Is It Worth It?', desc: 'The all-in budget (roughly a $15K/year floor) and the break-even math: how much you need to make for the decree to pay off.', url: '/resources/act-60-true-cost-is-it-worth-it' },
        { title: 'IRS Enforcement of Act 60', desc: 'Criminal prosecutions, GAO reports, and why "Freedom from the IRS" is legally wrong. What decree holders must know.', url: '/resources/irs-enforcement-act-60' },
        { title: 'Why Hire a Law Firm for Act 60', desc: 'Attorney-client privilege, entity structuring, decree negotiation, and Tax Court representation \u2014 what CPAs cannot provide.', url: '/resources/why-law-firm-act-60' },
        { title: 'Compliance Certificates & AUP', desc: 'Act 52-2022 biennial compliance certification, agreed-upon procedures, and what happens if you don\u2019t renew.', url: '/resources/compliance-certificate-act-52' },
        { title: 'Decree Comparison: Pre-2020 vs. 2020\u20132025 vs. Post-2026', desc: 'Rates, donations, employment, and compliance differ by decree era. Side-by-side comparison table.', url: '/resources/act-60-decree-comparison', featured: true },
        { title: 'Annual Compliance Calendar & Deadlines', desc: 'Every fee, filing, and deadline Act 60 decree holders must track\u2014DDEC, IRS, FBAR, FATCA, and more.', url: '/resources/annual-compliance-calendar' },
        { title: 'Federal Reporting: FBAR, FATCA, CFC/PFIC', desc: 'Your federal reporting obligations don\u2019t disappear with an Act 60 decree. FBAR, FATCA, Subpart F, and Form 8898.', url: '/resources/federal-reporting-act-60' },
        { title: 'DDEC Revocation Procedures', desc: 'How decrees get revoked, the administrative process, tax reversion consequences, and how to prevent it.', url: '/resources/ddec-revocation-procedures' },
        { title: 'Act 60 Requirements 2026: Complete Checklist', desc: 'Every requirement to qualify for and keep an Act 60 decree in 2026 \u2014 bona fide residency, the home purchase, the $10K donation, and annual reporting \u2014 in one place, with links to every detail.', url: '/resources/act-60-requirements', featured: true },
        { title: 'Do You Still Owe U.S. Taxes in Puerto Rico?', desc: 'Moving to Puerto Rico changes your federal taxes \u2014 it doesn\u2019t end them. What IRC \xa7933 excludes, what you still owe, and why you keep filing with the IRS.', url: '/resources/do-you-still-owe-us-taxes-in-puerto-rico' },
        { title: 'Estate Planning for Act 60 Relocatees', desc: 'Your mainland estate plan doesn\u2019t work in Puerto Rico. Forced heirship, unrecognized trusts, and no decree succession \u2014 the five risks Act 60 relocatees face and how to fix them.', url: '/resources/estate-planning-act-60-relocatees' },
        { title: 'Ley 60: Gu\u00EDa para Inversionistas', desc: 'Gu\u00EDa completa de Ley 60 para inversionistas individuales. Requisitos de residencia, beneficios contributivos y errores comunes.', url: '/blog/ley-60-guia-inversionistas-puerto-rico', lang: 'es' }
      ]
    },
    {
      heading: 'Recursos en Espa\u00F1ol',
      icon: '\uD83C\uDDFA\uD83C\uDDF8',
      cards: [
        { title: 'Fideicomiso Irrevocable en Puerto Rico', desc: 'Gu\u00EDa completa sobre fideicomisos irrevocables bajo la Ley 219-2012. Protecci\u00F3n de activos, beneficios contributivos y planificaci\u00F3n sucesoral.', url: '/resources/fideicomiso-irrevocable-puerto-rico', lang: 'es' },
        { title: 'Requisitos de la Ley 60 en 2026', desc: 'Todos los requisitos para cualificar y conservar un decreto de Ley 60 \u2014 residencia bona fide, compra de vivienda, donaci\u00F3n e informes anuales.', url: '/resources/requisitos-ley-60', lang: 'es' },
        { title: '\u00BFTodav\u00EDa Paga Impuestos Federales en PR?', desc: 'Mudarse a Puerto Rico cambia sus impuestos federales \u2014 no los elimina. Qu\u00E9 excluye el IRC \u00A7933 y qu\u00E9 sigue debiendo ante el IRS.', url: '/resources/pagas-impuestos-federales-en-puerto-rico', lang: 'es' },
        { title: 'Planificaci\u00F3n Sucesoral en Puerto Rico', desc: 'Todo lo que necesita saber sobre planificaci\u00F3n sucesoral en Puerto Rico. Leg\u00EDtima, testamentos, fideicomisos, poderes y directivas de salud.', url: '/resources/planificacion-sucesoral-puerto-rico', lang: 'es' },
        { title: 'Declaratoria de Herederos', desc: 'El proceso de declaratoria de herederos en Puerto Rico paso a paso. Requisitos, plazos, costos y c\u00F3mo evitarlo.', url: '/resources/declaratoria-de-herederos-puerto-rico', lang: 'es' },
      ]
    }
  ];

  /* Lead the trusts group with the Act 153-2026 cornerstone once it is published. */
  if (ACT153_PAGES_LIVE) {
    sections[0].cards.unshift({
      title: 'Revocable Trusts: What Act 153-2026 Changes',
      desc: 'Act 153-2026 legalizes the revocable trust in Puerto Rico effective January 30, 2027 and reverses the irrevocability presumption — what changes, who it affects, and what to review before it takes effect.',
      url: '/resources/revocable-trusts-puerto-rico'
    });
  }

  var html = '<div class="rl-extra-cards">';

  sections.forEach(function(sec) {
    html += '<div style="max-width:1140px;margin:0 auto 12px;padding:0 28px;">'
      + '<h2 style="font-family:var(--heading-font-font-family,Georgia,serif);font-size:1.25rem;font-weight:700;color:#1a2033;margin:36px 0 6px;padding-bottom:6px;border-bottom:2px solid rgba(191,163,93,.2);">'
      + sec.icon + ' ' + sec.heading + '</h2></div>'
      + '<div class="rl-grid">';

    sec.cards.forEach(function(card) {
      var langAttr = card.lang ? ' lang="' + card.lang + '"' : '';
      html += '<div class="rl-card"' + langAttr + '>'
        + '<h3>' + card.title + '</h3>'
        + '<p>' + card.desc + '</p>'
        + '<a href="' + card.url + '">' + (card.lang === 'es' ? 'Leer m\u00E1s \u2192' : 'Read more \u2192') + '</a>'
        + '</div>';
    });

    html += '</div>';
  });

  html += '</div>';

  /* Add booking CTA to Resources hub */
  html += '<div style="max-width:680px;margin:48px auto;padding:40px 36px;background:linear-gradient(160deg,#1a2033 0%,#243047 100%);border-radius:10px;text-align:center;box-sizing:border-box;">'
    + '<h2 style="font-family:var(--heading-font-font-family,Georgia,serif);font-size:1.35rem;font-weight:700;color:#fff;margin:0 0 12px;letter-spacing:-.02em;">Have Questions About What You\u2019re Reading?</h2>'
    + '<p style="color:rgba(255,255,255,.6);font-size:.9rem;line-height:1.6;margin:0 0 24px;max-width:500px;margin-left:auto;margin-right:auto;">Our articles provide general guidance, but every situation is different. Schedule a free 30-minute initial consultation for personalized advice.</p>'
    + '<a href="/calendly" style="display:inline-block;padding:14px 28px;background:#bfa35d;color:#1a2033;font-size:.85rem;font-weight:700;text-decoration:none;border-radius:6px;transition:background .25s;">Book a Free Initial Consultation</a>'
    + '<p style="color:rgba(255,255,255,.4);font-size:.8rem;margin-top:14px;">Or call <a href="tel:+17872361657" style="color:#bfa35d;text-decoration:none;">(787) 236-1657</a></p>'
    + '</div>';

  var container = document.createElement('div');
  container.innerHTML = html;

  /* Insert before CTA if found, otherwise append at end */
  if (cta) {
    while (container.firstChild) {
      cta.parentNode.insertBefore(container.firstChild, cta);
    }
  } else {
    while (container.firstChild) {
      rc.appendChild(container.firstChild);
    }
  }
}

/* Inject content into subpages, replacing blog dashboard if present */
function injectSubpage() {
  var page = PAGES[path];
  if (!page) return;

  /* Find the target container - try multiple selectors */
  var target = document.getElementById('sections');

  /* If #sections not found, look for blog dashboard and use its parent */
  if (!target) {
    var blogDash = document.getElementById('rl-blog-dashboard');
    if (blogDash) {
      target = blogDash.parentElement;
    }
  }

  /* Fallback to common Squarespace content wrappers — inside <main> only.
     Squarespace renamed #sections to article#page-regions, so the first
     lookup above now misses; and the older /resources-* pages are blank
     Squarespace pages with no section of their own. The un-scoped
     '.page-section .content-wrapper' therefore matched the FOOTER's section:
     the article replaced the footer's contact details and disclaimers and
     rendered dark-on-navy underneath the footer offer bar, with an empty
     band where the page body should be. Never inject outside <main>.
     (Dec 25 2026) */
  if (!target) {
    var mainEl = document.querySelector('main#page') || document.querySelector('main');
    if (mainEl) {
      target = mainEl.querySelector('.page-section .content-wrapper')
            || mainEl.querySelector('.content-wrapper')
            || mainEl.querySelector('article')
            || mainEl;
    }
  }

  if (!target) return;

  /* Check if our content already exists (don't double-inject) */
  if (document.querySelector('.rl-sub')) return;

  /* Build the subpage */
  var wrapper = document.createElement('div');
  wrapper.className = 'rl-sub';
  wrapper.innerHTML = ''
    + '<div class="rl-sub-hero"><h1>' + page.title + '</h1><p>' + page.subtitle + '</p></div>'
    + page.content()
    + '<div class="rl-sub-disclaimer" style="margin-top:32px;padding-top:20px;border-top:1px solid #e8e9ee;font-size:.78rem;color:#706b62;line-height:1.5;text-align:center;">'
    + '<p>The information on this page is for general educational purposes only and does not constitute legal or tax advice. Tax outcomes depend on individual circumstances including residency, income sourcing, decree terms, and applicable law. No attorney-client relationship is formed by viewing this content. For advice specific to your situation, <a href="/calendly" style="color:#a68c42;">schedule a consultation</a>.</p>'
    + '</div>';

  /* Insert into page, replacing existing content */
  target.innerHTML = '';
  target.appendChild(wrapper);

  /* Ensure all ancestor containers are full-width so centering works */
  var el = target;
  while (el && el !== document.body) {
    el.style.maxWidth = '100%';
    el.style.width = '100%';
    el.style.paddingLeft = '0';
    el.style.paddingRight = '0';
    el.style.marginLeft = '0';
    el.style.marginRight = '0';
    el = el.parentElement;
    /* Stop at main page section level */
    if (el && (el.id === 'sections' || el.id === 'page' || el.tagName === 'MAIN')) break;
  }

  /* Also hide the blog dashboard if it exists elsewhere on the page */
  document.querySelectorAll('#rl-blog-dashboard').forEach(function(el) {
    el.style.display = 'none';
  });

  /* FAQ accordions: handled by the delegated listener below (bindFaqAccordions),
     which covers both injected content and native code-block pages. */
}

/* FAQ accordions (.rl-faq-q buttons) on any page: injected subpages and pages
   migrated to native Squarespace code blocks. One delegated listener, so
   buttons added later are covered and no button is bound twice. */
function bindFaqAccordions() {
  if (window.__rlFaqBound) return;
  window.__rlFaqBound = true;
  document.addEventListener('click', function(e) {
    var btn = e.target && e.target.closest ? e.target.closest('.rl-faq-q') : null;
    if (!btn) return;
    var expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
    var answer = btn.nextElementSibling;
    if (answer && answer.classList.contains('rl-faq-a')) {
      answer.setAttribute('data-open', expanded ? 'false' : 'true');
    }
  });
}
bindFaqAccordions();

/* Run with delay to ensure Squarespace has finished rendering sections */
/* Clear header overlap: Squarespace header is position:absolute, so injected
   content needs padding-top to avoid sitting behind it */
function fixHeaderOverlap() {
  var content = document.querySelector('.rl-rc') || document.querySelector('.rl-sub');
  if (!content) return;
  var header = document.querySelector('header');
  if (!header) return;
  var headerH = header.getBoundingClientRect().height;
  if (headerH > 50) {
    var target = content.closest('#sections') || content.parentElement;
    if (target && !target.dataset.rlPadded) {
      target.style.paddingTop = (headerH + 20) + 'px';
      target.dataset.rlPadded = '1';
    }
  }
}

/* The native /resources hub (a Squarespace Code block) still titles its Act 60
   group "Act 60 Decree Toolkit — File Before Dec 31, 2026" and opens it with
   cards for the three deadline pages Hans retired on Dec 21, 2026. Until that
   Code block is edited in Squarespace: drop the deadline from the heading and
   intro, and remove the cards for the retired pages. No-op once the native
   block is updated — delete it then. (Dec 25 2026) */
function retireDeadlineToolkit() {
  if (path !== '/resources') return;
  var hub = document.querySelector('.rl-article-hub');
  if (!hub || hub.dataset.rlToolkitRetired) return;

  var retired = [
    '/resources/act-60-filing-date-vs-move-date-deadline',
    '/resources/act-60-savings-calculator',
    '/resources/ley-60-fecha-limite-2026'
  ];
  var cards = hub.querySelectorAll('.rl-card');
  for (var i = 0; i < cards.length; i++) {
    var links = cards[i].querySelectorAll('a[href]');
    for (var j = 0; j < links.length; j++) {
      var href = (links[j].getAttribute('href') || '').replace(/^https?:\/\/(www\.)?riefkohllaw\.com/, '').replace(/[?#].*$/, '').replace(/\/+$/, '');
      if (retired.indexOf(href) > -1) {
        if (cards[i].parentNode) cards[i].parentNode.removeChild(cards[i]);
        break;
      }
    }
  }

  var heads = hub.querySelectorAll('h3');
  for (var k = 0; k < heads.length; k++) {
    var t = heads[k].textContent || '';
    if (t.indexOf('Act 60 Decree Toolkit') > -1 && /Dec(ember)?\.? 31|File Before/i.test(t)) {
      heads[k].textContent = 'Act 60 Decree Toolkit';
      var intro = heads[k].nextElementSibling;
      if (intro && intro.tagName === 'P' && /Deadline mechanics/i.test(intro.textContent || '')) {
        intro.textContent = 'Eligibility, requirements, costs, and state-departure planning for prospective decree holders.';
      }
    }
  }
  hub.dataset.rlToolkitRetired = '1';
}

function run() {
  injectSubpage();
  injectResourceCards();
  fixHeaderOverlap();
  retireDeadlineToolkit();
}

/* Use MutationObserver to detect when Squarespace renders page content */
var injected = false;
var observer;
function tryRun() {
  if (injected) return;
  run();
  if (document.querySelector('.rl-sub') || document.querySelector('.rl-rc')) {
    injected = true;
    if (observer) observer.disconnect();
  }
}

function boot() {
  tryRun();
  if (!injected && typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(function() { tryRun(); });
    observer.observe(document.body || document.documentElement, { childList: true, subtree: true });
    setTimeout(function() { if (observer) observer.disconnect(); }, 8000);
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot);
} else {
  boot();
}
window.addEventListener('load', tryRun);

/* Fix any legacy /book-an-appointment links site-wide */
function fixBookingLinks() {
  document.querySelectorAll('a[href*="/book-an-appointment"]').forEach(function(a) {
    a.href = a.href.replace('/book-an-appointment', '/calendly');
  });
}
window.addEventListener('load', fixBookingLinks);
if (typeof MutationObserver !== 'undefined') {
  var linkObs = new MutationObserver(fixBookingLinks);
  linkObs.observe(document.body || document.documentElement, { childList: true, subtree: true });
  setTimeout(function() { linkObs.disconnect(); }, 8000);
}

})();
