---
title: "How to hide Shopify wholesale prices until you approve a buyer"
slug: shopify-hide-wholesale-prices
description: "A cart total can give away a hidden price. Decide whether you need a Shopify B2B catalog, a public preview without prices or a private store."
category: shopify
service: shopify
caseStudy: krafted-ai-shopify-app
ctaLabel: "Discuss your Shopify wholesale setup"
author: abrar
status: published
publishedAt: 2026-12-27
coverImage: /blog/shopify-hide-wholesale-prices/shopify-hide-wholesale-prices.svg
coverAlt: "In a fictional example, a guest sees a lamp with its price hidden. The cart shows one lamp and a $48 subtotal."
tags: [Shopify, wholesale pricing, Shopify B2B, buyer approval]
---
In 2023, a [wholesaler on Shopify’s forum](https://community.shopify.com/t/how-can-i-hide-the-shopping-cart-total-for-unapproved-accounts/207096) described replacing prices with a sign-in prompt.
Visitors could still see the total in the cart.

Put one item in an empty cart and the subtotal gives away the price.
Even if you stop the order at checkout, the buyer already knows it.

**Pick one product and write down what a guest, a signed-in applicant and an approved buyer can see and buy.**
If anyone can pay retail, I’d start with a Shopify B2B catalog in your current store.
If no price should show, consider a public preview with the product itself reserved for approved buyers.

## What should happen while a buyer waits for approval?

Suppose you sell a brass lamp for $48 wholesale and want prospective dealers to see the photos and dimensions.
Here’s how I’d fill in the rules for that fictional lamp if you only sell to the trade.

| Visitor | Sees the lamp? | Price | Can order? |
| --- | --- | --- | --- |
| Guest | Yes | Hidden | No |
| Signed in, waiting | Yes | Hidden | No |
| Approved buyer | Yes | $48 | Yes |

The middle row is the one I’d ask to see in a demo.
A demo that jumps straight from guest to approved buyer skips the five minutes after someone applies.

With Shopify B2B, turn on [customer accounts](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts) under **Settings**.
If you use legacy accounts, switching affects retail customers too.
Signing in proves the applicant can open their email.
You still decide which company location they can order for, such as a dealer’s Boston branch.

On a public store, you can collect [company account requests through Shopify Forms](https://help.shopify.com/en/manual/b2b/companies-and-customers/company-account-requests).
Shopify creates a company, a location and a customer.
By default, wholesale pricing and ordering stay off until you approve the request.
Check that a Shopify Flow automation isn’t approving everyone for you.

Go to **Customers > Companies > Ordering not approved**.
Open the application, review the business and use **Manage permissions** to grant ordering access for the right branch.

## If anyone can buy at retail

Say you’re happy for guests and applicants to pay $80 for the lamp.
Keep $80 as the public product price.
Put $48 in a separate price list for trade buyers, which Shopify calls a B2B catalog.

Under **Markets > Catalogs**, [create the catalog](https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs), include the lamp and set its fixed price.
Group the company locations that should get this price into a B2B market and assign the catalog to it.
Make sure both the catalog and market are active.
If a guest sees $48, check first whether you assigned the wholesale list to everyone in a region.

As of December 2026, [Shopify B2B is available](https://help.shopify.com/en/manual/b2b/getting-started/plan-features) on Basic, Grow, Advanced and Plus.
If you’re on Starter or Retail, factor in a plan change before choosing this route.
Basic through Advanced allow three active catalog assignments across active B2B markets.
One price list used in two markets takes two spots.
Plus removes the cap and lets you assign a list directly to a company or branch.

If only approved buyers get $48 and everyone else can still buy at $80, I’d skip the extra app.

## If anyone can browse but no price should show

For a small range, I’d put the photos, dimensions and a link to apply on a public page.
Reserve the actual product page for trade buyers.

Adding the lamp to a wholesale catalog alone won’t remove it from retail.
[Shopify’s instructions for trade-only products](https://help.shopify.com/en/manual/b2b/catalogs/creating-catalogs) say to keep it published to the Online Store, include it in the B2B catalog and exclude it from every regional catalog.
Each retail market needs an active regional catalog for that exclusion to work.

That takes the product page out of public browsing.
You can still send prospects the preview.
If the lamp itself is confidential, skip the preview.

For hundreds of frequently changing products, keeping those pages up to date could cost more than an app.
Ask the vendor to show you the regular product page with the price hidden, then open a direct cart link as a pending applicant.

For example, [Sami’s own guide](https://docs.samita.io/sami-b2b-onboarding/store-access/hide-prices-and-add-to-cart) says its hide-price setting leaves prices visible in the cart and at checkout.
Blocking checkout is a separate setting.
If you see $48 and then an error when you try to pay, **the order was stopped and the price got out**.

Keep confidential prices out of public product data, too.
Shopify warns that [AI shopping services](https://help.shopify.com/en/manual/online-sales-channels/agentic-storefronts/products) can still display products hidden by a theme change.

## If the entire store is private

If even the home page is for approved buyers only, use a dedicated wholesale store.
First, give new dealers another way to apply, such as an email address on your company website.
Then go to **Online Store > Preferences** and turn on [Restrict access to B2B customers only](https://help.shopify.com/en/manual/b2b/customer-login-and-accounts).
New prospects won’t be able to reach a company request form inside the store.
If you sell through the Shop app, ask Shopify Support to confirm checkout requires sign-in.

If you already sell retail, price the upkeep of [a second store](https://help.shopify.com/en/manual/b2b/getting-started/store-type) before opening one.
Allow for setting up your integrations again and keeping separate inventories in sync.
Who takes the last lamp off the wholesale site when someone buys it in your retail shop?

## Leave a lamp in the cart

Here’s the check I’d ask for in a test store with dummy accounts, invented prices and test payments.
Use separate browser profiles for the three visitors and compare the same country, variant and quantity.

1. **Find the lamp.**
   Check the collection, search suggestions, product previews and a direct product link.
   Try quick add wherever it appears.
   Check the guest and the signed-in applicant separately against your rules.
2. **Check the price and the order.**
   Open the slide-out cart and the full cart.
   Look at the subtotal.
   If you can reach checkout, [compare prices and terms](https://help.shopify.com/en/manual/b2b/getting-started/testing) again after entering a shipping address.
   Use test payments to confirm allowed orders go through and restricted ones stop.
   Repeat for each retail market.
3. **Withdraw approval.**
   As the approved buyer, leave one lamp in a fresh cart.
   Have your team [remove the buyer’s permissions](https://help.shopify.com/en/manual/b2b/companies-and-customers/adding-customers) at every relevant branch.
   Refresh the saved cart and retry checkout, then sign in again and start fresh.

In the mixed store, I’d be happy to see the lamp still there at $80, available to buy.
In the trade-only example, the former buyer should see the preview alone.
Even an $80 subtotal would fail.
In a private store, the former buyer should lose access to the storefront altogether.

If the cart gives away a price, ask for a fix that keeps the trade price out of that visitor’s cart entirely.
If an order slips through, ask what [rule Shopify checks before accepting the order](https://shopify.dev/docs/apps/build/checkout/cart-checkout-validation).
When a proposal uses Shopify Functions to enforce that rule, [check the app type](https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations/checkout-apps).
A public app can support Basic and up.
A custom app using those functions requires Plus.

If you’d like help pricing the fix, bring your Shopify plan, one redacted product example and the first step that failed.
I’d start with the smallest change that makes that step pass while your approved customer can still buy the lamp.
