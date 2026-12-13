
# CLIENT REQUIREMENT OVERRIDE — TRUST-FIRST, CALL-ASSISTED ORDERING MODEL

> **This section overrides any conventional e-commerce assumptions elsewhere in this document.** Herbal N's website must not behave like a normal instant-checkout store. The website is primarily an education, trust-building and customer-enquiry platform. A phone conversation and informed customer confirmation are essential steps before dispatch.

## A. Core business model

Herbal N does not want customers to add a product to cart, pay instantly and expect an automatic dispatch. The team wants to speak with each prospective customer before accepting/dispatching an order.

The intended journey is:

1. **Discover:** Customer arrives through the homepage, search, social media, educational content or a product page.
2. **Understand:** Customer reads clear product information: what it is, ingredients, intended use, directions, limitations, realistic expectations and relevant precautions.
3. **Request a conversation:** Customer selects “Request a Call” / “Talk to Our Team” / “Understand Before You Order”.
4. **Team contacts the customer:** A Herbal N representative explains the product, answers questions and clarifies that it is not a magic or instant-result solution.
5. **Informed decision:** Customer decides freely whether to proceed. No pressure, false urgency or guaranteed-outcome language.
6. **Order confirmation:** Team records the customer's explicit confirmation and verifies product, quantity, delivery details and applicable payment method.
7. **Dispatch approval:** Only after the call and confirmation does the team approve the order for dispatch.
8. **Updates and support:** Customer receives confirmation and delivery/tracking updates.

**Key principle:** A product enquiry is not an order. A submitted callback form is not consent to dispatch. An order must not be marked confirmed or dispatched until the team has completed the explanation and the customer has explicitly agreed.

## B. Payment and order-mode note

The client message appears to say that the current operation is “only COD” (the typed phrase “only ocd” is assumed to mean COD). Confirm this with the client before implementation.

If COD-only is confirmed:
- Do not display online payment, UPI checkout, card payment or prepaid purchase as available options.
- Explain COD clearly at the appropriate point in the process.
- The callback and customer-confirmation process still happens before dispatch.
- Do not treat COD as permission to dispatch without the pre-order call.
- Any future payment-mode change must be reflected consistently across the site, call workflow, order admin and policies.

If the client meant something other than COD, replace this assumption before development.

## C. Brand philosophy and communication rules

The brand must be honest, calm, educational and respectful. It should communicate the difference between traditional/natural wellness products and instant-result marketing.

### Approved communication principles

- “We believe in explaining before selling.”
- “Understand the product before you decide.”
- “No magic claims. No overnight promises.”
- “Natural products are not instant fixes.”
- “Every person's experience may be different.”
- “Our team will explain the ingredients, usage and realistic expectations over a call.”
- “Take an informed decision. We are here to answer your questions.”
- “We speak with customers before confirming and dispatching an order.”

These are proposed brand-message directions, not claims that should be published without client approval.

### Prohibited marketing patterns

Do not use:
- Guaranteed results or guaranteed timelines.
- “Lose X kg in Y days” or similar quantified outcome claims unless legally permitted and substantiated; the default is not to use them.
- “Instant result”, “overnight transformation”, “magic cure”, “100% guaranteed”, “permanent cure” or “works for everyone”.
- Fake before/after photos, fabricated testimonials, invented reviews or fake customer counts.
- Fake scarcity, countdown timers, fabricated stock warnings or manipulative urgency.
- Claims that a product cures, treats or prevents a disease without appropriate legal approval and evidence.
- Fear-based messaging or pressure scripts during calls.
- Implying that “natural” automatically means risk-free or suitable for everyone.
- Invented certifications, lab reports, clinical studies or expert endorsements.

### Important wording distinction

The website can explain that the brand does not promise instant results. It must not replace one unsupported promise with another. Avoid saying that a product will definitely work if the customer waits long enough. Use balanced language: results, suitability and experience can vary; customers should follow approved label directions and seek qualified professional advice where appropriate.

## D. Conversion strategy: education first, call second

The primary conversion is **a qualified callback request**, not an immediate checkout.

### Homepage experience

1. **Hero:** Lead with the brand philosophy: “Understand Before You Choose” / “Traditional Ingredients. Honest Conversations. Thoughtful Wellness.”
2. **Supporting explanation:** Tell visitors that Herbal N believes customers should understand a product before deciding to order.
3. **Primary CTA:** “Talk to Our Team” or “Request a Call”.
4. **Secondary CTA:** “Explore Products”.
5. **How ordering works:** Show the four/five steps: Explore → Request a Call → Understand → Confirm → Dispatch.
6. **Honest expectations section:** Explain that Herbal N does not promise instant or guaranteed outcomes.
7. **Product discovery:** Product cards should lead to detailed product information, not an instant-buy action.
8. **Ingredient transparency:** Show actual ingredient names and quantities from approved labels.
9. **Quality information:** Link to real documents only.
10. **FAQs:** Include “Why does Herbal N call before confirming an order?”, “Are results instant?”, “What will the team explain?”, “Am I obligated to order after the call?”
11. **Customer support and contact:** Keep phone/WhatsApp accessible without pressuring visitors.

### Product detail page

Replace the default e-commerce purchase emphasis with:

- Product name and authentic pack image.
- Price, if the client wants price publicly displayed.
- Product size/quantity.
- A concise, factual overview.
- “What this product is” and “What it is not”.
- Ingredients and exact declared quantities.
- Intended use and approved directions.
- Realistic expectations and limitations.
- Approved safety information and warnings.
- Quality documents, if actually available.
- FAQs.
- Primary CTA: **“Request a Call Before Ordering”**.
- Secondary CTA: **“Ask Us on WhatsApp”**.
- A clear note: “Our team will explain the product and answer your questions before your order is confirmed. There is no obligation to purchase after the call.”

Do not use “Buy Now”, “Instant Checkout” or “Add to Cart” as the primary CTA unless the client later explicitly changes the business model.

### Suggested CTA labels

- Request a Call
- Talk to Our Team
- Understand Before You Order
- Ask About This Product
- Get Product Guidance
- Speak With Herbal N
- Continue on WhatsApp

Use one consistent primary CTA across the website. “Request a Call” is the clearest functional label; “Understand Before You Order” can be supporting campaign copy.

## E. Callback request form and customer consent

Keep the form short and respectful.

Suggested fields:
- Name
- Phone number
- Product of interest (pre-filled when submitted from a product page)
- Preferred call time (optional)
- Question/message (optional)

Consent text should explain that the customer is requesting a call from Herbal N about the selected product. Do not silently subscribe the person to promotional marketing. Marketing consent, if needed, must be separate and optional.

After submission, show a clear success state:
“Thank you. Your call request has been received. Our team will contact you to explain the product and answer your questions. You are not committing to an order by submitting this request.”

Include validation, spam protection, accessible labels and clear error states. Do not expose customer phone numbers publicly.

## F. Admin and internal order workflow

The admin experience is essential because the call determines whether an enquiry becomes an order.

### Suggested enquiry/order statuses

1. New Enquiry
2. Call Pending
3. Call Attempted
4. Follow-up Required
5. Product Explained
6. Customer Considering
7. Customer Confirmed
8. Order Approved
9. Ready for Dispatch
10. Dispatched
11. Delivered
12. Customer Declined
13. Unreachable
14. Cancelled

Keep enquiry statuses separate from fulfilment statuses. A customer who asks for information must not automatically become a confirmed order.

### Suggested admin record fields

- Enquiry ID
- Customer name and phone
- Product of interest
- Requested quantity (if known)
- Enquiry source / landing page
- Request date and preferred call time
- Assigned team member
- Call attempts and timestamps
- Explanation completed (yes/no)
- Questions raised
- Follow-up date
- Customer decision
- Explicit confirmation timestamp
- Confirmed product, quantity and price
- Verified shipping address and PIN code
- Payment mode (COD only if confirmed by client)
- Dispatch approval by
- Dispatch date and tracking details
- Internal notes and audit history

Collect only information needed for the enquiry and order. Restrict staff access according to role and protect customer data.

### Dispatch guardrail

The system should block dispatch approval unless:
- A team member has recorded that the product explanation was completed.
- The customer has explicitly confirmed the order.
- Product, quantity, price and delivery details have been confirmed.
- Any required client-side approval is recorded.

A manager/admin override, if operationally necessary, should require a reason and create an audit log. Never silently bypass the confirmation requirement.

## G. Content strategy: hooks without deception

The website can use engaging hooks, but every hook must lead to a truthful explanation rather than an exaggerated promise.

Examples for client review:

- “Before you order, let's explain what's inside.”
- “Not a magic fix. A product you should understand first.”
- “No overnight promises. Just clear product information.”
- “A phone call before dispatch — because your questions matter.”
- “Know the ingredients. Understand the usage. Then decide.”
- “We would rather explain first than sell without clarity.”
- “Natural does not mean instant. Let's talk honestly.”
- “Your decision should come after understanding, not pressure.”

Use these as editorial concepts, not as medical efficacy statements. The brand should not imply that every natural product is appropriate for every person.

## H. Sitewide changes required to the earlier audit

The earlier audit describes Shopify cart, checkout, quick-view, wishlist, online payment and purchase controls because those elements were observed on the current website. For the redesign, treat them as legacy functionality to review, not requirements to reproduce.

- Remove or de-emphasize Add to Cart, Buy Now and immediate checkout.
- Replace product-card purchase actions with View Details and Request a Call.
- Replace cart-centric navigation with a clear “Talk to Us” / callback path, unless the client retains a cart for internal reasons.
- Do not show payment gateways that the business does not support.
- Replace “proceed to checkout” with a clear enquiry/call request process.
- Rework product quick view into a product information preview, with a call CTA.
- Keep WhatsApp as an optional contact path, not an automatic order confirmation.
- Ensure collection pages lead to product education and callback requests.
- Rework the homepage trust strip around transparent explanation, customer support and verified quality practices—not generic conversion claims.
- Update shipping and refund policies to describe the actual call-confirmation and dispatch process. Client/legal approval is required.
- Keep a visible statement that a call request is not an order and does not obligate the customer to buy.

## I. New acceptance criteria

- No visitor can accidentally place an automatic order through a standard checkout if the approved business process is call-first.
- Every product CTA leads to a callback/enquiry or approved WhatsApp conversation.
- Every enquiry is tracked in an admin workflow.
- Staff can record call attempts and explanation completion.
- Dispatch is blocked until customer confirmation is recorded.
- Customer can decline after the call without pressure.
- The website contains no fabricated outcomes, reviews, certificates, scarcity or medical claims.
- Product information, ingredients, directions and limitations are clear before the callback CTA.
- The customer understands that results are not instant or guaranteed and can vary.
- The customer understands what happens after requesting a call.
- Payment method is displayed accurately; COD-only remains pending client confirmation.
- Privacy/consent text explains the purpose of collecting the phone number.

---


    "### Key redesign opportunity",
    "### Client-specific business-model correction\n\n**Do not build this as a conventional instant-purchase e-commerce store.** The client requires a call-first, explanation-before-dispatch process. The customer requests a call, the Herbal N team explains the product honestly, the customer makes an informed decision, and only then can the order be confirmed and dispatched. See the prominent “CLIENT REQUIREMENT OVERRIDE” section below; it supersedes legacy Shopify cart/checkout observations.\n\n### Key redesign opportunity",

