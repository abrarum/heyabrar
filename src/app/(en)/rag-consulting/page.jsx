import Link from "next/link"
import Script from "next/script"
import Header from "@/components/PortfolioHeader"
import Footer from "@/components/PortfolioFooter"
import { languagesFor } from "@/lib/languages"
import { CAL_EMBED_BOOTSTRAP } from "@/lib/calEmbedBootstrap.mjs"
import Enquiry from "./Enquiry"
import "@/app/(en)/rag-consulting/rag.css"

const path = "/rag-consulting"
const url = "https://heyabrar.com" + path
const title = "RAG Consulting & Chatbot Accuracy Audits | Abrar Ahmed"
const description =
  "I investigate why your chatbot gives wrong answers, recommend fixes and give your team tests to check the results. Book a free 20-minute call."

export const metadata = {
  title,
  description,
  alternates: { canonical: path, languages: languagesFor("/rag-consulting") },
  openGraph: { title, description, url, siteName: "HeyAbrar", type: "website" },
  twitter: { card: "summary", title, description },
}

const service = {
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": url + "#service",
  name: title,
  serviceType: "RAG consulting",
  url,
  description,
  provider: {
    "@type": "Person",
    "@id": "https://heyabrar.com/#abrar",
    name: "Abrar Ahmed",
  },
}

function BookingLink() {
  return (
    <a
      className="btn"
      href="https://cal.com/aifantry/20min"
      data-cal-namespace="rag"
      data-cal-link="aifantry/20min"
      data-cal-config={JSON.stringify({
        utm_source: "heyabrar",
        utm_content: "rag",
      })}
    >
      Book a free 20-minute call <span aria-hidden="true">↗</span>
    </a>
  )
}

export default function RagConsulting() {
  return (
    <>
      <Header contactHref="#contact" />
      <main className="rag-page">
        <section className="wrap split hero">
          <div>
            <p className="tag">RAG consulting · Abrar Ahmed</p>
            <h1>
              Your chatbot cites the right policy.{" "}
              <em>Why is the answer wrong?</em>
            </h1>
            <p className="intro">
              I help teams find out why their chatbot missed or misunderstood a
              key passage. I’ll show you what to fix first and how to test it.
            </p>
            <div className="actions">
              <BookingLink />
              <a href="#audit">How the audit works</a>
            </div>
            <p className="minor">
              Describe one wrong answer. I’ll suggest where to look first. No
              documents needed.
            </p>
            <p className="minor proof">
              <a href="#adac">ADAC</a> · I improved search across two million
              documents. Retrieval precision rose from 61% to 84% on ADAC’s
              benchmark.
            </p>
          </div>
          <figure className="paper">
            <figcaption>Illustrative example · Shipping policy</figcaption>
            <dl>
              <dt>Customer</dt>
              <dd>“My order is $75. Is express shipping free?”</dd>
              <dt>Chatbot</dt>
              <dd>“Yes! Orders over $50 qualify for free shipping.”</dd>
              <dt>The policy it cited</dt>
              <dd className="policy">
                Standard shipping is free on orders over $50.
                <br />
                <mark>Express shipping always costs $12.</mark>
              </dd>
            </dl>
            <p className="total">
              Express shipping at checkout <strong>{"$12"}</strong>
            </p>
          </figure>
        </section>
        <section className="wrap split fit" aria-labelledby="fit-title">
          <div>
            <h2 id="fit-title">Does this sound familiar?</h2>
            <p>
              I work with teams building customer support chatbots and internal
              search tools.
            </p>
          </div>
          <ul>
            <li>
              Your chatbot quotes an old policy even after you’ve updated it.
            </li>
            <li>It can’t find an answer your team can see in the handbook.</li>
            <li>Rephrase the same question and you get a different answer.</li>
            <li>The demo went well, but real users keep reporting mistakes.</li>
            <li>
              You’ve changed prompts or tried another model. The same errors
              keep coming back.
            </li>
          </ul>
        </section>
        <section className="wrap split trace" aria-labelledby="trace-title">
          <div>
            <p className="tag">Back to the shipping example</p>
            <h2 id="trace-title">Did the AI see the $12 rule?</h2>
            <p>
              Your customer can open the whole policy. The AI might have seen
              just one sentence.
            </p>
            <p>
              Many chatbots search your documents, pick a few passages and use
              them to write a reply. That’s how retrieval-augmented generation
              (RAG) works.
            </p>
          </div>
          <div>
            <p>
              The first thing I ask your team to show me is the text the AI
              received. Try both possibilities below.
            </p>
            <div
              className="choices"
              role="radiogroup"
              aria-label="Which shipping rules did the AI receive?"
            >
              <label>
                <input
                  type="radio"
                  name="rules"
                  value="partial"
                  defaultChecked
                />{" "}
                Only the standard rule
              </label>
              <label>
                <input type="radio" name="rules" value="both" /> Both shipping
                rules
              </label>
            </div>
            <div className="answers" aria-live="polite">
              <div className="reason partial">
                <h3>I’d check where the express rule went missing.</h3>
                <p>
                  First, I’d check whether the app split the two rules apart. If
                  it did, I’d test keeping them together. If search found the
                  express rule but ranked it too low, I’d test moving the most
                  relevant passages up the list (reranking).
                </p>
              </div>
              <div className="reason both">
                <h3>I’d check how the AI applied the rule.</h3>
                <p>
                  I’d ask about standard and express delivery separately for the
                  same $75 order. If the model still says both are free, I’d
                  test an instruction to match the delivery method before
                  applying the discount.
                </p>
              </div>
            </div>
            <Link href="/blog/rag-wrong-answers-pdf">
              See five reasons a chatbot can get an answer wrong →
            </Link>
          </div>
        </section>
        <section id="adac" className="case">
          <div className="wrap split">
            <div>
              <p className="tag">From my work · ADAC</p>
              <strong>61% → 84%</strong>
              <p>Retrieval precision on ADAC’s benchmark</p>
            </div>
            <div>
              <h2>How I improved search across two million documents</h2>
              <p>
                ADAC’s search system split vehicle tests, tables and legal
                guidance into pieces of the same length. A figure could end up
                in one piece and the heading that explained it in another.
              </p>
              <p>
                I changed how the system divided each type of document and
                ranked the results. On ADAC’s test questions, the share of
                retrieved passages judged relevant rose from 61% to 84%.
              </p>
              <Link href="/work/adac-rag-semantic-search">
                Read the ADAC case study →
              </Link>
            </div>
          </div>
        </section>
        <section id="audit" className="wrap split deliver">
          <div>
            <p className="tag">The paid RAG audit</p>
            <h2>How the audit works</h2>
            <p>
              You get a written diagnosis, a list of fixes in priority order and
              tests your team can run after each release.
            </p>
            <p className="minor">
              <a href="#pricing">What affects the price?</a>
            </p>
          </div>
          <ol>
            <li>
              <h3>Talk through one mistake for free</h3>
              <p>
                In 20 minutes, we’ll look at what went wrong and decide whether
                a quick check by your team is enough.
              </p>
            </li>
            <li>
              <h3>Agree on the scope and fee</h3>
              <p>
                Your team helps choose real questions, trusted sources and the
                answers you expect. I’ll put the work, fee, timeline and what I
                need from your team in writing. Paid work starts only with your
                approval.
              </p>
            </li>
            <li>
              <h3>See what failed and what to fix first</h3>
              <p>
                I’ll show what the AI saw, how it answered and what I couldn’t
                verify. Each proposed fix comes with a suggested owner and an
                effort estimate. You keep the questions, expected answers and
                sources for future tests.
              </p>
            </li>
            <li>
              <h3>Choose who makes the fixes</h3>
              <p>
                Your engineers can take it from here. If you’d like me to
                implement the changes, I’ll quote that separately and rerun the
                same tests so you can compare results.
              </p>
            </li>
          </ol>
        </section>
        <section className="wrap split" aria-labelledby="questions">
          <div>
            <p className="tag">Before you decide</p>
            <h2 id="questions">Questions about the audit</h2>
          </div>
          <div>
            <details open>
              <summary>How much does a RAG audit cost?</summary>
              <p id="pricing">
                The first call is free. I quote the audit based on how many
                tasks and sources we need to check and whether we can review
                past conversations. We can start small, for example by testing
                just the shipping questions your support team keeps correcting.
              </p>
            </details>
            <details>
              <summary>Do you need access to our documents or code?</summary>
              <p>
                For the first call, a description is enough. For the audit,
                we’ll agree on the minimum access needed. We can start with
                anonymized examples or a screen share. If I need to inspect code
                or a test environment, I’ll explain why first.
              </p>
            </details>
            <details>
              <summary>What if we didn’t save what the model saw?</summary>
              <p>
                We can run the question again and capture what happens today.
                That can reveal a repeatable problem. It can’t prove exactly
                what happened in the original conversation.
              </p>
            </details>
            <details>
              <summary>Would a better AI model solve this?</summary>
              <p>
                I’d check what the model saw before spending more. If the right
                text reaches the model and the answer is still wrong, I can
                compare models on the same questions and weigh any improvement
                against the extra cost.
              </p>
            </details>
            <details>
              <summary>Why does our chatbot still quote an old policy?</summary>
              <p>
                Updating the document may leave the old copy in search results.
                I’d check when the search index last updated and whether it uses
                effective dates to exclude expired policies from questions about
                new orders. That date check is a metadata filter.
              </p>
            </details>
          </div>
        </section>
        <section id="contact">
          <div className="wrap split">
            <div>
              <p className="tag">Free AI project consultation</p>
              <h2>Bring one answer your team had to correct.</h2>
            </div>
            <div>
              <p>
                You’ll speak directly with me, Abrar Ahmed, an independent AI
                product architect and engineer. Tell me what someone asked, what
                the chatbot said and what it should have said.
              </p>
              <p>
                I’ll suggest where to look first. There’s no obligation to book
                an audit.
              </p>
              <div className="actions">
                <BookingLink />
              </div>
              <Enquiry />
            </div>
          </div>
        </section>
      </main>
      <Footer contactHref="#contact" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(service) }}
      />
      <Script
        id="rag-calendar"
        dangerouslySetInnerHTML={{ __html: CAL_EMBED_BOOTSTRAP }}
      />
    </>
  )
}
